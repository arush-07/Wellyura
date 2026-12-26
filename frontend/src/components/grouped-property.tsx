// Wellyura grouped property upgrade
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bath, BedDouble, BookOpen, Check, CookingPot, Gift, MapPin, Thermometer, UsersRound, WashingMachine, Wifi } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data";
import { accommodationBreadcrumbs, AccommodationStructuredData } from "@/components/accommodation-seo";
import { PropertyGallery, type PropertyPhoto } from "@/components/property-gallery";
import { PropertySectionNav } from "@/components/property-section-nav";
import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import type { Accommodation, AccommodationDetail } from "@/lib/accommodations";

function normalized(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function getCommonAmenities(rooms: AccommodationDetail[]) {
  const sets = rooms.map((room) => new Set(room.amenities.map(normalized)));
  const seen = new Set<string>();
  return (rooms[0]?.amenities ?? []).filter((amenity) => {
    const key = normalized(amenity);
    if (!key || seen.has(key) || !sets.every((set) => set.has(key))) return false;
    seen.add(key);
    return true;
  });
}

function getPhotos(rooms: AccommodationDetail[]): PropertyPhoto[] {
  const result: PropertyPhoto[] = [];
  const seen = new Set<string>();
  // Use one cover from each room first, then the remaining photos.
  const add = (room: AccommodationDetail, src: string, index: number) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    result.push({ src, alt: `${room.name} in ${room.city} - photo ${index + 1}` });
  };
  rooms.forEach((room) => { if (room.images[0]) add(room, room.images[0], 0); });
  rooms.forEach((room) => room.images.forEach((src, index) => add(room, src, index)));
  return result;
}

function AmenityIcon({ name }: { name: string }) {
  const key = normalized(name);
  const Icon = /wi.?fi|internet/.test(key) ? Wifi
    : /kitchen|cook/.test(key) ? CookingPot
    : /study|desk/.test(key) ? BookOpen
    : /heating|radiator/.test(key) ? Thermometer
    : /bathroom|washroom|shower/.test(key) ? Bath
    : /laundry|washing/.test(key) ? WashingMachine
    : /bed|furnish/.test(key) ? BedDouble : Check;
  return <Icon size={22} aria-hidden="true" />;
}

export function GroupedProperty({ property, rooms, about, galleryPhotos, commonAmenities, address, rateNote, locationDetails }: {
  property: Accommodation;
  rooms: AccommodationDetail[];
  about: string;
  galleryPhotos?: PropertyPhoto[];
  commonAmenities?: string[];
  address?: string;
  rateNote?: string;
  locationDetails?: ReactNode;
}) {
  const photos = galleryPhotos ?? getPhotos(rooms);
  const amenities = commonAmenities ?? getCommonAmenities(rooms);
  const price = formatAccommodationPrice(property.priceCad, property.country);
  const gender = /no preference/i.test(property.genderPolicy) ? "All students" : property.genderPolicy;

  return (
    <>
      <BreadcrumbStructuredData items={accommodationBreadcrumbs(property)} />
      <AccommodationStructuredData stay={property} description={about} images={photos.map((photo) => photo.src)} address={address} grouped />
      <div className="grouped-property-page">
        <div className="grouped-property-breadcrumb">
          <Link href="/accommodation"><ArrowLeft size={15} aria-hidden="true" /> Accommodation</Link>
          <span aria-hidden="true">/</span>
          {accommodationBreadcrumbs(property).some((item) => item.path === "/accommodation/london") ? (
            <Link href="/accommodation/london">{property.city}</Link>
          ) : <span>{property.city}</span>}
          <span aria-hidden="true">/</span>
          <span>{property.name}</span>
        </div>
        <header className="grouped-property-heading">
  <div>
    <span className="eyebrow">{property.type}</span>
    <h1>{property.name}</h1>
    <div className="grouped-property-price">
      <span>{property.slug === "highbury-residence" ? "2027–2028 full-year rates from" : "Starting from"}</span>
      <strong>{price}<small> / {property.billingPeriod}</small></strong>
    </div>
    <p className="grouped-property-location">
      <MapPin size={18} aria-hidden="true" />
      {property.city}, {property.country} · {rooms.length} room options
    </p>
  </div>
</header>
        <PropertyGallery photos={photos} name={property.name} />
        <Link href="/refer-and-earn" className="grouped-property-referral">
          <span className="grouped-property-referral-icon"><Gift size={23} aria-hidden="true" /></span>
          <span><strong>Refer a friend</strong><small>Explore Wellyura's referral programme. Terms and qualifying bookings apply.</small></span>
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
        <PropertySectionNav />
        <section id="property-overview" className="grouped-property-section">
          <h2>About {property.name}</h2>
          <p>{about}</p>
          <div className="grouped-property-facts">
            <span><BedDouble size={19} aria-hidden="true" /> {rooms.length} room options</span>
            <span><UsersRound size={19} aria-hidden="true" /> {gender}</span>
            <span><MapPin size={19} aria-hidden="true" /> {property.city}</span>
          </div>
        </section>
        <section id="property-amenities" className="grouped-property-section">
          <h2>Common amenities</h2>
          <p>{commonAmenities ? "Published facilities at this residence." : "Facilities listed across every room option."}</p>
          {amenities.length > 0 ? (
            <div className="grouped-property-amenities">
              {amenities.map((amenity) => (
                <div key={amenity}><AmenityIcon name={amenity} /><span>{amenity}</span></div>
              ))}
            </div>
          ) : <p>No common amenities are confirmed across all listings yet.</p>}
          <p className="grouped-property-note">Room-specific facilities may differ. Check individual room details before enquiring.</p>
        </section>
        <section id="property-rooms" className="grouped-property-section grouped-property-room-section">
          <h2>Explore {rooms.length} room options</h2>
          <p>Compare photos, {property.billingPeriod === "week" ? "weekly" : "monthly"} prices and individual facilities. Availability is confirmed when you enquire.</p>
          {rateNote && <p className="grouped-property-note">{rateNote}</p>}
          <div className="grouped-room-grid">
            {rooms.map((room) => (
              <Link className="grouped-room-card" href={`/accommodation/${room.slug}`} key={room.slug}>
                {room.images[0] && <div className="grouped-room-image"><Image src={room.images[0]} alt={`${room.name} in ${room.city}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div>}
                <div className="grouped-room-content">
                  <h3>{room.name}</h3>
                  <strong>{room.priceCad === null ? "Price on request" : <>{room.billingPeriod === "week" ? "From " : ""}{formatAccommodationPrice(room.priceCad, room.country)} / {room.billingPeriod}</>}</strong>
                  {property.slug === "highbury-residence" && <p className="grouped-property-note">2027–2028 {room.priceCad === null ? "rent" : "full-year rate (51 weeks)"}</p>}
                  <p>{room.description}</p>
                  <span className="button button-outline">View room details <ArrowRight size={15} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section id="property-location" className="grouped-property-section">
          <h2>Location &amp; connectivity</h2>
          <p className="grouped-property-location"><MapPin size={18} aria-hidden="true" /> {address ?? `${property.city}, ${property.country}`}</p>
          <p>{property.commute}</p>
          {locationDetails}
          <p className="grouped-property-note">Exact travel times, availability and final prices need to be reconfirmed before booking.</p>
        </section>
      </div>
    </>
  );
}
