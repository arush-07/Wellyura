import type { Metadata } from "next";
import type { AccommodationDetail } from "@/lib/accommodations";
import { siteConfig } from "@/lib/site";

const groups = [
  { slug: "ealing-residence", name: "Ealing Residence" },
  { slug: "station-court-residence", name: "Station Court Residence" },
  { slug: "aldgate-residence", name: "Aldgate Residence" },
  { slug: "highbury-residence", name: "Highbury I Residence" },
  { slug: "disraeli-homestay", name: "Disraeli Homestay" },
];

function parentFor(stay: AccommodationDetail) {
  return groups.find((group) => stay.slug.startsWith(`${group.slug}-`));
}

function isLondon(stay: AccommodationDetail) {
  return stay.city.trim().toLowerCase() === "london" &&
    stay.country.trim().toLowerCase() === "united kingdom";
}

function absolute(path: string) {
  return new URL(path, siteConfig.url).href;
}

function concise(value: string, limit = 158) {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;
  const end = clean.lastIndexOf(" ", limit - 1);
  return `${clean.slice(0, end > 0 ? end : limit - 1).replace(/[,:;.-]+$/, "")}\u2026`;
}

export function accommodationBreadcrumbs(stay: AccommodationDetail) {
  const items = [{ name: "Accommodation", path: "/accommodation" }];
  if (isLondon(stay)) items.push({ name: "London", path: "/accommodation/london" });
  const parent = parentFor(stay);
  if (parent) items.push({ name: parent.name, path: `/accommodation/${parent.slug}` });
  items.push({ name: stay.name, path: `/accommodation/${stay.slug}` });
  return items;
}

export function buildAccommodationMetadata(stay: AccommodationDetail): Metadata {
  const path = `/accommodation/${stay.slug}`;
  let title = `${stay.name} | Student Accommodation in ${stay.city}`;
  let description = concise(`${stay.name} in ${stay.city}. ${stay.description}`);

  const parent = parentFor(stay);
  const weekly = typeof stay.priceCad === "number" && Number.isFinite(stay.priceCad) && stay.priceCad > 0
    ? `\u00a3${stay.priceCad}/week` : null;
  const fullYear = weekly ? `2027-28 from ${weekly} (51 weeks).` : "2027-28 price on request.";
  const roomFullYear = weekly ? `2027-28: ${weekly} (51 weeks).` : "2027-28 price on request.";

  if (stay.slug === "ealing-residence") {
    title = "Ealing Residence | Student Accommodation in North Acton";
    description = "Explore Ealing Residence in North Acton, London. Compare en-suite rooms, studios, gym, study spaces and advertised 2026-27 tenancy rates.";
  } else if (stay.slug === "highbury-residence") {
    title = "Highbury I Residence | Student Accommodation in Holloway";
    description = concise(`Highbury I Residence in Holloway, London. ${fullYear} Compare en-suites, studios, gym and study spaces.`);
  } else if (parent?.slug === "highbury-residence") {
    const room = stay.name.replace(/^Highbury I Residence\s*[-\u2013\u2014]\s*/i, "");
    title = `Highbury I Residence: ${room}`;
    description = concise(`${roomFullYear} ${room} at Highbury I Residence, Holloway, London. Private bathroom.`);
  } else if (stay.slug === "aldgate-residence") {
    title = "Aldgate Residence | Student Studios in East London";
    description = concise(`Aldgate Residence, East London. ${weekly ? `2027-28 from ${weekly} (51 weeks).` : "Enquire for rates."} Six studio types, private kitchens and bathrooms; gym and study spaces.`);
  } else if (parent?.slug === "aldgate-residence") {
    const room = stay.name.replace(/^Aldgate Residence\s*[-\u2013\u2014]\s*/i, "");
    title = `Aldgate Residence: ${room}`;
    description = concise(`${roomFullYear} ${room} at Aldgate Residence, East London. Private kitchen and bathroom.`);
  } else if (stay.slug === "station-court-residence") {
    title = "Station Court Residence | Student Accommodation in Tottenham";
    description = concise(`Station Court Residence, Tottenham, London. ${weekly ? `2027-28 from ${weekly} (51 weeks).` : "Enquire for rates."} Three en-suite room types near Seven Sisters station.`);
  } else if (parent?.slug === "station-court-residence") {
    const room = stay.name.replace(/^Station Court Residence\s*[-\u2013\u2014]\s*/i, "");
    title = `Station Court Residence: ${room}`;
    description = concise(`${roomFullYear} ${room} at Station Court Residence, Tottenham, London. Private bathroom and shared kitchen.`);
  } else if (stay.slug === "disraeli-homestay") {
    title = "Disraeli Homestay | Student Accommodation in London";
    description = "Compare seven room options at Disraeli Homestay in London, including an en-suite option. Explore photos, monthly rent and facilities before enquiring.";
  } else if (parent?.slug === "ealing-residence") {
    const room = stay.name.replace(/^Ealing Residence\s*[-\u2013\u2014]\s*/i, "");
    title = `Ealing Residence: ${room.replace("Standard View", "Standard").replace("Lower Level", "Lower").replace("Mid Level", "Mid")}`;
    description = concise(`${room} at Ealing Residence, North Acton, London. View advertised 2026-27 tenancy rates and room facilities.`);
  } else if (parent?.slug === "disraeli-homestay") {
    title = `${stay.name} | London Homestay`;
    description = concise(`${stay.name} in London. ${stay.description}`);
  }

  const image = stay.images.find(Boolean);
  const socialTitle = `${title} | Wellyura`;
  const socialImages = image ? [{ url: absolute(image), alt: `${stay.name} in ${stay.city}` }] : [];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Wellyura",
      title: socialTitle,
      description,
      url: absolute(path),
      images: socialImages,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: image ? [absolute(image)] : [],
    },
  };
}

export function AccommodationStructuredData({ stay, description, images, address, grouped = false }: {
  stay: AccommodationDetail;
  description: string;
  images: string[];
  address?: string;
  grouped?: boolean;
}) {
  const url = absolute(`/accommodation/${stay.slug}`);
  const parent = parentFor(stay);
  const data = {
    "@context": "https://schema.org",
    "@type": grouped ? "Place" : "Accommodation",
    "@id": `${url}#accommodation`,
    name: stay.name,
    url,
    description,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [...new Set(images.filter(Boolean))].map(absolute),
    address: address || {
      "@type": "PostalAddress",
      addressLocality: stay.city,
      addressCountry: stay.country,
    },
    ...(parent ? { containedInPlace: {
      "@type": "Place",
      "@id": `${absolute(`/accommodation/${parent.slug}`)}#accommodation`,
      name: parent.name,
      url: absolute(`/accommodation/${parent.slug}`),
    } } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function AccommodationCatalogueStructuredData({ path, title, description, stays }: {
  path: "/accommodation" | "/accommodation/london";
  title: string;
  description: string;
  stays?: readonly Pick<AccommodationDetail, "name" | "slug">[];
}) {
  const url = absolute(path);
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: title,
    description,
    ...(stays ? { mainEntity: {
      "@type": "ItemList",
      "@id": `${url}#properties`,
      numberOfItems: stays.length,
      itemListElement: stays.map((stay, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "WebPage",
          "@id": absolute(`/accommodation/${stay.slug}`),
          url: absolute(`/accommodation/${stay.slug}`),
          name: stay.name,
        },
      })),
    } } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
