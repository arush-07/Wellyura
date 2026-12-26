import { GroupedProperty } from "@/components/grouped-property";
import { getAldgateProperty } from "@/lib/accommodation-groups";
import { aldgateRooms, aldgateAbout, aldgateAddress, aldgateAmenities, aldgatePhotos, aldgateRateNote, aldgateUniversities, aldgateSource, aldgateMap } from "@/lib/aldgate-residence";

export function AldgateProperty() {
  return (
    <GroupedProperty
      property={getAldgateProperty()}
      rooms={aldgateRooms}
      about={aldgateAbout}
      commonAmenities={aldgateAmenities}
      galleryPhotos={aldgatePhotos}
      address={aldgateAddress}
      rateNote={`${aldgateRateNote} Room photographs are representative and shared between studio types; exact layout, floor and view may vary.`}
      locationDetails={(
        <>
          <p><a className="arrow-link" href={aldgateMap} target="_blank" rel="noreferrer">View property on Google Maps</a></p>
          <h3>Nearby universities and campuses</h3>
          <p>Distances as listed by the accommodation provider, not confirmed walking distances.</p>
          <div className="ealing-tenancy-scroll">
            <table className="ealing-tenancy-table">
              <thead><tr><th scope="col">Institution / campus</th><th scope="col">Listed distance</th></tr></thead>
              <tbody>{aldgateUniversities.map(([name, distance]) => <tr key={name}><th scope="row">{name}</th><td>{distance}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="grouped-property-note">Booking and cancellation terms, smoking, pets, visitors and other house rules require confirmation.</p>
          <p><a className="arrow-link" href={aldgateSource} target="_blank" rel="noreferrer">Original provider listing</a></p>
        </>
      )}
    />
  );
}
