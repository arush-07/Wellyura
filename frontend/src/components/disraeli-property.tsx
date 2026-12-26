// Wellyura grouped property upgrade
import { GroupedProperty } from "@/components/grouped-property";
import { disraeliRooms, getDisraeliProperty } from "@/lib/accommodation-groups";

export function DisraeliProperty() {
  const rooms = [
    ...disraeliRooms.filter((room) => room.slug !== "disraeli-homestay-en-suite"),
    ...disraeliRooms.filter((room) => room.slug === "disraeli-homestay-en-suite"),
  ];

  return (
    <GroupedProperty
      property={getDisraeliProperty()}
      rooms={rooms}
      about="Disraeli Homestay offers seven individual room options in London, including an en-suite option. Students can compare room photographs, monthly prices and facilities to choose a suitable stay. Washroom and other facilities vary by room; check the individual listing for details."
    />
  );
}
