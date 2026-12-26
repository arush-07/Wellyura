import Image from "next/image";
import Link from "next/link";
import { disraeliRooms } from "@/lib/accommodation-groups";
import { formatAccommodationPrice } from "@/lib/accommodation-pricing";

export function DisraeliProperty() {
  return (
    <section className="section shell">
      <span className="eyebrow">London, United Kingdom</span>
      <h1>Disraeli Homestay</h1>
      <p>Explore {disraeliRooms.length} individual room options within this homestay.</p>

      <h2>Explore rooms</h2>

      <div className="accommodation-grid">
        {disraeliRooms.map((room) => (
          <Link
            key={room.slug}
            href={`/accommodation/${room.slug}`}
            className="accommodation-card-link"
          >
            <article className="university-card accommodation-card">
              <Image
                src={room.images[0]}
                alt={room.name}
                width={900}
                height={600}
                className="university-card-image"
              />
              <div className="university-card-content">
                <h3>{room.name}</h3>
                <p className="accommodation-price">
                  {formatAccommodationPrice(room.priceCad, room.country)} / {room.billingPeriod}
                </p>
                <p>{room.description}</p>
                <span className="button button-outline">View room details</span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
