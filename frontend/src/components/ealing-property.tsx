import { GroupedProperty } from "@/components/grouped-property";
import { getEalingProperty } from "@/lib/accommodation-groups";
import { ealingRooms, ealingAbout, ealingAddress, ealingAmenities, ealingCommonImages, ealingRateNote } from "@/lib/ealing-residence";

export function EalingProperty() {
  return (
    <GroupedProperty
      property={getEalingProperty()}
      rooms={ealingRooms}
      about={ealingAbout}
      commonAmenities={ealingAmenities}
      galleryPhotos={ealingCommonImages.map((src, index) => ({ src, alt: `Ealing Residence common areas - photo ${index + 1}` }))}
      address={ealingAddress}
      rateNote={ealingRateNote}
    />
  );
}
