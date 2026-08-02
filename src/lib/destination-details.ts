import { DESTINATIONS, type Destination } from "@/lib/constants";

export type DestinationDetail = Destination & {
  heroImage: string;
  about: string[];
  attractions: { name: string; text: string }[];
  bestTime: string;
  experience: string;
};

const DETAILS: Record<string, Partial<DestinationDetail>> = {
  udaipur: {
    heroImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/Night-view-scaled-qpjnrli186yeppgaxi0f34nf5yaxjpv476psz5i38k.jpg",
    about: [
      "Udaipur — the City of Lakes — is where marble palaces meet mirrored water and Rajasthani evenings glow gold. Members come for heritage walks, boat rides on Lake Pichola, and stays that feel quietly royal.",
      "From City Palace courtyards to rooftop sunsets over Fatehsagar, every corner is made for slow travel. Our curated hotel partners keep you close to the story — with comfort, hospitality, and views worth waking up for.",
    ],
    attractions: [
      {
        name: "Lake Pichola",
        text: "Boat rides at dusk with palace silhouettes and soft city lights.",
      },
      {
        name: "City Palace",
        text: "Labyrinthine courtyards, museums, and panoramic lake viewpoints.",
      },
      {
        name: "Sajjan Garh (Monsoon Palace)",
        text: "Hilltop sunset drama overlooking Udaipur's lakes and hills.",
      },
      {
        name: "Jag Mandir & Ghats",
        text: "Island architecture and lakeside evenings with local flavour.",
      },
    ],
    bestTime: "October – March",
    experience: "Royalty · Lakes · Heritage",
  },
  mussoorie: {
    heroImage: "/images/destinations/mussoorie.png",
    about: [
      "Mussoorie wraps you in mist, pine, and colonial trails. Perfect for members who want hill air, café mornings, and valley views without the rush.",
    ],
    attractions: [
      { name: "Gun Hill", text: "Cable-car views across Doon Valley." },
      { name: "Kempty Falls", text: "A classic waterfall outing for families." },
      { name: "Mall Road", text: "Evening walks, shops, and mountain breeze." },
    ],
    bestTime: "March – June · Sept – Nov",
    experience: "Hills · Trails · Cool air",
  },
  shimla: {
    heroImage: "/images/destinations/shimla.png",
    about: [
      "Shimla's ridge walks, heritage architecture, and pine forests make it a timeless Himalayan escape for membership holidays.",
    ],
    attractions: [
      { name: "The Ridge & Mall Road", text: "Iconic promenade energy with mountain backdrop." },
      { name: "Jakhoo Temple", text: "Forested hilltop views above town." },
      { name: "Kufri", text: "Easy day trip for nature and adventure." },
    ],
    bestTime: "March – June · Dec – Jan",
    experience: "Heritage hills · Pine air",
  },
  nainital: {
    heroImage: "/images/destinations/nainital.png",
    about: [
      "Nainital is lake light, misty mornings, and quiet hill charm — ideal for couples and families seeking calm mountain weekends.",
    ],
    attractions: [
      { name: "Naini Lake", text: "Boating and lakeside evenings." },
      { name: "Snow View Point", text: "Wide Himalayan panoramas on clear days." },
      { name: "Naina Devi Temple", text: "A spiritual pause above the lake." },
    ],
    bestTime: "March – June · Sept – Nov",
    experience: "Lakes · Hills · Quiet escapes",
  },
  agra: {
    about: [
      "Agra is India's marble romance — sunrise at the Taj, Mughal gardens, and evenings that feel timeless.",
    ],
    attractions: [
      { name: "Taj Mahal", text: "The world's most famous monument to love." },
      { name: "Agra Fort", text: "Red sandstone power and river views." },
      { name: "Mehtab Bagh", text: "Sunset Taj views across the Yamuna." },
    ],
    bestTime: "October – March",
    experience: "Heritage · Romance · Monumental",
  },
  amritsar: {
    about: [
      "Amritsar welcomes you with Golden Temple serenity, vibrant flavours, and the moving evening ceremony at Wagah.",
    ],
    attractions: [
      { name: "Golden Temple", text: "Sacred light, langar, and peaceful evenings." },
      { name: "Jallianwala Bagh", text: "A profound chapter of history." },
      { name: "Wagah Border", text: "High-energy flag ceremony experience." },
    ],
    bestTime: "October – March",
    experience: "Faith · Food · Culture",
  },
  dubai: {
    about: [
      "Dubai is desert drama and skyline spectacle — luxury malls, dune evenings, and nights that glitter.",
    ],
    attractions: [
      { name: "Burj Khalifa", text: "The ultimate skyline viewpoint." },
      { name: "Desert Safari", text: "Dunes, camps, and Arabian nights." },
      { name: "Dubai Marina", text: "Waterfront walks and modern glamour." },
    ],
    bestTime: "November – March",
    experience: "Luxury · Desert · Skyline",
  },
  singapore: {
    about: [
      "Singapore packs gardens, cuisine, and futuristic cityscapes into a polished, easy holiday.",
    ],
    attractions: [
      { name: "Gardens by the Bay", text: "Supertrees and luminous nights." },
      { name: "Marina Bay", text: "Iconic skyline and waterfront energy." },
      { name: "Sentosa", text: "Beach and leisure island vibes." },
    ],
    bestTime: "February – April",
    experience: "City · Gardens · Cuisine",
  },
  "sri-lanka": {
    about: ["Tea hills, temples, and ocean edges — Sri Lanka is a full-spectrum island escape."],
    attractions: [
      { name: "Tea Country", text: "Misty plantations and train journeys." },
      { name: "Cultural Triangle", text: "Ancient cities and rock fortresses." },
      { name: "Southern Coast", text: "Beaches and coastal towns." },
    ],
    bestTime: "December – March",
    experience: "Island · Culture · Nature",
  },
  pattaya: {
    about: ["Pattaya brings Thai coastal energy — island hops, beach days, and lively nights."],
    attractions: [
      { name: "Coral Island", text: "Day trips for clear-water fun." },
      { name: "Walking Street", text: "Nightlife and waterfront buzz." },
      { name: "Sanctuary of Truth", text: "Intricate wooden architecture by the sea." },
    ],
    bestTime: "November – February",
    experience: "Beach · Islands · Nightlife",
  },
  nepal: {
    about: ["Nepal is prayer flags, temple squares, and Himalayan horizons that reset the soul."],
    attractions: [
      { name: "Kathmandu Durbar Square", text: "Living heritage in the capital." },
      { name: "Pokhara", text: "Lakes and Annapurna views." },
      { name: "Nagarkot", text: "Sunrise over Himalayan peaks." },
    ],
    bestTime: "October – April",
    experience: "Himalayas · Culture · Adventure",
  },
  "kuala-lumpur": {
    about: ["Kuala Lumpur mixes towers, street food, and rainforest edges into one vibrant city break."],
    attractions: [
      { name: "Petronas Towers", text: "Twin icons of the skyline." },
      { name: "Batu Caves", text: "Temple caves just outside the city." },
      { name: "Bukit Bintang", text: "Shopping, food, and night energy." },
    ],
    bestTime: "May – July · Dec – Feb",
    experience: "City · Food · Towers",
  },
};

export function getDestinationDetail(slug: string): DestinationDetail | undefined {
  const base = DESTINATIONS.find((d) => d.slug === slug);
  if (!base) return undefined;
  const extra = DETAILS[slug] ?? {};
  return {
    ...base,
    heroImage: extra.heroImage ?? base.image,
    about: extra.about ?? [base.blurb],
    attractions: extra.attractions ?? [],
    bestTime: extra.bestTime ?? "Year-round with seasonal highlights",
    experience: extra.experience ?? base.tag.replace(/#/g, "").replace(/_/g, " "),
  };
}

export function getAllDestinationSlugs() {
  return DESTINATIONS.map((d) => d.slug);
}
