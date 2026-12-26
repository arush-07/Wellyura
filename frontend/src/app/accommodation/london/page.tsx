import { CatalogIllustration } from "@/components/catalog-illustration";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data";
import { AccommodationCatalogueStructuredData } from "@/components/accommodation-seo";
import { accommodations } from "@/lib/accommodations";
import { groupAccommodationListings } from "@/lib/accommodation-groups";
import { formatAccommodationPrice } from "@/lib/accommodation-pricing";

const title = "Student Accommodation in London";
const description = "Compare London student accommodation in North Acton, Tottenham, Aldgate and Holloway, plus homestays. Explore en-suite rooms, studios, rent and tenancy options.";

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
    images: [{ url: "/opengraph-image.png", alt: "Wellyura" }],
  },
  twitter: { card: "summary_large_image", title: `${title} | Wellyura`, description, images: ["/twitter-image.png"] },
  robots: { index: true, follow: true },
};

export default function LondonAccommodationPage() {
  const stays = groupAccommodationListings(accommodations.filter(
    (stay) => stay.city.trim().toLowerCase() === "london" && stay.country === "United Kingdom",
  ));
  const featured = ["ealing-residence", "disraeli-homestay", "station-court-residence", "aldgate-residence", "highbury-residence"];
  const order = (slug: string) => { const i = featured.indexOf(slug); return i < 0 ? featured.length : i; };
  stays.sort((a, b) => order(a.slug) - order(b.slug));
  return (
    <div className="london-seo-page">
      <AccommodationCatalogueStructuredData path="/accommodation/london" title={title} description={description} stays={stays} />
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
            <CatalogIllustration kind="london" />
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
                {stay.slug === "ealing-residence" && <p>Advertised 2026-2027 rates; tenancy terms apply.</p>}
                {["station-court-residence", "aldgate-residence", "highbury-residence"].includes(stay.slug) && <p>2027-2028 full-year rate (51 weeks)</p>}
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
        <h3>Tottenham and North London</h3>
        <p><Link href="/accommodation/station-court-residence">Station Court Residence</Link> offers three en-suite room types near Seven Sisters station, with advertised weekly rates for 2027-2028.</p>
        <h3>Aldgate and East London</h3>
        <p><Link href="/accommodation/aldgate-residence">Aldgate Residence</Link> offers six self-contained studio types near Aldgate East station. Three have advertised weekly rates for 2027–2028; three have prices on request.</p>
        <h3>Holloway and North London</h3>
        <p><Link href="/accommodation/highbury-residence">Highbury I Residence</Link> offers nine en-suite and studio types near Holloway Road station. Published 2027–2028 full-year rates start at £375 per week; 2026–2027 flexible offers are listed separately.</p>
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
