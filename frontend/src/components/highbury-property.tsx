import { GroupedProperty } from "@/components/grouped-property";
import { getHighburyProperty } from "@/lib/accommodation-groups";
import { highburyRooms, highburyAbout, highburyAddress, highburyAmenities, highburyPhotos, highburyRateNote, highburyUniversities, highburySource, highburyMap } from "@/lib/highbury-residence";

export function HighburyProperty() {
  return (
    <GroupedProperty
      property={getHighburyProperty()}
      rooms={highburyRooms}
      about={highburyAbout}
      commonAmenities={highburyAmenities}
      galleryPhotos={highburyPhotos}
      address={highburyAddress}
      rateNote={`${highburyRateNote} Room photographs are representative and shared between room types; exact layout, floor and view may vary.`}
      locationDetails={(
        <>
          <p><a className="arrow-link" href={highburyMap} target="_blank" rel="noreferrer">View property on Google Maps</a></p>
          <h3>Nearby universities and campuses</h3>
          <p>Distances as listed by the accommodation provider, not confirmed walking distances.</p>
          <p>Provider estimates: Co-op Food Highbury and Emirates Stadium are about six minutes away on foot; Highbury Fields is about 14 minutes away. Holloway Road station is on the Piccadilly line.</p>
          <div className="ealing-tenancy-scroll">
            <table className="ealing-tenancy-table">
              <thead><tr><th scope="col">Institution / campus</th><th scope="col">Listed distance</th></tr></thead>
              <tbody>{highburyUniversities.map(([name, distance]) => <tr key={name}><th scope="row">{name}</th><td>{distance}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="grouped-property-note">Booking and cancellation terms, smoking, pets, visitors and other house rules require confirmation.</p>
          <p><a className="arrow-link" href={highburySource} target="_blank" rel="noreferrer">Original provider listing</a></p>
        </>
      )}
    />
  );
}
