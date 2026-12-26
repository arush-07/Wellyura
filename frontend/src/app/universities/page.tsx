import { CatalogIllustration } from "@/components/catalog-illustration";
import type { Metadata } from "next";
import { UniversityCard } from "@/components/university-card";
import { UniversitySearchForm } from "@/components/university-search-form";
import { countries, searchUniversities, universities } from "@/lib/catalog";

const catalogueTitle = "Universities Abroad: Compare International Universities";
const catalogueDescription = "Explore international universities and colleges across 12 study destinations. Compare programmes, locations, intakes and funding context with Wellyura.";

export const metadata: Metadata = {
  alternates: { canonical: "/universities" },
  title: catalogueTitle,
  description: catalogueDescription,
  openGraph: {
    type: "website",
    siteName: "Wellyura",
    url: "/universities",
    title: `${catalogueTitle} | Wellyura`,
    description: catalogueDescription,
    images: [{ url: "/opengraph-image.png", alt: "Wellyura" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${catalogueTitle} | Wellyura`,
    description: catalogueDescription,
    images: ["/twitter-image.png"],
  },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const get = (value: string | string[] | undefined) => (typeof value === "string" ? value : "");

const citiesByCountry = Object.fromEntries(
  countries.map((country) => [
    country.slug,
    Array.from(
      new Set(
        universities
          .filter((university) => university.countrySlug === country.slug)
          .map((university) => university.city.trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b)),
  ]),
);

export default async function UniversitiesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = get(params.q);
  const country = get(params.country);
  const requestedCity = get(params.city);
  const city = country && (citiesByCountry[country] ?? []).includes(requestedCity) ? requestedCity : "";
  const rows = searchUniversities({ query: q, country, city });
  const selectedCountry = countries.find((item) => item.slug === country);
  const locationLabel = selectedCountry
    ? city
      ? `${city}, ${selectedCountry.name}`
      : selectedCountry.name
    : city || "the catalogue";

  return (
    <>
      <section data-wellyura-balanced-surface="universities" className="page-hero">
        <div data-wellyura-balanced-hero="universities" className="shell page-hero-grid catalog-hero-shell">
          <div data-catalog-copy="heading">
            <span className="eyebrow">University catalogue</span>
            <h1 data-wellyura-wide-page="universities">
              Explore universities
              <br />
              <em>abroad.</em>
            </h1>
          </div>
          <div data-catalog-copy="description">
            <p>Browse institutions with programme depth, location, intake and funding context visible from the beginning.</p>
          </div>
          <div className="catalog-hero-visual">
            <CatalogIllustration kind="universities" />
          </div>
        </div>
      </section>

      <div className="shell search-panel university-search-panel">
        <UniversitySearchForm
          countries={countries.map(({ name, slug }) => ({ name, slug }))}
          citiesByCountry={citiesByCountry}
          initialQuery={q}
          initialCountry={country}
          initialCity={city}
        />
      </div>

      <section className="section shell">
        <div className="results-head">
          <div>
            <h2>
              {rows.length} {rows.length === 1 ? "institution" : "institutions"}
            </h2>
            <p>
              {selectedCountry || city
                ? `All matching catalogue institutions in ${locationLabel}.`
                : "All matching institutions in the catalogue."}
            </p>
          </div>
        </div>
        <div className="university-grid">
          {rows.map((row) => (
            <UniversityCard university={row} key={row.id} />
          ))}
        </div>
      </section>
    </>
  );
}
