import type { Metadata } from "next";
import type { getUniversity } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

type University = NonNullable<ReturnType<typeof getUniversity>>;

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  const result = value.trim().replace(/\s+/g, " ");
  return /^(?:n\/?a|not available|not known|unknown|none|tbd|null|undefined|-)$/i.test(result) ? "" : result;
}

function locationOf(university: University) {
  return [...new Set([clean(university.city), clean(university.country)].filter(Boolean))].join(", ");
}

function officialUrl(value: unknown): string | undefined {
  const website = clean(value);
  if (!website) return undefined;
  try {
    const url = new URL(/^https?:\/\//i.test(website) ? website : `https://${website.replace(/^\/+/, "")}`);
    if (!/^https?:$/.test(url.protocol) || !url.hostname.includes(".") || url.username || url.password) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

export function isLondonUniversity(university: University) {
  return clean(university.city).toLowerCase() === "london" &&
    /^(?:united kingdom|uk|great britain|england)$/i.test(clean(university.country));
}

export function universityMetadata(university: University): Metadata {
  const name = clean(university.name) || university.name;
  const location = locationOf(university);
  const path = `/universities/${university.slug}`;
  const title = university.programCount > 0
    ? `${name}: Courses & Study Information`
    : `${name}: Institution & Study Information`;
  const description = `Explore ${name}${location ? ` in ${location}` : ""}. ${university.programCount > 0 ? "Browse programme listings and available intake and funding notes." : "View institution details and available study information."}`;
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

export function UniversityStructuredData({ university }: { university: University }) {
  const pageUrl = new URL(`/universities/${university.slug}`, siteConfig.url).toString();
  const city = clean(university.city);
  const region = clean(university.province);
  const country = clean(university.country);
  const description = clean(university.description);
  const abbreviation = clean(university.abbreviation);
  const website = officialUrl(university.website);
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${pageUrl}#institution`,
    name: university.name,
    ...(abbreviation && abbreviation !== university.name ? { alternateName: abbreviation } : {}),
    ...(description ? { description } : {}),
    ...(website ? { url: website } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    ...(city || region || country ? {
      address: {
        "@type": "PostalAddress",
        ...(city ? { addressLocality: city } : {}),
        ...(region ? { addressRegion: region } : {}),
        ...(country ? { addressCountry: country } : {}),
      },
    } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
