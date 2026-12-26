import type { Metadata } from "next";
import type { Programme } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  const result = value.trim().replace(/\s+/g, " ");
  return /^(?:n\/?a|not available|not known|unknown|none|tbd|null|undefined|-)$/i.test(result) ? "" : result;
}

export function programmeDescription(programme: Programme): string {
  const name = clean(programme.name) || programme.name;
  const university = clean(programme.universityName) || programme.universityName;
  const location = [...new Set([clean(programme.city), clean(programme.country)].filter(Boolean))].join(", ");
  const level = clean(programme.level);
  const subject = clean(programme.subject);
  const overview = [level, subject].filter(Boolean).join(" / ");
  return `Explore ${name} at ${university}${location ? ` in ${location}` : ""}. ${overview ? `${overview}. ` : ""}Review programme details and available entry information.`;
}

export function programmeSocialMetadata(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  const socialTitle = `${title} | ${siteConfig.name}`;
  return {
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

export function programmeMetadata(programme: Programme, indexable: boolean): Metadata {
  // Preserve existing titles, canonicals and indexing decisions.
  const title = `${programme.name} at ${programme.universityName}`;
  const description = programmeDescription(programme);
  const path = `/programmes/${programme.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: indexable, follow: true },
    ...programmeSocialMetadata(title, description, path),
  };
}

export function isLondonProgramme(programme: Programme): boolean {
  return clean(programme.city).toLowerCase() === "london" &&
    /^(?:united kingdom|uk|great britain|england)$/i.test(clean(programme.country));
}

export function ProgrammeStructuredData({ programme }: { programme: Programme }) {
  // Existing records are legacy data. Do not assert fees, delivery mode,
  // admission prerequisites, deadlines, outcomes or accreditation in JSON-LD.
  const pageUrl = new URL(`/programmes/${programme.slug}`, siteConfig.url).toString();
  const universityUrl = new URL(`/universities/${programme.universitySlug}`, siteConfig.url).toString();
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    "@id": `${pageUrl}#programme`,
    name: programme.name,
    description: programmeDescription(programme),
    url: pageUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${universityUrl}#institution`,
      name: programme.universityName,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
