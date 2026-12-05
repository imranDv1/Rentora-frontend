export const categories = [
  {
    name: "Apartments",
    description: "City living, considered",
    count: 1248,
    image: "/categories/apartments.jpg",
    type: "Apartment",
  },
  {
    name: "Luxury Villas",
    description: "Space to disappear",
    count: 326,
    image: "/categories/villas.jpg",
    type: "Villa",
  },
  {
    name: "Family Houses",
    description: "Room to grow into",
    count: 892,
    image: "/categories/houses.jpg",
    type: "House",
  },
  {
    name: "Studio Apartments",
    description: "Smart, simple living",
    count: 414,
    image: "/categories/studios.jpg",
    type: "Apartment",
  },
] as const;

export const testimonials = [
  {
    name: "Amara Lewis",
    role: "Product designer",
    location: "Williamsburg, Brooklyn",
    avatar: "/avatars/tenant-1.jpg",
    rating: 5,
    quote:
      "I toured three places in a single weekend and never once felt pushed. Rentora gave me the honest details — the noise, the light, the neighbours — and I signed a lease I actually feel good about.",
    home: "2-bed apartment",
  },
  {
    name: "Daniel Reyes",
    role: "Architect",
    location: "Zilker, Austin",
    avatar: "/avatars/tenant-2.jpg",
    rating: 5,
    quote:
      "The listing photographs were accurate, which sounds like a low bar until you've rented in a big city. Everything about the process felt considered. The owner replied in under an hour.",
    home: "4-bed house",
  },
  {
    name: "Priya Shah",
    role: "Physician",
    location: "La Jolla, San Diego",
    avatar: "/avatars/tenant-3.jpg",
    rating: 5,
    quote:
      "Between shifts, I needed something simple. The verified documents, clear pricing, and secure payment meant I could move in without a single surprise or hidden fee.",
    home: "3-bed townhouse",
  },
  {
    name: "Ethan Cole",
    role: "Software engineer",
    location: "Laurelhurst, Portland",
    avatar: "/avatars/tenant-4.jpg",
    rating: 5,
    quote:
      "I relocated from out of state and couldn't visit first. The team walked me through a live video tour, answered every question, and held the home until my paperwork cleared. Genuinely rare.",
    home: "3-bed house",
  },
  {
    name: "Naomi Brooks",
    role: "Marketing director",
    location: "Edgewater, Miami",
    avatar: "/avatars/tenant-5.jpg",
    rating: 5,
    quote:
      "It feels like staying in a well-run hotel, except it's home. When the air conditioning needed attention, someone was at the door the next morning. That's the difference.",
    home: "1-bed apartment",
  },
];

export const benefits = [
  {
    title: "Verified properties",
    description:
      "Every home is inspected in person and every document checked before it reaches the platform.",
    icon: "shield",
  },
  {
    title: "Secure booking",
    description:
      "Hold a home and pay your deposit through protected payments, with clear terms at every step.",
    icon: "lock",
  },
  {
    title: "Transparent pricing",
    description:
      "One clear monthly figure. No application games, no surprise fees, no moving-in maths.",
    icon: "price",
  },
  {
    title: "24/7 support",
    description:
      "Real people on call before, during, and after your move — whenever something needs solving.",
    icon: "support",
  },
] as const;

export const steps = [
  {
    number: "01",
    title: "Search with intention",
    description:
      "Filter by neighbourhood, budget, and the details that matter to you. Every result is a real, verified home.",
    icon: "search",
  },
  {
    number: "02",
    title: "Explore the details",
    description:
      "See honest photography, floor plans, amenities, and the location. Talk to the owner directly when you're ready.",
    icon: "explore",
  },
  {
    number: "03",
    title: "Book with confidence",
    description:
      "Request your move-in date, sign securely, and pay through protected channels. Then simply arrive.",
    icon: "key",
  },
] as const;

export const footerLinks = {
  explore: [
    { label: "All properties", href: "/#featured" },
    { label: "Apartments", href: "/#categories" },
    { label: "Luxury villas", href: "/#categories" },
    { label: "Family houses", href: "/#categories" },
    { label: "Studio apartments", href: "/#categories" },
  ],
  company: [
    { label: "About us", href: "/#why-rentora" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Our standards", href: "/#why-rentora" },
    { label: "Contact", href: "/#contact" },
    { label: "Careers", href: "/#contact" },
  ],
} as const;
