import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data";
import { accommodations } from "@/lib/accommodations";
import { groupAccommodationListings } from "@/lib/accommodation-groups";
import { formatAccommodationPrice } from "@/lib/accommodation-pricing";

const title = "Student Accommodation in London";
const description = "Compare student accommodation in London, including furnished en-suite rooms, studios and homestays. Explore rent, amenities and locations with Wellyura.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/accommodation/london" },
  openGraph: {
    type: "website",
    title: `${title} | Wellyura`,
    description,
    url: "/accommodation/london",
    siteName: "Wellyura",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: `${title} | Wellyura`, description },
  robots: { index: true, follow: true },
};

export default function LondonAccommodationPage() {
  const stays = groupAccommodationListings(accommodations.filter(
    (stay) => stay.city.trim().toLowerCase() === "london" && stay.country === "United Kingdom",
  ));
  const featured = ["ealing-residence", "disraeli-homestay"];
  const order = (slug: string) => { const i = featured.indexOf(slug); return i < 0 ? featured.length : i; };
  stays.sort((a, b) => order(a.slug) - order(b.slug));
  return (
    <div className="london-seo-page">
      <BreadcrumbStructuredData items={[
        { name: "Accommodation", path: "/accommodation" },
        { name: "London", path: "/accommodation/london" },
      ]} />
      <section className="london-seo-hero">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="london-seo-breadcrumb"><Link href="/">Home</Link> / <Link href="/accommodation">Accommodation</Link> / <span aria-current="page">London</span></nav>
          <div className="london-hero-copy">
          <span className="eyebrow">Study and live in London</span>
          <h1>Student accommodation in <em>London.</em></h1>
          <p>Find a place to live while studying in London. Compare furnished en-suite rooms, self-contained studios and homestays by rental period, facilities and location.</p>
          <div className="london-seo-actions"><a className="button button-dark" href="#london-properties">Explore London properties</a><Link className="button button-outline" href="/accommodation/personalised-search">Request personalised help</Link></div>
          </div>
          <div className="london-hero-art" aria-hidden="true">
            <svg viewBox="0 0 460 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="230" cy="140" r="96" fill="#e8e5da" />
              <circle cx="230" cy="140" r="110" stroke="#b9b7ad" strokeDasharray="3 6" />
              <g className="london-art-shape" stroke="#11162b" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
                <path d="M148 213 H312" />
                <path d="M162 211 V128 H198 V211 M158 128 H202 L180 99 Z" fill="#faf6eb" />
                <path d="M170 99 V88 H190 V99 M180 88 V78" fill="#f46b49" />
                <path d="M165 128 H195 V153 H165 Z" fill="#f4c2ae" />
                <circle cx="180" cy="140.5" r="9" fill="#fffaf1" />
                <path d="M180 135 V141 L184 144 M171 166 V202 M180 166 V202 M189 166 V202" />
                <path d="M202 211 V182 H224 V161 L248 150 L272 161 V182 H296 V211 Z" fill="#faf6eb" />
                <path d="M216 182 H282 M232 170 H264 M211 193 V204 M224 193 V204 M237 193 V204 M250 193 V204 M263 193 V204 M276 193 V204 M289 193 V204" />
                <path d="M238 211 V195 Q248 181 258 195 V211" fill="#d4e7ae" />
                <path d="M145 221 Q158 216 171 221 T197 221 T223 221 T249 221 T275 221 T301 221" stroke="#4056ef" />
                <g stroke="#4056ef" strokeWidth="1.7" fill="none">
  <circle cx="282" cy="108" r="28" />
  <path d="M254 108 H310 M282 80 V136 M262.2 88.2 L301.8 127.8 M301.8 88.2 L262.2 127.8" />
  <path d="M282 108 L278 158 M282 108 L306 158 M275 158 H309" />
  <g fill="#faf6eb">
    <rect x="278.5" y="77" width="7" height="6" rx="2" />
    <rect x="306.5" y="105" width="7" height="6" rx="2" />
    <rect x="278.5" y="133" width="7" height="6" rx="2" />
    <rect x="250.5" y="105" width="7" height="6" rx="2" />
    <rect x="258.7" y="85.2" width="7" height="6" rx="2" />
    <rect x="298.3" y="85.2" width="7" height="6" rx="2" />
    <rect x="258.7" y="124.8" width="7" height="6" rx="2" />
    <rect x="298.3" y="124.8" width="7" height="6" rx="2" />
  </g>
  <circle cx="282" cy="108" r="3.5" fill="#f46b49" />
</g>
              </g>
              <g className="london-art-connectors" stroke="#92948d" strokeDasharray="3 4" strokeWidth="1.3">
                <path d="M161 125 H49 V105 M314 108 H411 V105 M157 191 H49 V211 M303 191 H411 V211" />
              </g>
              <g className="london-art-labels" fill="#11162b" fontSize="10" fontWeight="700" letterSpacing="1.2" textAnchor="middle">
                <text x="49" y="94">STUDY</text>
                <text x="411" y="94">EXPLORE</text>
                <text x="49" y="226">LIVE</text>
                <text x="411" y="226">BELONG</text>
              </g>
              <g className="london-art-tagline">
                <path d="M215 274 H245" stroke="#f46b49" strokeWidth="3" strokeLinecap="round" />
                <text x="230" y="299" fill="#11162b" fontSize="11" fontWeight="700" letterSpacing="1.8" textAnchor="middle">MAKE LONDON YOUR HOME.</text>
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section id="london-properties" className="shell london-seo-section">
        <span className="eyebrow">Explore our listings</span>
        <h2>Student housing options in London</h2>
        <p>{stays.length} property listings to explore. Advertised prices are shown in GBP and are subject to availability and confirmation of your tenancy dates.</p>
        <div className="london-seo-grid">
          {stays.map((stay) => (
            <Link key={stay.slug} href={`/accommodation/${stay.slug}`} className="london-seo-card">
              {stay.images[0] && <Image src={stay.images[0]} alt={`${stay.name} in London`} width={640} height={400} sizes="(max-width: 640px) 90vw, (max-width: 1050px) 45vw, 30vw" />}
              <div className="london-seo-card-body">
                <span className="london-seo-type">{stay.type}</span>
                <h3>{stay.name}</h3>
                <strong>{stay.roomCount ? "From " : ""}{formatAccommodationPrice(stay.priceCad, stay.country)} / {stay.billingPeriod}</strong>
                <p>{stay.roomCount ? `${stay.roomCount} room options` : stay.genderPolicy}</p>
                <span className="london-seo-card-cta">View property details &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="shell london-seo-section">
        <h2>Which type of student accommodation suits you?</h2>
        <div className="london-seo-info-grid">
          <article><h3>En-suite rooms</h3><p>A private bedroom and bathroom, with a kitchen typically shared with other residents. Check the individual listing for facilities and tenancy options.</p></article>
          <article><h3>Private studios</h3><p>Self-contained living with a private kitchen and bathroom. Compare the room size, rental period and what is included before choosing.</p></article>
          <article><h3>Homestays</h3><p>Furnished accommodation in a home environment. Facilities, household rules and bathroom arrangements vary by listing.</p></article>
        </div>
      </section>
      <section className="shell london-seo-section london-seo-guide">
        <h2>Where to live while studying in London</h2>
        <p>Start with your university campus and compare the door-to-door commute, not just the distance on a map. Consider travel costs, evening transport, nearby shops and the facilities you need for studying.</p>
        <h3>North Acton and West London</h3>
        <p><Link href="/accommodation/ealing-residence">Ealing Residence</Link> is a student residence in North Acton with en-suite and studio options. Its listing describes a location close to North Acton Underground Station, as well as shared study and social spaces.</p>
        <h3>Homestay options in London</h3>
        <p><Link href="/accommodation/disraeli-homestay">Disraeli Homestay</Link> offers several room options with monthly advertised rents. Compare the facilities and bathroom arrangements on each room page before enquiring.</p>
        <h3>Planning your university commute</h3>
        <p>Use our <Link href="/universities">university catalogue</Link> and <Link href="/programmes">programme catalogue</Link> to explore where you may study. Confirm your exact campus with your institution and check the journey before committing to a room.</p>
      </section>
      <section className="shell london-seo-section london-seo-guide">
        <h2>Questions about student housing in London</h2>
        <h3>How much does student accommodation cost?</h3>
        <p>Costs vary by property, room type and tenancy length. Our listings show weekly or monthly rent as supplied. To compare a weekly rate with an average monthly budget, multiply the weekly amount by 52 and divide by 12; actual payment schedules may differ.</p>
        <h3>Are bills included?</h3>
        <p>Some properties advertise inclusive bills. Check the individual listing and ask which utilities, laundry or other charges are included before confirming a booking.</p>
        <h3>Can international students enquire?</h3>
        <p>Yes. Students can explore the listings and sign in to request availability. Eligibility, occupancy, deposits and tenancy terms need confirmation for the chosen room.</p>
        <h3>What if my preferred room is not available?</h3>
        <p>Use our <Link href="/accommodation/personalised-search">personalised accommodation request</Link> to share your preferred location, dates and budget with the housing team. Sign-in is required.</p>
      </section>
      <section className="shell london-seo-section">
        <div className="london-seo-bottom"><div><h2>Find a London home that fits your study plans.</h2><p>Compare properties or ask our team to help with your accommodation search.</p></div><Link className="button button-lime" href="/accommodation/personalised-search">Request accommodation help</Link></div>
      </section>
    </div>
  );
}
