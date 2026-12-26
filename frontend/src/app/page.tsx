import { groupAccommodationListings } from "@/lib/accommodation-groups";
import { HomeStructuredData } from "@/components/home-structured-data";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  BookMarked,
  Building2,
  Compass,
  GitCompareArrows,
  GraduationCap,
  Handshake,
  Landmark,
  Map,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { CountryCard } from "@/components/country-card";
import { CountryFlag } from "@/components/country-flag";
import { ProgrammeCard } from "@/components/programme-card";
import { SectionHeading } from "@/components/section-heading";
import { UniversityCard } from "@/components/university-card";
import { accommodations } from "@/lib/accommodations";
import { formatAccommodationPrice } from "@/lib/accommodation-pricing";
import { shouldIndexProgramme } from "@/lib/programme-seo";
import {
  countries,
  topProgrammes,
  topUniversities,
} from "@/lib/catalog";

const journey = [
  {
    icon: Compass,
    number: "01",
    title: "Find your area",
    copy: "Start with your university, city or study destination and explore places that fit where you need to be.",
  },
  {
    icon: GitCompareArrows,
    number: "02",
    title: "Compare stays",
    copy: "Look at location, price, accommodation type and the practical details that shape everyday student life.",
  },
  {
    icon: BookMarked,
    number: "03",
    title: "Save & enquire",
    copy: "Keep your strongest accommodation options together and enquire when you are ready to know more.",
  },
  {
    icon: GraduationCap,
    number: "04",
    title: "Plan your move",
    copy: "Use university, programme and destination context to turn your housing choice into a confident move.",
  },
];

