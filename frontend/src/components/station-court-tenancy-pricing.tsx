import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import { getStationCourtRoomDetails, stationCourtRateNote, stationCourtTenancies } from "@/lib/station-court-residence";

export function StationCourtTenancyPricing({ slug }: { slug: string }) {
  const room = getStationCourtRoomDetails(slug);
  if (!room) return null;
  return (
    <section className="entity-section">
      <h2>Tenancy options - 2027-2028</h2>
      <p>{stationCourtRateNote}</p>
      <div className="ealing-tenancy-scroll">
        <table className="ealing-tenancy-table">
          <thead><tr><th scope="col">Tenancy</th><th scope="col">Duration</th><th scope="col">Weekly rent</th></tr></thead>
          <tbody>{stationCourtTenancies.map((option, index) => (
            <tr key={option.name}><th scope="row">{option.name}</th><td>{option.duration}</td><td>{formatAccommodationPrice(room.rates[index], "United Kingdom")} / week</td></tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
