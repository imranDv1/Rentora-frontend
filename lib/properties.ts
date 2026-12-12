export type PropertyType = "Apartment" | "Villa" | "House";

export type Amenity =
  | "Wi-Fi"
  | "Parking"
  | "Kitchen"
  | "Air conditioning"
  | "Security"
  | "Pool"
  | "Gym"
  | "Garden"
  | "Laundry"
  | "Balcony"
  | "Fireplace"
  | "Pet friendly";

export interface Landlord {
  userId?: string;
  name: string;
  avatar: string;
  since: string;
  responseTime: string;
  verified: boolean;
  phone: string;
  email: string;
}

export interface PropertyAvailability {
  status: "Available now" | "Available soon";
  availableFrom: string;
  minLease: string;
}

export type PropertyStatus = "pending" | "published";

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  tagline: string;
  tag?: string;
  featured?: boolean;
  location: {
    neighborhood: string;
    city: string;
    state: string;
    address: string;
    lat: number;
    lng: number;
  };
  price: number;
  beds: number;
  baths: number;
  area: number;
  rating: number;
  reviews: number;
  yearBuilt: number;
  images: string[];
  description: string[];
  amenities: Amenity[];
  landlord: Landlord;
  availability: PropertyAvailability;
  status: PropertyStatus;
}

