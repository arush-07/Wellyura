import { accommodations, type Accommodation } from "@/lib/accommodations";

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

export function groupAccommodationListings(
  stays: Accommodation[],
): AccommodationListing[] {
  const seen = new Set<string>();

  return stays.flatMap((stay) => {
    const property = stay.slug.startsWith("disraeli-homestay-")
      ? getDisraeliProperty()
      : stay;

    if (seen.has(property.slug)) return [];

    seen.add(property.slug);
    return [property];
  });
}