export default function HomePage() {
  const featuredUniversities = topUniversities(6);
  const featuredProgrammes = topProgrammes(30)
    .filter((programme) =>
      shouldIndexProgramme(programme.slug, programme.name),
    )
    .slice(0, 8);
  const featuredPropertyOrder = ["ealing-residence", "disraeli-homestay", "station-court-residence", "aldgate-residence"];
  const featuredRank = (slug: string) => {
    const index = featuredPropertyOrder.indexOf(slug);
    return index < 0 ? featuredPropertyOrder.length : index;
  };
  const featuredAccommodations = groupAccommodationListings(accommodations)
    .sort((a, b) => featuredRank(a.slug) - featuredRank(b.slug))
    .slice(0, 4);

  return (
    <>
      <HomeStructuredData />

      <section className="hero-section">
        <div className="hero-grid shell">
          <div className="hero-copy">
            <span className="eyebrow">
              Student accommodation, made simpler
            </span>

            <h1>
              Find your student
              <br />
              <em>home abroad.</em>
            </h1>

            <p>
              Explore student accommodation near universities,
              compare locations and costs, and find a place that
              fits the way you want to study and live.
            </p>

            <form
              className="hero-search"
              action="/accommodation"
            >
              <Search size={21} />

              <input
                name="q"
                aria-label="Search student accommodation"
                placeholder="Search accommodation by city, university or area"
              />

              <button type="submit">
                Find stays
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="hero-suggestions">
              <span>Start exploring</span>

              <Link href="/accommodation">
                Browse all stays
              </Link>

              <Link href="/countries/united-kingdom">
                United Kingdom
              </Link>

              <Link href="/countries/canada">
                Canada
              </Link>

              <Link href="/countries/australia">
                Australia
              </Link>
            </div>
          </div>

          <div
            className="atlas-stage"
            aria-label="Global student accommodation discovery illustration"
          >
            <div className="atlas-orbit atlas-orbit-one" />
            <div className="atlas-orbit atlas-orbit-two" />

            <div className="atlas-globe">
              <span className="atlas-coordinate">
                51.5072? N
              </span>

              <strong>
                YOUR
                <br />
                NEXT
                <br />
                HOME
              </strong>

              <span className="atlas-coordinate atlas-coordinate-bottom">
                0.1276? W
              </span>
            </div>

            <div className="floating-card floating-card-one">
              <CountryFlag
                code="GB"
                name="United Kingdom"
                className="floating-flag"
              />

              <div>
                <strong>United Kingdom</strong>
                <small>Explore student housing</small>
              </div>
            </div>

            <div className="floating-card floating-card-two">
              <CountryFlag
                code="CA"
                name="Canada"
                className="floating-flag"
              />

              <div>
                <strong>Canada</strong>
                <small>Housing near universities</small>
              </div>
            </div>

            <div className="floating-card floating-card-three">
              <Sparkles size={18} />

              <div>
                <strong>Stay shortlist</strong>
                <small>Keep your best options together</small>
              </div>
            </div>

            <div className="atlas-stamp">
              W / 26
            </div>
          </div>
        </div>

        <div
          className="hero-marquee"
          aria-label="Explore accommodation, destinations, universities, programmes and planning"
        >
          <div
            className="hero-marquee-track"
            aria-hidden="true"
          >
            {[0, 1].map((group) => (
              <div
                className="hero-marquee-group"
                key={group}
              >
                {[0, 1].flatMap((cycle) =>
                  [
                    "Accommodation",
                    "Study cities",
                    "Universities",
                    "Programmes",
                    "Plan your move",
                  ].map((item) => (
                    <span
                      key={`${group}-${cycle}-${item}`}
                    >
                      {item}
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell home-accommodation-section">
        <SectionHeading
          eyebrow="Featured student accommodation"
          title="Start with real places you could call home."
          description="Explore student accommodation with pricing, location and commute context before connecting it to your university and study plans."
          href="/accommodation"
        />

        <p className="london-seo-entry"><a href="/accommodation/london">Explore student accommodation in London &rarr;</a></p>
        <div className="accommodation-grid">
          {featuredAccommodations.map((stay, index) => (
            <Link
              href={`/accommodation/${stay.slug}`}
              className="accommodation-card-link"
              key={stay.slug}
            >
              <article className="university-card accommodation-card">
                {stay.roomCount && (
                  <span className="accommodation-room-count">
                    {stay.roomCount} Room Options
                  </span>
                )}
                <Image
                  src={stay.images[0]}
                  alt={stay.name}
                  width={900}
                  height={600}
                  className="university-card-image"
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 860px) 100vw, 50vw"
                />

                <div className="university-card-content">
                  <h3>{stay.name}</h3>

                  <p className="accommodation-location">
                    <MapPin size={15} />
                    {stay.city}, {stay.country}
                  </p>

                  <p className="accommodation-price">
                    {stay.roomCount ? "From " : ""}{formatAccommodationPrice(
                      stay.priceCad,
                      stay.country,
                    )}{" "}
                    / {stay.billingPeriod}
                  </p>

                  <p>{stay.description}</p>

                  <div className="accommodation-card-tags">
                    <span>{stay.type}</span>
                    <span className="gender-policy-pill">
                      {stay.genderPolicy}
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell home-referral-section">
        <div className="home-referral-card">
          <div className="home-referral-copy">
          <span className="eyebrow">Refer & Earn</span>
          <h2>Help a friend find their home abroad.</h2>
          <p>
            Share Wellyura with friends looking for student accommodation
            and become eligible for rewards after a qualifying booking.
          </p>
          <Link className="button button-lime" href="/refer-and-earn">
            Start referring
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          </div>
          <svg className="home-referral-art" viewBox="0 0 280 230" fill="none" aria-hidden="true" focusable="false">
            <circle cx="140" cy="115" r="92" stroke="#d4f477" strokeOpacity="0.55" strokeDasharray="4 7" />
            <circle cx="140" cy="115" r="77" fill="#242d40" />
            <g stroke="#d4f477" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <rect x="85" y="104" width="110" height="78" rx="6" fill="#303b50" />
              <rect x="76" y="85" width="128" height="28" rx="5" fill="#d4f477" />
              <path d="M128 86 V182 M152 86 V182" />
              <path d="M140 85 C104 86 91 62 108 55 C122 49 135 70 140 85 C176 86 189 62 172 55 C158 49 145 70 140 85 Z" fill="#303b50" />
              <path d="M128 87 V111 M152 87 V111" stroke="#11162b" />
            </g>
            <g stroke="#ff795b" strokeWidth="3" strokeLinecap="round">
              <path d="M38 54 H56 M47 45 V63 M224 170 H242 M233 161 V179" />
              <path d="M220 43 L225 48 M225 43 L220 48" />
            </g>
          </svg>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Housing across study destinations"
          title="Choose where you will study. Explore where you could live."
          description="Use destination context to understand the cities, universities and accommodation options that shape your student experience."
          href="/countries"
        />

        <div className="country-grid">
          {countries
            .slice(0, 8)
            .map((country, index) => (
              <CountryCard
                country={country}
                index={index}
                key={country.slug}
              />
            ))}
        </div>
      </section>

      <section className="decision-section">
        <div className="shell decision-grid">
          <div className="decision-copy">
            <span className="eyebrow eyebrow-light">
              Your housing shortlist
            </span>

            <h2>
              More than a saved property.
              <br />
              A place you can compare.
            </h2>

            <p>
              Keep accommodation options together, compare
              the practical differences and connect your
              housing decision to your wider study plan.
            </p>

            <Link
              className="button button-lime"
              href="/workspace/housing"
            >
              Open your housing plan
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="decision-board">
            <div className="board-top">
              <span>MY HOUSING PLAN / 2027</span>
              <span>03 OPTIONS</span>
            </div>

            <div className="board-row board-header">
              <span>Stay</span>
              <span>Cost</span>
              <span>Area</span>
              <span>Status</span>
            </div>

            <div className="board-row">
              <strong>City student residence</strong>
              <span>Compare</span>
              <span>Central</span>
              <em>Target</em>
            </div>

            <div className="board-row">
              <strong>Campus studios</strong>
              <span>Compare</span>
              <span>Near campus</span>
              <em>Explore</em>
            </div>

            <div className="board-row">
              <strong>Shared student apartment</strong>
              <span>Compare</span>
              <span>City</span>
              <em>Saved</em>
            </div>

            <div className="board-note">
              Example interface content for housing planning.
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="University context"
          title="Know the university. Understand the neighbourhood around it."
          description="University discovery now supports the housing decision: understand where you may study, then use that context to think about where you want to live."
          href="/universities"
        />

        <div className="university-grid">
          {featuredUniversities.map((university) => (
            <UniversityCard
              university={university}
              key={university.id}
            />
          ))}
        </div>
      </section>

      <section className="programmes-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Programme context"
            title="Your course helps define where home should be."
            description="Explore programme and campus context alongside accommodation so your academic choice and housing choice stay connected."
            href="/programmes"
          />

          <div className="programme-list">
            {featuredProgrammes.map((programme) => (
              <ProgrammeCard
                programme={programme}
                key={programme.id}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="ecosystem-section">
        <div className="shell ecosystem-grid">
          <div className="ecosystem-copy">
            <span className="eyebrow eyebrow-light">
              Housing-first. Student-centred.
            </span>

            <h2>
              A student accommodation platform with the
              study journey built around it.
            </h2>

            <p>
              Wellyura helps students find a place to live
              while keeping the universities, programmes,
              destinations and planning tools that give that
              housing decision useful context.
            </p>

            <Link
              className="button button-lime"
              href="/contact"
            >
              Connect with Wellyura
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="ecosystem-cards">
            <article>
              <UsersRound size={22} />
              <span>For students</span>
              <strong>Find a place that fits.</strong>
              <p>
                Explore accommodation with useful study and
                location context around every decision.
              </p>
            </article>

            <article>
              <Building2 size={22} />
              <span>For housing partners</span>
              <strong>Reach students with context.</strong>
              <p>
                Present accommodation in a student-focused
                experience built around real study journeys.
              </p>
            </article>

            <article>
              <Landmark size={22} />
              <span>For institutions</span>
              <strong>Support the whole student move.</strong>
              <p>
                Help students connect university discovery
                with the practical reality of where they live.
              </p>
            </article>

            <article>
              <ShieldCheck size={22} />
              <span>For everyone</span>
              <strong>Clearer decisions by design.</strong>
              <p>
                Keep housing and study information connected
                instead of scattered across unrelated tabs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="A clearer move"
          title="From finding a place to feeling ready to arrive."
        />

        <div className="journey-grid">
          {journey.map(
            ({
              icon: Icon,
              number,
              title,
              copy,
            }) => (
              <article key={number}>
                <div>
                  <span>{number}</span>
                  <Icon size={24} />
                </div>

                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ),
          )}
        </div>
      </section>
    </>
  );
}

export const metadata: import("next").Metadata = {
  alternates: {
    canonical: "/",
  },
};
