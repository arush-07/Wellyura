import type { Accommodation } from "@/lib/accommodations";

export const ealingAddress = "3 Victoria Road, North Acton, London, W3 6UN, United Kingdom";
export const ealingAbout = "Ealing Residence offers modern student accommodation in North Acton, West London, with furnished en-suite rooms and studios. Facilities include a gym, study spaces, cinema, games area and communal lounges. Wi-Fi and bills are included, with some extra charges for laundry and cleaning. Just a one-minute walk from North Acton Underground Station, it offers excellent London connectivity, nearby shops, cafes, parks and a welcoming student community.";
export const ealingCommute = "3 Victoria Road, North Acton, London, W3 6UN. Approximately one minute on foot to North Acton Underground Station, according to the residence listing. Connections to University of West London, Imperial College London and UCL; journey times vary by campus.";
export const ealingAmenities = [
  "Central location",
  "Games area",
  "Dual-band Wi-Fi",
  "Secure entry & CCTV",
  "Reception",
  "On-site team",
  "On-site laundry",
  "All-inclusive bills",
  "Cinema",
  "Social spaces",
  "Study area",
  "On-site gym"
];
export const ealingCommonImages = [
  "/images/accommodation/ealing-residence/common/01.webp",
  "/images/accommodation/ealing-residence/common/07.webp",
  "/images/accommodation/ealing-residence/common/02.webp",
  "/images/accommodation/ealing-residence/common/03.webp",
  "/images/accommodation/ealing-residence/common/04.webp",
  "/images/accommodation/ealing-residence/common/05.webp",
  "/images/accommodation/ealing-residence/common/06.webp",
  "/images/accommodation/ealing-residence/common/08.webp",
  "/images/accommodation/ealing-residence/common/09.webp",
  "/images/accommodation/ealing-residence/common/10.webp",
  "/images/accommodation/ealing-residence/common/11.webp"
];

export const ealingTenancies = [
  { name: "Flexible stay", duration: "Minimum 18 weeks" },
  { name: "Full year", duration: "51 weeks" },
  { name: "Academic stay", duration: "Minimum 30 weeks" },
  { name: "Semester", duration: "Minimum 13 weeks" },
  { name: "Short stay", duration: "Minimum 2 weeks" },
];

export const ealingRateNote = "Advertised 2026-2027 rates (5 September 2026 to 28 August 2027). Current availability, move-in dates, deposits, additional charges and final rates must be confirmed before booking.";

export const ealingRoomDetails = [
  {
    "slug": "ealing-residence-room-1",
    "name": "Ealing Residence - Bronze En-Suite, Standard View, Lower Level",
    "size": 11,
    "floors": "2-3",
    "bed": "Small double bed",
    "kitchen": "Shared kitchen",
    "rates": [
      333,
      335,
      360,
      370,
      380
    ],
    "images": [
      "/images/accommodation/ealing-residence/en-suite/01.webp",
      "/images/accommodation/ealing-residence/en-suite/02.webp",
      "/images/accommodation/ealing-residence/en-suite/03.webp",
      "/images/accommodation/ealing-residence/en-suite/04.webp",
      "/images/accommodation/ealing-residence/en-suite/05.webp",
      "/images/accommodation/ealing-residence/en-suite/06.webp"
    ]
  },
  {
    "slug": "ealing-residence-room-2",
    "name": "Ealing Residence - Bronze En-Suite, Multi-Window, Lower Level",
    "size": 11,
    "floors": "2-3",
    "bed": "Small double bed",
    "kitchen": "Shared kitchen",
    "rates": [
      343,
      340,
      365,
      375,
      385
    ],
    "images": [
      "/images/accommodation/ealing-residence/en-suite/01.webp",
      "/images/accommodation/ealing-residence/en-suite/02.webp",
      "/images/accommodation/ealing-residence/en-suite/03.webp",
      "/images/accommodation/ealing-residence/en-suite/04.webp",
      "/images/accommodation/ealing-residence/en-suite/05.webp",
      "/images/accommodation/ealing-residence/en-suite/06.webp"
    ]
  },
  {
    "slug": "ealing-residence-room-3",
    "name": "Ealing Residence - Bronze Studio, Standard View, Lower Level",
    "size": 14,
    "floors": "2-3",
    "bed": "Wide single bed",
    "kitchen": "Private kitchen",
    "rates": [
      395,
      395,
      420,
      430,
      440
    ],
    "images": [
      "/images/accommodation/ealing-residence/studio/01.webp",
      "/images/accommodation/ealing-residence/studio/02.webp",
      "/images/accommodation/ealing-residence/studio/03.webp",
      "/images/accommodation/ealing-residence/studio/04.jpg"
    ]
  },
  {
    "slug": "ealing-residence-room-4",
    "name": "Ealing Residence - Bronze Studio, Multi-Window, Lower Level",
    "size": 14,
    "floors": "2-3",
    "bed": "Wide single bed",
    "kitchen": "Private kitchen",
    "rates": [
      398,
      398,
      423,
      433,
      443
    ],
    "images": [
      "/images/accommodation/ealing-residence/studio/01.webp",
      "/images/accommodation/ealing-residence/studio/02.webp",
      "/images/accommodation/ealing-residence/studio/03.webp",
      "/images/accommodation/ealing-residence/studio/04.jpg"
    ]
  },
  {
    "slug": "ealing-residence-room-5",
    "name": "Ealing Residence - Bronze Studio, Standard View, Mid Level",
    "size": 14,
    "floors": "4-10",
    "bed": "Wide single bed",
    "kitchen": "Private kitchen",
    "rates": [
      402,
      402,
      427,
      437,
      447
    ],
    "images": [
      "/images/accommodation/ealing-residence/studio/01.webp",
      "/images/accommodation/ealing-residence/studio/02.webp",
      "/images/accommodation/ealing-residence/studio/03.webp",
      "/images/accommodation/ealing-residence/studio/04.jpg"
    ]
  }
];

export function getEalingRoomDetails(slug: string) {
  return ealingRoomDetails.find((room) => room.slug === slug);
}

export const ealingRooms: Accommodation[] = ealingRoomDetails.map((room) => ({
  slug: room.slug,
  name: room.name,
  city: "London",
  country: "United Kingdom",
  type: "Student residence",
  genderPolicy: "All students",
  priceCad: Math.min(...room.rates),
  billingPeriod: "week",
  rating: 0, // Internal unrated sentinel; not a published star rating.
  description: `${room.size} m² furnished room, floors ${room.floors}, ${room.bed.toLowerCase()}, private bathroom and ${room.kitchen.toLowerCase()}.`,
  amenities: [...ealingAmenities, "Fully furnished", `${room.size} m²`, room.bed, "Private bathroom", room.kitchen],
  images: room.images,
  commute: ealingCommute,
}));
