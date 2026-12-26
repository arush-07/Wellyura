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

  if (stay.slug === "ealing-residence") {
    title = "Ealing Residence | Student Accommodation in North Acton";
    description = "Explore Ealing Residence in North Acton, London. Compare furnished en-suite rooms and studios, gym, study spaces, weekly rates and tenancy options.";
  } else if (stay.slug === "highbury-residence") {
    title = "Highbury I Residence | Student Accommodation in Holloway";
    description = "Explore nine room types at Highbury I Residence near Holloway Road station, with gym, cinema and study spaces. 2027–28 full-year rates from £375/week.";
  } else if (parentFor(stay)?.slug === "highbury-residence") {
    const room = stay.name.replace(/^Highbury I Residence\s*-\s*/i, "");
    title = `Highbury I Residence: ${room}`;
    description = concise(`${room} in Holloway, London. Private bathroom. ${stay.priceCad === null ? "2027–28 price on request." : `2027–28 full-year rate £${stay.priceCad}/week.`}`);
  } else if (stay.slug === "aldgate-residence") {
    title = "Aldgate Residence | Student Studios in East London";
    description = "Explore six studio types at Aldgate Residence in East London, with private kitchens and bathrooms, a gym and study areas. Published weekly rates from £541.";
  } else if (parentFor(stay)?.slug === "aldgate-residence") {
    const room = stay.name.replace(/^Aldgate Residence\s*-\s*/i, "");
    title = `Aldgate Residence: ${room}`;
    description = concise(`${room} at Aldgate Residence, East London. 17–18 m², private kitchen and bathroom. ${stay.priceCad === null ? "Price on request." : `Advertised 2027–2028 rate from £${stay.priceCad}/week.`}`);
  } else if (stay.slug === "station-court-residence") {
    title = "Station Court Residence | Student Accommodation in Tottenham";
    description = "Explore Station Court Residence in Tottenham, London. Compare three furnished en-suite room types and advertised 2027-2028 weekly rates from £255.";
  } else if (parentFor(stay)?.slug === "station-court-residence") {
    const room = stay.name.replace(/^Station Court Residence\s*-\s*/i, "");
    title = `Station Court Residence: ${room}`;
    description = concise(`${room} at Station Court Residence in Tottenham, London. 11 m², private bathroom and shared kitchen. Advertised 2027-2028 rate from £${stay.priceCad}/week.`);
  } else if (stay.slug === "disraeli-homestay") {
    title = "Disraeli Homestay | Student Accommodation in London";
    description = "Compare seven room options at Disraeli Homestay in London, including an en-suite option. Explore photos, monthly rent and facilities before enquiring.";
  } else if (parentFor(stay)?.slug === "ealing-residence") {
    const room = stay.name.replace(/^Ealing Residence\s*-\s*/i, "");
    title = `Ealing Residence: ${room.replace("Standard View", "Standard").replace("Lower Level", "Lower").replace("Mid Level", "Mid")}`;
    description = concise(`${room} at Ealing Residence, North Acton, London. ${stay.description}`);
  } else if (parentFor(stay)?.slug === "disraeli-homestay") {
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
