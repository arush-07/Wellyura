import type { Accommodation } from "@/lib/accommodations";

export const stationCourtAddress = "158 High Road, Page Green Terrace, London, N15 4NU, United Kingdom";
export const stationCourtSource = "https://www.gobritanya.com/student-residences/london/station-court";
export const stationCourtMap = "https://www.google.com/maps/search/?api=1&query=158+High+Road+Page+Green+Terrace+London+N15+4NU";
export const stationCourtAbout = "Station Court Residence in Tottenham, North London, offers 225 furnished en-suite student rooms with shared kitchens, communal spaces, Wi-Fi and inclusive bills. Three room types are advertised for 2027–28. Laundry and cleaning may cost extra.";
export const stationCourtCommute = "Seven Sisters Station is approximately a five-minute walk away, with central London under 15 minutes by Underground, according to the provider. Common room refurbishment dates require confirmation";
export const stationCourtRateNote = "Advertised 2027-2028 weekly rates. The lowest rate applies to a 51-week Full Year stay. Availability, move-in dates, student eligibility, gender policy, deposit, utility coverage, additional charges and final booking terms must be confirmed. Laundry and cleaning may cost extra.";
export const stationCourtAmenities = [
  "Dual-band Wi-Fi", "All-inclusive bills advertised", "Secure entry & CCTV",
  "On-site laundry (extra charges may apply)", "Bike storage", "Study room",
  "Shared lounge", "Common room TV (access to confirm)", "Table football (access to confirm)"
];
export const stationCourtPhotos = [
  {
    "src": "/images/accommodation/station-court-residence/common/exterior.jpg",
    "alt": "Station Court Residence - Residence exterior"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/reception.webp",
    "alt": "Station Court Residence - Reception"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/study-space.webp",
    "alt": "Station Court Residence - Shared study space"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/communal-dining.webp",
    "alt": "Station Court Residence - Communal dining area"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/lounge.webp",
    "alt": "Station Court Residence - Communal lounge"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/common-room.webp",
    "alt": "Station Court Residence - Common room"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/outdoor-seating.jpg",
    "alt": "Station Court Residence - Outdoor seating"
  },
  {
    "src": "/images/accommodation/station-court-residence/common/social-space.webp",
    "alt": "Station Court Residence - Social space"
  }
];
export const stationCourtRoomImages = [
  "/images/accommodation/station-court-residence/en-suite/bedroom.jpg",
  "/images/accommodation/station-court-residence/en-suite/bathroom.webp",
  "/images/accommodation/station-court-residence/en-suite/shared-kitchen.webp"
];
export const stationCourtTenancies = [
  { name: "Full Year", duration: "51 weeks" },
  { name: "Academic", duration: "Minimum 30 weeks" },
  { name: "Semester", duration: "Minimum 13 weeks" },
  { name: "Short Stay", duration: "Minimum 2 weeks" },
];
export const stationCourtRoomDetails = [
  { slug: "station-court-residence-room-1", name: "En-Suite Lower Level", rates: [255, 280, 285, 290] },
  { slug: "station-court-residence-room-2", name: "En-Suite Mid Level", rates: [260, 285, 290, 295] },
  { slug: "station-court-residence-room-3", name: "En-Suite Upper Level", rates: [265, 290, 295, 299] },
];
export function getStationCourtRoomDetails(slug: string) {
  return stationCourtRoomDetails.find((room) => room.slug === slug);
}
export const stationCourtRooms: Accommodation[] = stationCourtRoomDetails.map((room) => ({
  slug: room.slug,
  name: `Station Court Residence - ${room.name}`,
  city: "London",
  country: "United Kingdom",
  type: "Student residence",
  genderPolicy: "Not specified",
  priceCad: room.rates[0],
  billingPeriod: "week",
  rating: 0, // Existing internal unrated sentinel; not a published rating.
  description: `${room.name}, 11 m² furnished private en-suite room with small double bed, desk, chair and storage, private bathroom and shared kitchen. Advertised 2027-2028 rate from £${room.rates[0]} per week for 51 weeks; eligibility and availability to confirm.`,
  amenities: [...stationCourtAmenities, "Fully furnished", "11 m²", "Small double bed", "Private bathroom", "Shared kitchen", "Study desk and chair", "Storage"],
  images: stationCourtRoomImages,
  commute: stationCourtCommute,
}));
export const stationCourtUniversities = [
  [
    "London Metropolitan University, Holloway Campus",
    "4.2 km"
  ],
  [
    "Teesside University London",
    "5 km"
  ],
  [
    "Loughborough University London",
    "5 km"
  ],
  [
    "Staffordshire University London",
    "5 km"
  ],
  [
    "London Metropolitan University, Shoreditch Campus",
    "5.8 km"
  ],
  [
    "London College of Fashion, Stratford Campus",
    "5.9 km"
  ],
  [
    "City St George’s, University of London",
    "6.3 km"
  ],
  [
    "Queen Mary University of London, Mile End",
    "6.6 km"
  ],
  [
    "University of the Arts London",
    "7.7 km"
  ],
  [
    "University College London, Bloomsbury",
    "7.7 km"
  ],
  [
    "London School of Economics",
    "8.1 km"
  ],
  [
    "University of Westminster, Cavendish Campus",
    "8.2 km"
  ],
  [
    "King’s College London, Strand Campus",
    "8.3 km"
  ],
  [
    "Imperial College London",
    "11.6 km"
  ]
];
