/** @deprecated leftover news-site types — safe to remove with article modules */
export const CATEGORIES = [
  "Sports",
  "Politics",
  "Entertainment",
  "Science",
  "Jobs",
  "Other",
] as const;
export type Category = (typeof CATEGORIES)[number];
export interface Article {
  slug: string;
  title: string;
  category: Category;
  date: string;
  excerpt: string;
  image: string;
  content: string;
  sourceLink?: string;
  editorsChoice?: boolean;
}
export const ARTICLES_PER_PAGE = 12;
export const AD_INTERVAL = 4;

export const SITE_NAME = "La Grand Seven Seas Holidays";
export const SITE_SHORT = "La Grand Seven Seas";
export const SITE_DOMAIN = "www.lagrandseasholiday.com";
export const SITE_TAGLINE =
  "India's most trusted holiday club — where every vacation feels like a dream.";
export const SITE_EMAIL = "info@lagrandsevenseasholidays.com";
export const SITE_PHONE = "+91 99110 67457";
export const SITE_PHONE_RAW = "+919911067457";
export const SITE_ADDRESS = "Office No. 5, D-29, Sector-3, Noida, Uttar Pradesh";
export const SITE_HOURS = "9:30 AM – 6:30 PM · Sunday closed";
export const SITE_LOGO_ICON = "/images/logo.png?v=3";
export const SITE_LOGO_FULL = "/images/logo.png?v=3";
export const SITE_OG_IMAGE = "/images/og-image.png";

/** Sourced from https://lagrandseasholiday.com/ (counter + testimonials) */
export const SATISFACTION_STATS = [
  {
    value: 100,
    suffix: "+",
    label: "World Partners",
    color: "#d81b60",
    progress: 0.88,
  },
  {
    value: 6,
    suffix: "K+",
    label: "Vacation Options",
    color: "#fb8c00",
    progress: 0.9,
  },
  {
    value: 18,
    suffix: "K+",
    label: "Hotel Associates",
    color: "#1e88e5",
    progress: 0.86,
  },
  {
    value: 500,
    suffix: "+",
    label: "Happy Customers",
    color: "#ffb300",
    progress: 0.92,
  },
] as const;

