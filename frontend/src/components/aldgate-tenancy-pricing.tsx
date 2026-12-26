import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import { getAldgateRoomDetails, aldgateRateNote, aldgateTenancies } from "@/lib/aldgate-residence";

export function AldgateTenancyPricing({ slug }: { slug: string }) {
  const room = getAldgateRoomDetails(slug);
  if (!room) return null;
  const rates = room.rates;
  return (
    <section className="entity-section">
      <h2>Tenancy options - 2027–2028</h2>
      {rates ? <>
        <p>{aldgateRateNote}</p>
        <div className="ealing-tenancy-scroll">
          <table className="ealing-tenancy-table">
            <thead><tr><th scope="col">Tenancy</th><th scope="col">Duration</th><th scope="col">Weekly rent</th></tr></thead>
            <tbody>{aldgateTenancies.map((option, index) => (
              <tr key={option.name}><th scope="row">{option.name}</th><td>{option.duration}</td><td>{formatAccommodationPrice(rates[index], "United Kingdom")} / week</td></tr>
            ))}</tbody>
          </table>
        </div>
      </> : <p>Price on request. Please enquire for weekly rent, tenancy durations, move-in dates and availability. No published rate is available for this studio type.</p>}
    </section>
  );
}
