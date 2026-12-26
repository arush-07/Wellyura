import { GroupedProperty } from "@/components/grouped-property";
import { getStationCourtProperty } from "@/lib/accommodation-groups";
import { stationCourtRooms, stationCourtAbout, stationCourtAddress, stationCourtAmenities, stationCourtPhotos, stationCourtRateNote, stationCourtUniversities, stationCourtSource, stationCourtMap } from "@/lib/station-court-residence";

export function StationCourtProperty() {
  return (
    <GroupedProperty
      property={getStationCourtProperty()}
      rooms={stationCourtRooms}
      about={stationCourtAbout}
      commonAmenities={stationCourtAmenities}
      galleryPhotos={stationCourtPhotos}
      address={stationCourtAddress}
      rateNote={`${stationCourtRateNote} Room images are representative and shared between the three room types; exact layout and view may vary.`}
      locationDetails={(
        <>
          <p><a className="arrow-link" href={stationCourtMap} target="_blank" rel="noreferrer">View property on Google Maps</a></p>
          <h3>Nearby universities and campuses</h3>
          <p>Distances as listed by the accommodation provider, not confirmed walking distances.</p>
          <div className="ealing-tenancy-scroll">
            <table className="ealing-tenancy-table">
              <thead><tr><th scope="col">Institution / campus</th><th scope="col">Listed distance</th></tr></thead>
              <tbody>{stationCourtUniversities.map(([name, distance]) => <tr key={name}><th scope="row">{name}</th><td>{distance}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="grouped-property-note">Common room refurbishment dates, booking and cancellation terms, smoking, pets, visitors and other house rules require confirmation.</p>
          <p><a className="arrow-link" href={stationCourtSource} target="_blank" rel="noreferrer">Original provider listing</a></p>
        </>
      )}
    />
  );
}
