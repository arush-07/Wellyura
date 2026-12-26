import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import { ealingRateNote, ealingTenancies, getEalingRoomDetails } from "@/lib/ealing-residence";

export function EalingTenancyPricing({ slug }: { slug: string }) {
  const room = getEalingRoomDetails(slug);
  if (!room) return null;
  return (
    <section className="entity-section">
      <h2>Tenancy options</h2>
      <p>{ealingRateNote}</p>
      <div className="ealing-tenancy-scroll">
        <table className="ealing-tenancy-table">
          <thead><tr><th scope="col">Tenancy</th><th scope="col">Duration</th><th scope="col">Weekly rent</th></tr></thead>
          <tbody>{ealingTenancies.map((option, index) => (
            <tr key={option.name}>
              <th scope="row">{option.name}</th><td>{option.duration}</td>
              <td>{formatAccommodationPrice(room.rates[index], "United Kingdom")} / week</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="grouped-property-note">Laundry and cleaning may incur extra charges. Rates depend on the tenancy selected. Security deposit and booking conditions are to be confirmed.</p>
    </section>
  );
}
