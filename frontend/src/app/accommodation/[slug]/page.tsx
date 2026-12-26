import { DisraeliProperty } from "@/components/disraeli-property";
import { getGroupedAccommodation } from "@/lib/accommodation-groups";
import { EalingProperty } from "@/components/ealing-property";
import { StationCourtProperty } from "@/components/station-court-property";
import { AldgateProperty } from "@/components/aldgate-property";
import { HighburyProperty } from "@/components/highbury-property";
import { HighburyTenancyPricing } from "@/components/highbury-tenancy-pricing";
import { getHighburyAccommodation, getHighburyRoomDetails, highburyRateNote } from "@/lib/highbury-residence";
import { AldgateTenancyPricing } from "@/components/aldgate-tenancy-pricing";
import { getAldgateAccommodation, getAldgateRoomDetails, aldgateRateNote } from "@/lib/aldgate-residence";
import { StationCourtTenancyPricing } from "@/components/station-court-tenancy-pricing";
import { getStationCourtRoomDetails, stationCourtRateNote } from "@/lib/station-court-residence";
import { EalingTenancyPricing } from "@/components/ealing-tenancy-pricing";
import { PropertyGallery } from "@/components/property-gallery";
import { getEalingRoomDetails, ealingRateNote } from "@/lib/ealing-residence";
import { Fragment } from "react";
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data";
import { accommodationBreadcrumbs, AccommodationStructuredData, buildAccommodationMetadata } from "@/components/accommodation-seo";
import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  Check,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import {
  AccommodationActions,
} from "@/components/accommodation-actions";

import {
  accommodations,
} from "@/lib/accommodations";

import {
  formatCad,
} from "@/lib/format";


export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const stay = getGroupedAccommodation(slug) ?? accommodations.find(
    (item) => item.slug === slug,
  ) ?? getAldgateAccommodation(slug) ?? getHighburyAccommodation(slug);

  if (!stay) {
    return {
      title: "Accommodation not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return buildAccommodationMetadata(stay);
}

export default async function AccommodationDetailPage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;

  const stay = getGroupedAccommodation(slug) ?? accommodations.find(
    (item) => item.slug === slug,
  ) ?? getAldgateAccommodation(slug) ?? getHighburyAccommodation(slug);

  if (!stay) {
    notFound();
  }

  if (slug === "disraeli-homestay") return <DisraeliProperty />;
  if (slug === "ealing-residence") return <EalingProperty />;
  if (slug === "station-court-residence") return <StationCourtProperty />;
  if (slug === "aldgate-residence") return <AldgateProperty />;
  if (slug === "highbury-residence") return <HighburyProperty />;
  const ealingRoom = getEalingRoomDetails(slug);
  const stationCourtRoom = getStationCourtRoomDetails(slug);
  const aldgateRoom = getAldgateRoomDetails(slug);
  const highburyRoom = getHighburyRoomDetails(slug);
  const residenceRoom = ealingRoom || stationCourtRoom || aldgateRoom || highburyRoom;

  return (
    <>
      <BreadcrumbStructuredData items={accommodationBreadcrumbs(stay)} />
      <AccommodationStructuredData stay={stay} description={stay.description} images={residenceRoom ? stay.images : stay.images.slice(1)} />
      <section className={`entity-hero${residenceRoom ? " ealing-room-hero" : ""}`}>
        <div className="shell">
          <div className="entity-breadcrumb">
            <Link href="/accommodation">
              <ArrowLeft size={14} />
              Accommodation
            </Link>

            {accommodationBreadcrumbs(stay).slice(1, -1).map((item) => (
              <Fragment key={item.path}>
                <span>/</span>
                <Link href={item.path}>{item.name}</Link>
              </Fragment>
            ))}
            <span>/</span>
            <strong>{stay.name}</strong>
          </div>

          <div className="entity-heading">
            <div>
              <span className="eyebrow">
                {stay.type}
              </span>

              <h1>{stay.name}</h1>

              <p>{stay.description}</p>

              <div className="page-hero-meta">
                <span className="stat-pill">
                  <MapPin size={14} />
                  {stay.city}
                </span>

                <span className="stat-pill">
                  {stay.genderPolicy}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        {residenceRoom ? (
          <>
            <Link href={highburyRoom ? "/accommodation/highbury-residence" : aldgateRoom ? "/accommodation/aldgate-residence" : stationCourtRoom ? "/accommodation/station-court-residence" : "/accommodation/ealing-residence"} className="button button-outline">Back to {highburyRoom ? "Highbury I Residence" : aldgateRoom ? "Aldgate Residence" : stationCourtRoom ? "Station Court Residence" : "Ealing Residence"}</Link>
            <PropertyGallery photos={stay.images.map((src, index) => ({ src, alt: `${stay.name} in ${stay.city} - representative photo ${index + 1}` }))} name={stay.name} />
            <p className="grouped-property-note">Representative room photographs; exact layout and view may vary. {stationCourtRoom && "The same representative photographs are used for all three Station Court room types."}{aldgateRoom && " Studio photographs are shared between room types and do not confirm a particular floor or view."}{highburyRoom && " Representative photographs are shared between room types and do not confirm a particular floor or view."}</p>
          </>
        ) : (
        <div className="accommodation-grid">
          {stay.images.slice(1).map(
            (image, index) => (
              <Image
                className="stay-image"
                src={image}
                alt={`${stay.name} in ${stay.city} - photo ${index + 1}`}
                width={900}
                height={600}
                key={image}
              />
            ),
          )}
        </div>
        )}

        <div className="entity-layout">
          <div>
            <section className="entity-section">
              <h2>What is included</h2>

              <div className="tag-list">
                {stay.amenities.map(
                  (amenity) => (
                    <span key={amenity}>
                      <Check size={13} />
                      {amenity}
                    </span>
                  ),
                )}
              </div>
            </section>

            <section className="entity-section">
              <h2>Location context</h2>

              <p>
                {stay.commute}. Exact travel times
                and availability need to be
                reconfirmed before enquiry.
              </p>
            </section>

            {ealingRoom && <EalingTenancyPricing slug={stay.slug} />}
            {stationCourtRoom && <StationCourtTenancyPricing slug={stay.slug} />}
            {aldgateRoom && <AldgateTenancyPricing slug={stay.slug} />}
            {highburyRoom && <HighburyTenancyPricing slug={stay.slug} />}
            <AccommodationActions
              accommodationSlug={stay.slug}
              accommodationName={stay.name}
              accommodationType={stay.type}
            />
          </div>

          <aside className="entity-sidebar">
            <div className="sidebar-card">
              <span className="card-kicker">
                {highburyRoom ? "2027–2028 full-year rent" : stay.priceCad === null ? "Rent information" : residenceRoom ? "Advertised weekly rate from" : "Monthly estimate"}
              </span>

              <h3>
                {stay.priceCad === null ? "Price on request" : <>{formatAccommodationPrice(stay.priceCad, stay.country)} / {stay.billingPeriod}</>}
              </h3>

              <p>
                {highburyRoom ? highburyRateNote : aldgateRoom ? (stay.priceCad === null ? "Enquire for rent, tenancy terms and availability." : aldgateRateNote) : stationCourtRoom ? stationCourtRateNote : ealingRoom ? ealingRateNote : "Estimated monthly listing price shown in the local currency."}
              </p>
            </div>

            <div className="sidebar-card source-box">
              <strong>
                <ShieldCheck size={14} />
                Listing notice
              </strong>

              <p>
                Availability, dates and final
                pricing are reconfirmed after
                submitting an inquiry.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