export const properties: Property[] = [
  {
    id: "alder-house",
    title: "The Alder House",
    type: "House",
    tagline: "Warm modernism under the live oaks",
    tag: "Guest favourite",
    featured: true,
    location: {
      neighborhood: "Zilker",
      city: "Austin",
      state: "Texas",
      address: "1408 Alder Creek Lane, Austin, TX 78704",
      lat: 30.2592,
      lng: -97.7715,
    },
    price: 4850,
    beds: 4,
    baths: 3,
    area: 268,
    rating: 4.9,
    reviews: 128,
    yearBuilt: 2022,
    images: [
      "/properties/alder-main.jpg",
      "/properties/alder-1.jpg",
      "/properties/alder-2.jpg",
      "/properties/alder-3.jpg",
    ],
    description: [
      "Set back from the street beneath a canopy of heritage oaks, The Alder House pairs clean-lined architecture with the warmth of natural oak, limewash plaster, and abundant morning light. The open-plan living room opens wide to a private garden and a shaded dining terrace made for slow weekends.",
      "A chef's kitchen anchors the ground floor, while the upstairs primary suite looks over the treetops with a spa bathroom and a quiet reading nook. Zilker Park, Barton Springs, and the cafés of South Lamar are all a short bike ride away.",
    ],
    amenities: [
      "Wi-Fi",
      "Parking",
      "Kitchen",
      "Air conditioning",
      "Security",
      "Garden",
      "Laundry",
      "Pet friendly",
    ],
    landlord: {
      name: "Daniel Whitmore",
      avatar: "/avatars/landlord-1.jpg",
      since: "2018",
      responseTime: "Within an hour",
      verified: true,
      phone: "+1 (512) 555-0148",
      email: "daniel@rentora.homes",
    },
    availability: {
      status: "Available now",
      availableFrom: "January 15, 2027",
      minLease: "12 months",
    },
    status: "published",
  },
  {
    id: "sable-ridge-villa",
    title: "Sable Ridge Villa",
    type: "Villa",
    tagline: "Desert modern with a horizon pool",
    tag: "New listing",
    featured: true,
    location: {
      neighborhood: "Paradise Valley",
      city: "Scottsdale",
      state: "Arizona",
      address: "6210 Sable Ridge Road, Scottsdale, AZ 85253",
      lat: 33.5312,
      lng: -111.9426,
    },
    price: 8200,
    beds: 5,
    baths: 4,
    area: 412,
    rating: 5.0,
    reviews: 84,
    yearBuilt: 2023,
    images: [
      "/properties/sable-main.jpg",
      "/properties/sable-1.jpg",
      "/properties/sable-2.jpg",
      "/properties/sable-3.jpg",
    ],
    description: [
      "Sable Ridge is a study in quiet drama: board-formed concrete, floor-to-ceiling glass, and a palette drawn from the Sonoran Desert. The great room folds open to a west-facing terrace with a heated horizon pool and an outdoor kitchen framed by mountain views.",
      "Five generous suites, a office wing, and a wellness room make this an easy full-time residence or a considered desert retreat. Camelback Mountain trailheads sit ten minutes from the front gate.",
    ],
    amenities: [
      "Wi-Fi",
      "Parking",
      "Kitchen",
      "Air conditioning",
      "Security",
      "Pool",
      "Gym",
      "Balcony",
    ],
    landlord: {
      name: "Elena Marchetti",
      avatar: "/avatars/landlord-2.jpg",
      since: "2015",
      responseTime: "Within 2 hours",
      verified: true,
      phone: "+1 (480) 555-0122",
      email: "elena@rentora.homes",
    },
    availability: {
      status: "Available soon",
      availableFrom: "February 1, 2027",
      minLease: "12 months",
    },
    status: "published",
  },
  {
    id: "lumen-loft",
    title: "Lumen Loft",
    type: "Apartment",
    tagline: "A light-filled loft in Williamsburg",
    tag: "Rare find",
    location: {
      neighborhood: "Williamsburg",
      city: "Brooklyn",
      state: "New York",
      address: "88 North 6th Street, Apt 5B, Brooklyn, NY 11249",
      lat: 40.7204,
      lng: -73.9576,
    },
    price: 3950,
    beds: 2,
    baths: 2,
    area: 124,
    rating: 4.8,
    reviews: 206,
    yearBuilt: 2019,
    images: [
      "/properties/lumen-main.jpg",
      "/properties/lumen-1.jpg",
      "/properties/lumen-2.jpg",
      "/properties/lumen-3.jpg",
    ],
    description: [
      "A corner loft with eleven-foot ceilings and six oversized windows, Lumen is bright from morning until late afternoon. The restored brick, pale oak floors, and a sculptural steel stair give the space a downtown character without giving up comfort.",
      "The building offers a shared roof garden and secure bike storage, with the L train two blocks away and the East River ferry a five-minute walk. Ideal for anyone who wants the energy of the city with a calm place to land.",
    ],
    amenities: [
      "Wi-Fi",
      "Kitchen",
      "Air conditioning",
      "Security",
      "Laundry",
      "Gym",
      "Balcony",
      "Pet friendly",
    ],
    landlord: {
      name: "Marcus Chen",
      avatar: "/avatars/landlord-3.jpg",
      since: "2020",
      responseTime: "Within an hour",
      verified: true,
      phone: "+1 (718) 555-0193",
      email: "marcus@rentora.homes",
    },
    availability: {
      status: "Available now",
      availableFrom: "January 8, 2027",
      minLease: "12 months",
    },
    status: "published",
  },
  {
    id: "casa-verdant",
    title: "Casa Verdant",
    type: "Villa",
    tagline: "A private garden estate by the coast",
    tag: "Exclusive",
    featured: true,
    location: {
      neighborhood: "The Mesa",
      city: "Santa Barbara",
      state: "California",
      address: "2210 Vista Verde Drive, Santa Barbara, CA 93103",
      lat: 34.4155,
      lng: -119.6792,
    },
    price: 11500,
    beds: 4,
    baths: 4,
    area: 380,
    rating: 4.9,
    reviews: 67,
    yearBuilt: 2016,
    images: [
      "/properties/casa-main.jpg",
      "/properties/casa-1.jpg",
      "/properties/casa-2.jpg",
      "/properties/casa-3.jpg",
    ],
    description: [
      "Casa Verdant sits on a quiet ridge above the American Riviera, wrapped in mature olive trees, lavender, and citrus. The single-level residence opens to a courtyard pool, a loggia for long lunches, and a lawn that seems to run straight into the sky.",
      "Interiors are restrained and tactile — hand-troweled plaster, reclaimed terracotta, and bespoke cabinetry. The Mesa's beaches, the Rose Garden, and downtown Santa Barbara are all within a ten-minute drive.",
    ],
    amenities: [
      "Wi-Fi",
      "Parking",
      "Kitchen",
      "Air conditioning",
      "Security",
      "Pool",
      "Garden",
      "Fireplace",
    ],
    landlord: {
      name: "Sofía Álvarez",
      avatar: "/avatars/landlord-4.jpg",
      since: "2014",
      responseTime: "Within 3 hours",
      verified: true,
      phone: "+1 (805) 555-0170",
      email: "sofia@rentora.homes",
    },
    availability: {
      status: "Available now",
      availableFrom: "January 22, 2027",
      minLease: "12 months",
    },
    status: "published",
  },
  {
    id: "willow-court",
    title: "Willow Court",
    type: "House",
    tagline: "A storybook home in Laurelhurst",
    tag: "Family friendly",
    location: {
      neighborhood: "Laurelhurst",
      city: "Portland",
      state: "Oregon",
      address: "3342 NE Willow Court, Portland, OR 97212",
      lat: 45.5422,
      lng: -122.6364,
    },
    price: 3400,
    beds: 3,
    baths: 2,
    area: 186,
    rating: 4.7,
    reviews: 153,
    yearBuilt: 1927,
    images: [
      "/properties/willow-main.jpg",
      "/properties/willow-1.jpg",
      "/properties/willow-2.jpg",
      "/properties/willow-3.jpg",
    ],
    description: [
      "Built in 1927 and thoughtfully updated for modern life, Willow Court is full of the details that make old houses worth loving: original fir floors, a tiled hearth, glass doorknobs, and a deep front porch with a swing.",
      "The level backyard is fully fenced, with raised beds, a mature apple tree, and space to play. Laurelhurst Park is at the end of the street, and top-rated schools, bakeries, and the Hollywood farmers market are close by.",
    ],
    amenities: [
      "Wi-Fi",
      "Parking",
      "Kitchen",
      "Air conditioning",
      "Garden",
      "Laundry",
      "Fireplace",
      "Pet friendly",
    ],
    landlord: {
      name: "Priya Raman",
      avatar: "/avatars/landlord-5.jpg",
      since: "2019",
      responseTime: "Within 4 hours",
      verified: true,
      phone: "+1 (503) 555-0119",
      email: "priya@rentora.homes",
    },
    availability: {
      status: "Available soon",
      availableFrom: "February 12, 2027",
      minLease: "12 months",
    },
    status: "published",
  },
  {
    id: "marea-apartment",
    title: "Marea Apartment",
    type: "Apartment",
    tagline: "Bay views and barefoot city living",
    tag: "Waterfront",
    location: {
      neighborhood: "Edgewater",
      city: "Miami",
      state: "Florida",
      address: "520 NE 29th Street, Apt 1804, Miami, FL 33137",
      lat: 25.8056,
      lng: -80.1884,
    },
    price: 2850,
    beds: 1,
    baths: 1,
    area: 82,
    rating: 4.8,
    reviews: 241,
    yearBuilt: 2021,
    images: [
      "/properties/marea-main.jpg",
      "/properties/marea-1.jpg",
      "/properties/marea-2.jpg",
      "/properties/marea-3.jpg",
    ],
    description: [
      "Perched on the eighteenth floor, Marea is a calm one-bedroom with water on three sides. Floor-to-ceiling glass frames Biscayne Bay, while the interior stays cool and quiet with a soft sand-and-sea palette.",
      "Residents share a resort-style pool deck, a fitness studio, and a residents' lounge. The Baywalk, Wynwood, and the Design District are all within easy reach — this is a home for people who like to be outside.",
    ],
    amenities: [
      "Wi-Fi",
      "Parking",
      "Kitchen",
      "Air conditioning",
      "Security",
      "Pool",
      "Gym",
      "Balcony",
    ],
    landlord: {
      name: "James Okafor",
      avatar: "/avatars/landlord-6.jpg",
      since: "2017",
      responseTime: "Within 2 hours",
      verified: true,
      phone: "+1 (305) 555-0186",
      email: "james@rentora.homes",
    },
    availability: {
      status: "Available now",
      availableFrom: "January 5, 2027",
      minLease: "12 months",
    },
    status: "published",
  },
];

export function getProperty(id: string) {
  return properties.find((property) => property.id === id);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export const amenityOrder: Amenity[] = [
  "Wi-Fi",
  "Parking",
  "Kitchen",
  "Air conditioning",
  "Security",
  "Pool",
  "Gym",
  "Garden",
  "Laundry",
  "Balcony",
  "Fireplace",
  "Pet friendly",
];
