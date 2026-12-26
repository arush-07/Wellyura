import { CatalogIllustration } from "@/components/catalog-illustration";
import { AccommodationIllustration } from "@/components/accommodation-illustration";
import type { Metadata } from "next";
import Link from "next/link";

import { AccommodationFilterList } from "@/components/accommodation-filter-list";
import { AccommodationCatalogueStructuredData } from "@/components/accommodation-seo";

const catalogueTitle = "Student Accommodation Abroad: Housing Near Universities";
const catalogueDescription = "Compare student accommodation near universities, including London en-suite rooms, studios and homestays. Explore rent, facilities and locations.";
import { accommodations } from "@/lib/accommodations";

type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

function value(input: string | string[] | undefined) {
  return typeof input === "string" ? input : "";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const query = value(params.q).trim();

  return {
    alternates: {
      canonical: "/accommodation",
    },
    title: catalogueTitle,
    description: catalogueDescription,
    openGraph: {
      type: "website",
      url: "/accommodation",
      siteName: "Wellyura",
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
    robots: query
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
        },
  };
}

export default async function AccommodationPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const initialQuery = value(params.q).trim();

  return (
    <>
      {!initialQuery && <AccommodationCatalogueStructuredData path="/accommodation" title={catalogueTitle} description={catalogueDescription} />}
      <section data-wellyura-balanced-surface="accommodation" className="page-hero accommodation-page-hero">
        <div data-wellyura-balanced-hero="accommodation" className="shell">
          <div>
            <span className="eyebrow">
              Accommodation
            </span>

            <h1 data-wellyura-wide-page="accommodation">
              Find student accommodation
              <br />
              <em>abroad.</em>
            </h1>
          </div>

          <p>
            Housing belongs inside the study decision.
            Browse curated listings with location, cost,
            amenities and campus commute context.
          </p>
          <div className="accommodation-hero-art">
            <CatalogIllustration kind="accommodation" />
          </div>
        </div>

        <div className="shell london-catalog-entry"><a href="/accommodation/london">Student accommodation in London &rarr;</a></div>
      </section>

      <section className="section shell">
        <AccommodationFilterList
          stays={accommodations}
          initialQuery={initialQuery}
        />
      </section>

      <section className="section shell">
        <div className="personalised-accommodation-cta">
          <div>
            <span className="eyebrow">
              Personalised search
            </span>

            <h2>
              Can&apos;t find the right stay?
            </h2>

            <p>
              Tell us the location, budget and kind of
              accommodation you need. Our accommodation
              team can explore suitable options beyond
              the properties currently listed.
            </p>
          </div>

          <Link
            href="/accommodation/personalised-search"
            className="button button-dark"
          >
            Request a personalised search
          </Link>
        </div>
      </section>
    </>
  );
}
