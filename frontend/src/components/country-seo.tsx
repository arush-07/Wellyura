import type { Metadata } from "next";
import type { getCountry } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

type Country = NonNullable<ReturnType<typeof getCountry>>;

function countryPath(country: Country) {
  return `/countries/${country.slug}`;
}

function countLabel(count: number, singular: string, plural: string) {
  return count > 0 ? `${count.toLocaleString("en-GB")} ${count === 1 ? singular : plural}` : "";
}

export function isUKDestination(country: Country) {
  return /^(GB|UK)$/i.test(country.code ?? "") || /^(United Kingdom|UK|Great Britain)$/i.test(country.name.trim());
}

function destinationName(country: Country) {
  const name = country.name.trim();
  return /^(United Kingdom|United States(?: of America)?|Netherlands|Philippines|United Arab Emirates)$/i.test(name) ? `the ${name}` : name;
}

function countryDescription(country: Country) {
  const counts = [
    countLabel(country.universityCount, "institution", "institutions"),
    countLabel(country.programmeCount, "programme", "programmes"),
    countLabel(country.cityCount, "study city", "study cities"),
  ].filter(Boolean);
  const summary = counts.length ? ` Browse ${counts.join(", ")} in Wellyura's catalogue.` : " Browse Wellyura's study destination catalogue.";
  return `Explore study options in ${destinationName(country)}.${summary}`;
}

function pageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url: new URL(path, siteConfig.url).toString(),
      title: socialTitle,
      description,
      images: [{ url: "/opengraph-image.png", alt: "Wellyura" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/twitter-image.png"],
    },
  };
}

export function countryMetadata(country: Country): Metadata {
  return pageMetadata(countryPath(country), `Study in ${country.name}: Universities & Programmes`, countryDescription(country));
}

const catalogueTitle = "Study Abroad Destinations: Countries, Universities & Programmes";

function catalogueDescription(count: number) {
  return `Explore ${count} study destinations in Wellyura's international catalogue. Compare universities, programmes, cities and study options by country.`;
}

export function countriesMetadata(countries: readonly Country[]): Metadata {
  return pageMetadata("/countries", catalogueTitle, catalogueDescription(countries.length));
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function CountryStructuredData({ country }: { country: Country }) {
  const url = new URL(countryPath(country), siteConfig.url).toString();
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: `Study in ${country.name}`,
    description: countryDescription(country),
    about: { "@type": "Country", "@id": `${url}#country`, name: country.name },
  }} />;
}

export function CountriesStructuredData({ countries }: { countries: readonly Country[] }) {
  const url = new URL("/countries", siteConfig.url).toString();
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: catalogueTitle,
    description: catalogueDescription(countries.length),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: countries.length,
      itemListElement: countries.map((country, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "WebPage", "@id": new URL(countryPath(country), siteConfig.url).toString(), name: `Study in ${country.name}` },
      })),
    },
  }} />;
}