export const TESTIMONIALS = [
  {
    title: "Tour Picturesque Dubai",
    quote:
      "I had a wonderful experience booking my holiday with La Grand Seven Seas Holidays. The attention to detail, friendly support team, and quality of service made my solo trip truly special. I'll definitely be booking with them again!",
    name: "Neha Mehta",
    city: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    title: "Journey Beautiful Indonesia",
    quote:
      "La Grand Seven Seas Holidays truly exceeded my expectations. The planning, service, and accommodations were flawless. It felt like everything was taken care of, and I could just focus on enjoying my trip with my family. Highly recommended!",
    name: "Rohit Agnihotri",
    city: "New Delhi",
    image:
      "https://images.unsplash.com/photo-1530789256257-482a1fad9a74?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    title: "Travel Gorgeous Paris",
    quote:
      "Their 25-year membership plan is one of the best travel decisions I've ever made. The team is super responsive and always ready to help with customized travel plans. Every vacation so far has been smooth and hassle-free.",
    name: "Rubi Rathor",
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
] as const;

export const FOOTER_ABOUT =
  "At La Grand Seven Seas Holidays, we are a dedicated team of seasoned professionals driven by a deep passion for hospitality and delivering exceptional travel experiences.";

export const NAV_LINKS = [
  { href: "/destinations", label: "Destinations" },
  { href: "/membership", label: "Membership" },
  { href: "/benefits", label: "Benefits" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type Destination = {
  slug: string;
  name: string;
  region: "domestic" | "international";
  blurb: string;
  tagline: string;
  tag: string;
  image: string;
};

export const DESTINATIONS: Destination[] = [
  {
    slug: "udaipur",
    name: "Udaipur",
    region: "domestic",
    blurb: "Palaces on water, golden sunsets, and royal Rajasthani charm.",
    tagline: "Let your dreams come true",
    tag: "#India_Royalty",
    image: "/images/destinations/udaipur.png",
  },
  {
    slug: "mussoorie",
    name: "Mussoorie",
    region: "domestic",
    blurb: "Colonial trails, cloud forests, and Himalayan valley views.",
    tagline: "Adventure is never far away",
    tag: "#India_Hills",
    image: "/images/destinations/mussoorie.png",
  },
  {
    slug: "shimla",
    name: "Shimla",
    region: "domestic",
    blurb: "Pine ridges, heritage walks, and crisp hill-station air.",
    tagline: "Breathe above the clouds",
    tag: "#India_Hills",
    image: "/images/destinations/shimla.png",
  },
  {
    slug: "nainital",
    name: "Nainital",
    region: "domestic",
    blurb: "Lake-side hills, misty mornings, and quiet mountain escapes.",
    tagline: "Where the lakes keep your secrets",
    tag: "#India_Hills",
    image: "/images/destinations/nainital.png",
  },
  {
    slug: "agra",
    name: "Agra",
    region: "domestic",
    blurb: "Stand before the Taj Mahal and feel India's timeless romance.",
    tagline: "Romance carved in marble",
    tag: "#India_Heritage",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/jovyn-chamb-iWMfiInivp4-unsplash-1024x683-1.jpg",
  },
  {
    slug: "amritsar",
    name: "Amritsar",
    region: "domestic",
    blurb: "Sacred Golden Temple evenings and warm Punjabi hospitality.",
    tagline: "Faith, flavour, and golden light",
    tag: "#India_Punjab",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/laurentiu-morariu-rmvKPryg47I-unsplash-1024x678-1.jpg",
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    region: "international",
    blurb: "Tea hills, ancient temples, and Indian Ocean shores.",
    tagline: "A piece of heaven",
    tag: "#Asia_Island",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/anusara-weerasooriya-YASv9gGVffY-unsplash-qq15s6n3d46plbetjtq7lix6grqs9dssz9rbzkwh3g.jpg",
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "international",
    blurb: "Sky gardens, world cuisine, and polished city nights.",
    tagline: "The city that never sleeps soft",
    tag: "#Asia_City",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/coleen-rivas-OZ2rS2zCjNo-unsplash-qq15ndosflly92e1lqyuuqkd5vf8x2q6zhpzoo0wwc.jpg",
  },
  {
    slug: "dubai",
    name: "Dubai",
    region: "international",
    blurb: "Desert drama, skyline wonder, and luxury done right.",
    tagline: "Where sand meets the sky",
    tag: "#Middle_East",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/zq-lee-DcyL0IoCY0A-unsplash-1024x683-1.jpg",
  },
  {
    slug: "pattaya",
    name: "Pattaya",
    region: "international",
    blurb: "Island hops, beach days, and Thai coastal energy.",
    tagline: "Coastal nights, endless light",
    tag: "#Asia_Beach",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/ryutaro-uozumi-lsdURl-_ktc-unsplash-1024x683-1.jpg",
  },
  {
    slug: "nepal",
    name: "Nepal",
    region: "international",
    blurb: "Himalayan peaks, temple squares, and soulful journeys.",
    tagline: "Touch the roof of the world",
    tag: "#Himalayas",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/raimond-klavins-KKm1ua7MSf0-unsplash-qq15d3cdmviz6pbzoavukc0r424mobvy8koolna0zw.jpg",
  },
  {
    slug: "kuala-lumpur",
    name: "Kuala Lumpur",
    region: "international",
    blurb: "Twin towers, street food nights, and tropical city buzz.",
    tagline: "Lights, spice, and skyline",
    tag: "#Asia_City",
    image:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/esmonde-yong-9B08uduMyY-unsplash-qq15a7y4r3lfpli6g26vy241roa95mhh6cx9t7jc0c.jpg",
  },
];

export type MembershipPlan = {
  id: string;
  name: string;
  price: string;
  amc: string;
  popular?: boolean;
  summary: string;
  note: string;
  accent: string;
  accentSoft: string;
  perks: string[];
  access: { label: string; included: boolean }[];
};

export const MEMBERSHIP_ACCESS_LABELS = [
  "When resorts are not packed",
  "Monsoon season",
  "Weekdays / work week",
  "Non-peak season",
  "School / college vacations",
  "National holidays",
  "Festivals",
  "Any time of the year",
  "Special days (New Year's Eve)",
] as const;

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "blue",
    name: "Blue",
    price: "₹7,77,000",
    amc: "₹18,000",
    summary: "Peaceful off-peak escapes when resorts feel spacious and calm.",
    note: "* Ideal for flexible, value-first travellers",
    accent: "#3b82f6",
    accentSoft: "rgba(59,130,246,0.12)",
    perks: [
      "25 years valid",
      "When resorts are not packed",
      "Monsoon season getaways",
      "Weekday travel",
    ],
    access: [
      { label: "When resorts are not packed", included: true },
      { label: "Monsoon season", included: true },
      { label: "Weekdays / work week", included: true },
      { label: "Non-peak season", included: false },
      { label: "School / college vacations", included: false },
      { label: "National holidays", included: false },
      { label: "Festivals", included: false },
      { label: "Any time of the year", included: false },
      { label: "Special days (New Year's Eve)", included: false },
    ],
  },
  {
    id: "white",
    name: "White",
    price: "₹8,95,000",
    amc: "₹18,000",
    summary: "Flexible weekday and non-peak access for easy escapes.",
    note: "* Great for weekday getaways",
    accent: "#94a3b8",
    accentSoft: "rgba(148,163,184,0.14)",
    perks: [
      "25 years valid",
      "Monsoon season getaways",
      "Non-peak season",
      "Weekday travel",
    ],
    access: [
      { label: "When resorts are not packed", included: false },
      { label: "Monsoon season", included: true },
      { label: "Weekdays / work week", included: true },
      { label: "Non-peak season", included: true },
      { label: "School / college vacations", included: false },
      { label: "National holidays", included: false },
      { label: "Festivals", included: false },
      { label: "Any time of the year", included: false },
      { label: "Special days (New Year's Eve)", included: false },
    ],
  },
  {
    id: "red",
    name: "Red",
    price: "₹11,43,000",
    amc: "₹21,500",
    popular: true,
    summary: "Built for families who holiday on school breaks and festivals.",
    note: "* Best value for families",
    accent: "#ff6a1a",
    accentSoft: "rgba(255,106,26,0.16)",
    perks: [
      "25 years valid",
      "School & college vacations",
      "National holidays",
      "Festival travel",
    ],
    access: [
      { label: "When resorts are not packed", included: false },
      { label: "Monsoon season", included: false },
      { label: "Weekdays / work week", included: false },
      { label: "Non-peak season", included: false },
      { label: "School / college vacations", included: true },
      { label: "National holidays", included: true },
      { label: "Festivals", included: true },
      { label: "Any time of the year", included: false },
      { label: "Special days (New Year's Eve)", included: false },
    ],
  },
  {
    id: "purple",
    name: "Purple",
    price: "₹14,95,000",
    amc: "₹24,500",
    summary: "Any-time freedom — peak dates, festivals, even New Year's Eve.",
    note: "* Maximum flexibility, all access",
    accent: "#a78bfa",
    accentSoft: "rgba(167,139,250,0.14)",
    perks: [
      "25 years valid",
      "Any time of the year",
      "Festival travel",
      "Special days including New Year's Eve",
    ],
    access: [
      { label: "When resorts are not packed", included: true },
      { label: "Monsoon season", included: true },
      { label: "Weekdays / work week", included: true },
      { label: "Non-peak season", included: true },
      { label: "School / college vacations", included: true },
      { label: "National holidays", included: true },
      { label: "Festivals", included: true },
      { label: "Any time of the year", included: true },
      { label: "Special days (New Year's Eve)", included: true },
    ],
  },
];

export const GLOBE_MARKERS = [
  { name: "Udaipur", location: [24.5854, 73.7125] as [number, number], size: 0.06 },
  { name: "Mussoorie", location: [30.4598, 78.0644] as [number, number], size: 0.05 },
  { name: "Shimla", location: [31.1048, 77.1734] as [number, number], size: 0.05 },
  { name: "Nainital", location: [29.3803, 79.4636] as [number, number], size: 0.05 },
  { name: "Agra", location: [27.1767, 78.0081] as [number, number], size: 0.055 },
  { name: "Amritsar", location: [31.634, 74.8723] as [number, number], size: 0.05 },
  { name: "Sri Lanka", location: [7.8731, 80.7718] as [number, number], size: 0.06 },
  { name: "Singapore", location: [1.3521, 103.8198] as [number, number], size: 0.06 },
  { name: "Dubai", location: [25.2048, 55.2708] as [number, number], size: 0.07 },
  { name: "Pattaya", location: [12.9236, 100.8825] as [number, number], size: 0.055 },
  { name: "Nepal", location: [27.7172, 85.324] as [number, number], size: 0.055 },
  { name: "Kuala Lumpur", location: [3.139, 101.6869] as [number, number], size: 0.06 },
];

export const GLOBE_STATS = [
  { value: "500+", label: "Happy Customers", text: "From lagrandseasholiday.com — smiles that stay." },
  { value: "6K+", label: "Memorable Tours", text: "Adventures across continents." },
  { value: "100+", label: "World Partners", text: "Trusted global collaborations." },
  { value: "12+", label: "Destinations", text: "Domestic & international escapes." },
  { value: "25", label: "Year Membership", text: "A legacy of holiday freedom." },
];

export const BENEFITS = [
  {
    title: "Travel on your terms",
    text: "Split holiday weeks across the year — weekends, mini-breaks, or longer escapes that fit your life.",
  },
  {
    title: "Personalized planning",
    text: "Our experts learn your style and budget, then craft itineraries that feel made for you.",
  },
  {
    title: "Member-first hospitality",
    text: "From first call to final checkout, every detail is handled with genuine care.",
  },
  {
    title: "Transferable legacy",
    text: "Pass your package to a nominee or assign it to a loved one — privileges that last.",
  },
];

export const STATS = [
  { value: "25", suffix: "yr", label: "Membership validity" },
  { value: "12", suffix: "+", label: "Curated destinations" },
  { value: "4", suffix: "", label: "Flexible membership tiers" },
  { value: "24", suffix: "/7", label: "Member assistance" },
];

export const FAQS = [
  {
    q: "What does a La Grand Seven Seas membership include?",
    a: "Membership unlocks curated domestic and international holiday options, preferred resort access, flexible travel windows based on your plan, and dedicated planning support for 25 years.",
  },
  {
    q: "Can I customise my holiday itinerary?",
    a: "Yes. Choose destinations, dates, room preferences, and activities. Our team designs a personalised plan around your family size and budget.",
  },
  {
    q: "What is the annual maintenance charge (AMC)?",
    a: "AMC keeps your membership active and covers ongoing service support. Blue & White plans carry ₹18,000 AMC; Red is ₹21,500; Purple is ₹24,500.",
  },
  {
    q: "Can membership be transferred?",
    a: "Yes — packages can be transferred or willed to a nominee, so your travel privileges can continue with family.",
  },
];
