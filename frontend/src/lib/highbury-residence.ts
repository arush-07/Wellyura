import type { Accommodation, AccommodationDetail } from "@/lib/accommodations";

export const highburyAddress = "309 Holloway Road, London, N7 9DS, United Kingdom";
export const highburySource = "https://www.gobritanya.com/student-residences/london/highbury-residence";
export const highburyMap = "https://www.google.com/maps/search/?api=1&query=309+Holloway+Road+London+N7+9DS";
export const highburyAbout = "Highbury I Residence in Holloway, North London, offers six furnished en-suite room types and three studios, with a gym, cinema, games area and study spaces. Bills and Wi-Fi are advertised as included. Published 2027–28 full-year rates start at £375/week; 2026–27 flexible offers were listed from £341/week (minimum 18 weeks). Availability and promotional eligibility require confirmation.";
export const highburyCommute = "Holloway Road Underground Station is approximately a three-minute walk away, and London Metropolitan University is approximately four minutes away on foot, according to the provider";
export const highburyRateNote = "Main listing prices are advertised 2027–2028 full-year weekly rates (51 weeks). Separate 2026–2027 flexible offers apply to a minimum 18-week stay; the listed offer period is 29 August 2026 to 21 August 2027. Promotional eligibility, remaining tenancy dates, availability, deposit, bills coverage, gender policy and final charges must be confirmed. Laundry and cleaning may cost extra. The upper-level studio has a separate published 2026–2027 all-year rate and a 2027–2028 price on request.";
export const highburyAmenities = ["Dual-band Wi-Fi", "Bills included advertised", "Secure entry & CCTV", "On-site laundry", "Gym", "Cinema", "Games area", "Study area", "Social lounge", "Reception", "Mailboxes", "On-site team"];
export const highburyPhotos = [
  {
    "src": "/images/accommodation/highbury-residence/common/08.webp",
    "alt": "Highbury I Residence - Street exterior"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/01.jpg",
    "alt": "Highbury I Residence - Reception lounge"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/02.webp",
    "alt": "Highbury I Residence - Games area"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/03.webp",
    "alt": "Highbury I Residence - Gym treadmill"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/04.webp",
    "alt": "Highbury I Residence - Gym equipment"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/05.webp",
    "alt": "Highbury I Residence - Cinema"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/06.jpg",
    "alt": "Highbury I Residence - Social and study space"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/07.jpg",
    "alt": "Highbury I Residence - Outdoor seating"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/09.webp",
    "alt": "Highbury I Residence - Gym"
  },
  {
    "src": "/images/accommodation/highbury-residence/common/10.jpg",
    "alt": "Highbury I Residence - Courtyard exterior"
  }
];
export const highburyRoomDetails = [
  {
    "slug": "highbury-residence-room-1",
    "name": "Bronze En-Suite Extra Large, Courtyard View, Mid Level",
    "floors": "2–4",
    "size": "14.9",
    "studio": false,
    "flex": 341,
    "previous": 378,
    "allYear2026": null,
    "rates": [
      405,
      430,
      440,
      450
    ],
    "images": [
      "/images/accommodation/highbury-residence/en-suite/01.webp",
      "/images/accommodation/highbury-residence/en-suite/02.webp",
      "/images/accommodation/highbury-residence/en-suite/03.webp",
      "/images/accommodation/highbury-residence/en-suite/04.webp",
      "/images/accommodation/highbury-residence/en-suite/05.webp",
      "/images/accommodation/highbury-residence/en-suite/06.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-2",
    "name": "Silver En-Suite, Standard View, Lower Level",
    "floors": "Ground–1",
    "size": "12–13",
    "studio": false,
    "flex": 347,
    "previous": 385,
    "allYear2026": null,
    "rates": [
      375,
      400,
      410,
      420
    ],
    "images": [
      "/images/accommodation/highbury-residence/en-suite/07.webp",
      "/images/accommodation/highbury-residence/en-suite/02.webp",
      "/images/accommodation/highbury-residence/en-suite/08.webp",
      "/images/accommodation/highbury-residence/en-suite/09.webp",
      "/images/accommodation/highbury-residence/en-suite/10.webp",
      "/images/accommodation/highbury-residence/en-suite/11.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-3",
    "name": "Silver En-Suite, Courtyard View, Mid Level",
    "floors": "2–4",
    "size": "12–13",
    "studio": false,
    "flex": 352,
    "previous": 390,
    "allYear2026": null,
    "rates": [
      385,
      410,
      420,
      430
    ],
    "images": [
      "/images/accommodation/highbury-residence/en-suite/07.webp",
      "/images/accommodation/highbury-residence/en-suite/02.webp",
      "/images/accommodation/highbury-residence/en-suite/08.webp",
      "/images/accommodation/highbury-residence/en-suite/09.webp",
      "/images/accommodation/highbury-residence/en-suite/10.webp",
      "/images/accommodation/highbury-residence/en-suite/11.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-4",
    "name": "Gold En-Suite, Standard View, Lower Level",
    "floors": "Ground–1",
    "size": "12–13",
    "studio": false,
    "flex": 356,
    "previous": 395,
    "allYear2026": null,
    "rates": [
      395,
      420,
      430,
      440
    ],
    "images": [
      "/images/accommodation/highbury-residence/en-suite/07.webp",
      "/images/accommodation/highbury-residence/en-suite/02.webp",
      "/images/accommodation/highbury-residence/en-suite/08.webp",
      "/images/accommodation/highbury-residence/en-suite/09.webp",
      "/images/accommodation/highbury-residence/en-suite/10.webp",
      "/images/accommodation/highbury-residence/en-suite/11.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-5",
    "name": "Gold En-Suite, Standard View, Mid Level",
    "floors": "2–4",
    "size": "12–13",
    "studio": false,
    "flex": 365,
    "previous": 405,
    "allYear2026": null,
    "rates": [
      405,
      430,
      440,
      450
    ],
    "images": [
      "/images/accommodation/highbury-residence/en-suite/07.webp",
      "/images/accommodation/highbury-residence/en-suite/02.webp",
      "/images/accommodation/highbury-residence/en-suite/08.webp",
      "/images/accommodation/highbury-residence/en-suite/09.webp",
      "/images/accommodation/highbury-residence/en-suite/10.webp",
      "/images/accommodation/highbury-residence/en-suite/11.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-6",
    "name": "Gold En-Suite, Standard View, Upper Level",
    "floors": "5–6",
    "size": "12–13",
    "studio": false,
    "flex": 374,
    "previous": 415,
    "allYear2026": null,
    "rates": [
      415,
      440,
      450,
      460
    ],
    "images": [
      "/images/accommodation/highbury-residence/en-suite/07.webp",
      "/images/accommodation/highbury-residence/en-suite/02.webp",
      "/images/accommodation/highbury-residence/en-suite/08.webp",
      "/images/accommodation/highbury-residence/en-suite/09.webp",
      "/images/accommodation/highbury-residence/en-suite/10.webp",
      "/images/accommodation/highbury-residence/en-suite/11.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-7",
    "name": "Bronze Studio, Courtyard View, Lower Level",
    "floors": "0–1",
    "size": "12.7–15",
    "studio": true,
    "flex": 449,
    "previous": 498,
    "allYear2026": null,
    "rates": [
      455,
      480,
      490,
      500
    ],
    "images": [
      "/images/accommodation/highbury-residence/studio/01.webp",
      "/images/accommodation/highbury-residence/studio/02.webp",
      "/images/accommodation/highbury-residence/studio/03.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-8",
    "name": "Bronze Studio, Courtyard View, Mid Level",
    "floors": "2–4",
    "size": "12.7–15",
    "studio": true,
    "flex": 455,
    "previous": 505,
    "allYear2026": null,
    "rates": [
      465,
      490,
      500,
      510
    ],
    "images": [
      "/images/accommodation/highbury-residence/studio/01.webp",
      "/images/accommodation/highbury-residence/studio/02.webp",
      "/images/accommodation/highbury-residence/studio/03.webp"
    ]
  },
  {
    "slug": "highbury-residence-room-9",
    "name": "Bronze Studio, Courtyard View, Upper Level",
    "floors": "5–6",
    "size": "12.7–15",
    "studio": true,
    "flex": null,
    "previous": null,
    "allYear2026": 507,
    "rates": null,
    "images": [
      "/images/accommodation/highbury-residence/studio/01.webp",
      "/images/accommodation/highbury-residence/studio/02.webp",
      "/images/accommodation/highbury-residence/studio/03.webp"
    ]
  }
];
export const highburyTenancies = [
  { name: "Full Year", duration: "51 weeks" },
  { name: "Academic", duration: "Minimum 30 weeks" },
  { name: "Semester", duration: "Minimum 13 weeks" },
  { name: "Short Stay", duration: "Minimum 2 weeks" },
];
export function getHighburyRoomDetails(slug: string) {
  return highburyRoomDetails.find((room) => room.slug === slug);
}
export const highburyRooms: AccommodationDetail[] = highburyRoomDetails.map((room) => ({
  slug: room.slug,
  name: `Highbury I Residence - ${room.name}`,
  city: "London",
  country: "United Kingdom",
  type: "Student residence",
  genderPolicy: "Not specified",
  priceCad: room.rates?.[0] ?? null,
  billingPeriod: "week",
  rating: 0, // Existing unrated sentinel, not a published rating.
  description: `${room.name}, ${room.size} m², floors ${room.floors}, compact double bed, private bathroom and ${room.studio ? "private kitchenette" : "shared kitchen"}. ${room.rates ? `Advertised 2027–2028 full-year rate £${room.rates[0]}/week for 51 weeks.` : "2027–2028 price on request."} ${room.flex !== null ? `2026–2027 flexible offer £${room.flex}/week (minimum 18 weeks), subject to eligibility and availability.` : "Published 2026–2027 all-year rate £507/week; flexible offer not confirmed."}`,
  amenities: [...highburyAmenities, `${room.size} m²`, "Compact double bed", "Furnished", "Private bathroom", "Storage", ...(room.studio ? ["Private kitchenette", "Fridge", "Microwave", "Induction hob", "Sink"] : ["Shared kitchen"])],
  images: room.images,
  commute: highburyCommute,
}));
export const highburyPricedRooms = highburyRooms.filter((room): room is Accommodation => room.priceCad !== null);
export const highburyUnpricedRooms = highburyRooms.filter((room) => room.priceCad === null);
export function getHighburyAccommodation(slug: string) {
  return highburyRooms.find((room) => room.slug === slug);
}
export const highburyUniversities = [
  [
    "London Metropolitan University, Holloway Campus",
    "0.3 km"
  ],
  [
    "Central Saint Martins",
    "2.0 km"
  ],
  [
    "Royal Veterinary College",
    "2.3 km"
  ],
  [
    "City St George’s, University of London",
    "2.9 km"
  ],
  [
    "University College London, Bloomsbury",
    "3.6 km"
  ],
  [
    "SOAS University of London",
    "3.6 km"
  ],
  [
    "Birkbeck, University of London",
    "3.7 km"
  ],
  [
    "University of the Arts London",
    "4.0 km"
  ],
  [
    "London School of Economics",
    "4.4 km"
  ],
  [
    "University of Westminster, Marylebone",
    "4.5 km"
  ],
  [
    "King’s College London, Strand",
    "4.7 km"
  ],
  [
    "Queen Mary University of London, Mile End",
    "6.0 km"
  ],
  [
    "Imperial College London",
    "10.9 km"
  ]
];
