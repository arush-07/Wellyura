import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import { getHighburyRoomDetails, highburyRateNote, highburyTenancies } from "@/lib/highbury-residence";

export function HighburyTenancyPricing({ slug }: { slug: string }) {
  const room = getHighburyRoomDetails(slug);
  if (!room) return null;
  const rates = room.rates;
  const money = (amount: number) => `${formatAccommodationPrice(amount, "United Kingdom")} / week`;
  return (
    <section className="entity-section">
      <h2>Tenancy options</h2>
      <p>{highburyRateNote}</p>
      <h3>2027–2028</h3>
      {rates ? <div className="ealing-tenancy-scroll">
        <table className="ealing-tenancy-table">
          <thead><tr><th scope="col">Tenancy</th><th scope="col">Duration</th><th scope="col">Weekly rent</th></tr></thead>
          <tbody>{highburyTenancies.map((option, index) => <tr key={option.name}><th scope="row">{option.name}</th><td>{option.duration}</td><td>{money(rates[index])}</td></tr>)}</tbody>
        </table>
      </div> : <p>Price on request for 2027–2028. Enquire for rent, tenancy terms and availability.</p>}
      <h3>2026–2027</h3>
      {room.flex !== null ? <div className="ealing-tenancy-scroll">
        <table className="ealing-tenancy-table">
          <thead><tr><th scope="col">Tenancy</th><th scope="col">Duration</th><th scope="col">Listed promotional rate</th></tr></thead>
          <tbody><tr><th scope="row">Flexible</th><td>Minimum 18 weeks</td><td>{money(room.flex)}{room.previous !== null && <> (previously {money(room.previous)})</>}</td></tr></tbody>
        </table>
      </div> : <p>Published all-year rate: {room.allYear2026 !== null ? money(room.allYear2026) : "On request"}. Flexible rate and remaining tenancy dates not confirmed. <a className="arrow-link" href="https://www.gobritanya.com/student-residences/london/highbury-residence/bronze-studio-courtyard-view-upper-level/2026-2027" target="_blank" rel="noreferrer">Provider room listing</a>.</p>}
    </section>
  );
}
