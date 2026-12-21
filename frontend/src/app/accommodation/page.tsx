import type { Metadata } from "next";

import { AccommodationFilterList } from "@/components/accommodation-filter-list";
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
    title:
      "Student Accommodation Abroad: Housing Near Universities",
    description:
      "Explore student accommodation near universities and study destinations. Compare location, cost, amenities and campus commute context with Wellyura.",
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
      <section className="page-hero">
        <div className="shell">
          <div>
            <span className="eyebrow">
              Accommodation
            </span>

            <h1>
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
        </div>
      </section>

      <section className="section shell">
        <AccommodationFilterList
          stays={accommodations}
          initialQuery={initialQuery}
        />
      </section>
    </>
  );
}
