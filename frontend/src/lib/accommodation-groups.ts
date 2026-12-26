import { accommodations, type Accommodation } from "@/lib/accommodations";
import { stationCourtRooms, stationCourtPhotos, stationCourtAmenities, stationCourtAbout, stationCourtCommute } from "@/lib/station-court-residence";
import { aldgateRooms, aldgatePricedRooms, aldgatePhotos, aldgateAmenities, aldgateAbout, aldgateCommute } from "@/lib/aldgate-residence";
import { ealingRooms, ealingCommonImages, ealingAmenities, ealingAbout, ealingCommute } from "@/lib/ealing-residence";

export type AccommodationListing = Accommodation & {
  roomCount?: number;
};

export const disraeliRooms = accommodations.filter(
  (stay) => stay.slug.startsWith("disraeli-homestay-"),
);

export function getDisraeliProperty(): AccommodationListing {
  const first = disraeliRooms[0];

  return {
    ...first,
    slug: "disraeli-homestay",
    name: "Disraeli Homestay",
    priceCad: Math.min(...disraeliRooms.map((room) => room.priceCad)),
    roomCount: disraeliRooms.length,
    description:
      "Explore individual room options within Disraeli Homestay in London. Compare rooms, photographs, amenities and monthly prices.",
  };
}

export function getEalingProperty(): AccommodationListing {
  return {
    ...ealingRooms[0],
    slug: "ealing-residence",
    name: "Ealing Residence",
    priceCad: Math.min(...ealingRooms.map((room) => room.priceCad)),
    roomCount: ealingRooms.length,
    description: ealingAbout,
    amenities: ealingAmenities,
    images: ealingCommonImages,
    commute: ealingCommute,
  };
}

export function getStationCourtProperty(): AccommodationListing {
  return {
    ...stationCourtRooms[0],
    slug: "station-court-residence",
    name: "Station Court Residence",
    priceCad: Math.min(...stationCourtRooms.map((room) => room.priceCad)),
    roomCount: stationCourtRooms.length,
    description: stationCourtAbout,
    amenities: stationCourtAmenities,
    images: stationCourtPhotos.map((photo) => photo.src),
    commute: stationCourtCommute,
  };
}

export function getAldgateProperty(): AccommodationListing {
  return {
    ...aldgatePricedRooms[0],
    slug: "aldgate-residence",
    name: "Aldgate Residence",
    priceCad: Math.min(...aldgatePricedRooms.map((room) => room.priceCad)),
    roomCount: aldgateRooms.length,
    description: aldgateAbout,
    amenities: aldgateAmenities,
    images: aldgatePhotos.map((photo) => photo.src),
    commute: aldgateCommute,
  };
}

export function getGroupedAccommodation(slug: string): AccommodationListing | undefined {
  if (slug === "disraeli-homestay") return getDisraeliProperty();
  if (slug === "ealing-residence") return getEalingProperty();
  if (slug === "station-court-residence") return getStationCourtProperty();
  if (slug === "aldgate-residence") return getAldgateProperty();
  return undefined;
}

export function groupAccommodationListings(
  stays: Accommodation[],
): AccommodationListing[] {
  const seen = new Set<string>();

  return stays.flatMap((stay) => {
    const property = stay.slug.startsWith("disraeli-homestay-")
      ? getDisraeliProperty()
      : stay.slug.startsWith("ealing-residence-")
        ? getEalingProperty()
        : stay.slug.startsWith("station-court-residence-")
          ? getStationCourtProperty()
          : stay.slug.startsWith("aldgate-residence-")
            ? getAldgateProperty()
            : stay;

    if (seen.has(property.slug)) return [];

    seen.add(property.slug);
    return [property];
  });
}
