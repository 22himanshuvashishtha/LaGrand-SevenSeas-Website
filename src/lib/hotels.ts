export type HotelAmenity = string;

export type Hotel = {
  slug: string;
  name: string;
  destinationSlug: string;
  city: string;
  country: string;
  stars: number;
  tagline: string;
  coverImage: string;
  gallery: string[];
  summary: string;
  description: string[];
  highlights: string[];
  amenities: HotelAmenity[];
  facilities: string[];
  roomsNote?: string;
};

export const HOTELS: Hotel[] = [
  {
    slug: "regenta-central-mewargarh",
    name: "Regenta Central Mewargarh",
    destinationSlug: "udaipur",
    city: "Udaipur",
    country: "India",
    stars: 4,
    tagline: "Royal charm beneath Sajjan Garh Fort",
    coverImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/mewargarh-red-lion-hotels-1-1-qpjoau9353aqebi1kbggmru4yxgg4n9aifino2yxus.jpg",
    gallery: [
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/mewargarh-red-lion-hotels-1-1-qpjoau9353aqebi1kbggmru4yxgg4n9aifino2yxus.jpg",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-05-1.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/room-04.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-06.webp",
    ],
    summary:
      "Nestled at the foothills of the iconic Sajjan Garh Fort and adjacent to the Biological Park, Regenta Central Mewargarh is a premium 4-star hotel in Udaipur offering a perfect blend of modern architecture and royal charm.",
    description: [
      "Nestled at the foothills of the iconic Sajjan Garh Fort and adjacent to the Biological Park, Regenta Central Mewargarh is a premium 4-star hotel in Udaipur offering a perfect blend of modern architecture and royal charm. The hotel features 50 well-appointed spacious rooms, many of which offer stunning views of Lakes Pichola and Fatehsagar, as well as the city's historic landmarks.",
      "Guests can indulge in a variety of dining experiences, including a specialty restaurant, a multi-cuisine restaurant, a rooftop barbecue and grill, and a serene poolside lounge — all serving an array of exotic food and beverages.",
      "Regenta Central Mewargarh also offers banquet facilities suitable for intimate to mid-sized gatherings, such as weddings, social events, corporate meetings, and cocktail dinners, making it an ideal destination for both leisure and business travelers.",
    ],
    highlights: [
      "50 spacious rooms with lake & city views",
      "Rooftop barbecue & poolside lounge",
      "Specialty & multi-cuisine restaurants",
      "Banquet spaces for weddings & meetings",
      "Beside Sajjan Garh Fort & Biological Park",
    ],
    amenities: [
      "Free Wi-Fi in all rooms",
      "Air Conditioning",
      "Heater",
      "Hair Dryer",
      "Towels",
      "Laundry",
      "Phone",
      "Safety locker",
    ],
    facilities: [
      "Airport transfer",
      "Fitness center",
      "Luggage storage",
      "Car park",
      "Front desk [24-hour]",
      "Sauna",
      "Breakfast [free]",
      "Poolside lounge",
    ],
    roomsNote: "50 well-appointed rooms with views of Lakes Pichola, Fatehsagar, and historic Udaipur.",
  },
  {
    slug: "pandora-grand",
    name: "Pandora Grand",
    destinationSlug: "udaipur",
    city: "Udaipur",
    country: "India",
    stars: 4,
    tagline: "Stylish comfort in the heart of Udaipur",
    coverImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/Night-view-scaled-qpjnrli186yeppgaxi0f34nf5yaxjpv476psz5i38k.jpg",
    gallery: [
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/Night-view-scaled-qpjnrli186yeppgaxi0f34nf5yaxjpv476psz5i38k.jpg",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-06.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-03-1.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-02-1.webp",
    ],
    summary:
      "Pandora Grand Udaipur is a stylish 4-star hotel offering a comfortable and elegant stay with a pool, fitness centre, garden, and 24-hour hospitality.",
    description: [
      "Pandora Grand Udaipur is a stylish 4-star hotel offering a comfortable and elegant stay in the heart of Udaipur. The property boasts an outdoor swimming pool, a fully equipped fitness centre, a beautifully landscaped garden, and a spacious terrace for guests to unwind. With round-the-clock room service and a 24-hour front desk, the hotel ensures a seamless and relaxing experience. Located just 9.3 km from Udaipur Railway Station, it provides easy access to the city's main attractions.",
      "Each well-appointed room features air conditioning, a cozy seating area, satellite TV, a safety deposit box, and a private bathroom equipped with a shower, complimentary toiletries, and a hairdryer. Guests will also find a refrigerator in every unit for added convenience.",
      "Start your day with a delicious breakfast offering buffet, continental, or Full English/Irish options. The in-house restaurant serves a variety of authentic Indian dishes, with vegetarian choices available upon request.",
      "Whether you're visiting for leisure or business, Pandora Grand Udaipur offers a perfect blend of comfort, convenience, and warm hospitality.",
    ],
    highlights: [
      "Outdoor swimming pool & fitness centre",
      "Landscaped garden and terrace",
      "24-hour front desk & room service",
      "9.3 km from Udaipur Railway Station",
      "Buffet, continental & English breakfast",
    ],
    amenities: [
      "Free Wi-Fi in all rooms",
      "Air Conditioning",
      "Heater",
      "Hair Dryer",
      "Towels",
      "Laundry",
      "Phone",
      "Safety locker",
      "Satellite TV",
      "Mini refrigerator",
    ],
    facilities: [
      "Airport transfer",
      "Fitness center",
      "Outdoor swimming pool",
      "Luggage storage",
      "Car park",
      "Front desk [24-hour]",
      "In-house restaurant",
      "Breakfast options",
    ],
  },
  {
    slug: "hotel-durg-retreat",
    name: "Hotel Durg Retreat",
    destinationSlug: "udaipur",
    city: "Udaipur",
    country: "India",
    stars: 4,
    tagline: "A calm retreat for Udaipur explorers",
    coverImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/582538029-qt13q7fyb7c8qcrfe9pjkzqm50qvolsm4skd9miaxw.jpg",
    gallery: [
      "https://lagrandseasholiday.com/wp-content/uploads/2025/07/582538029-qt13q7fyb7c8qcrfe9pjkzqm50qvolsm4skd9miaxw.jpg",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/room-04.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-01-1.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-02-1.webp",
    ],
    summary:
      "Hotel Durg Retreat is a member-preferred stay in Udaipur, offering comfortable rooms, warm hospitality, and easy access to the city's lakes and palaces.",
    description: [
      "Hotel Durg Retreat welcomes La Grand Seven Seas members with a peaceful setting and attentive service — ideal for couples and families exploring Udaipur's royal heritage.",
      "Expect well-kept rooms, reliable Wi-Fi, air conditioning, and essential travel comforts after long sightseeing days around Lake Pichola and the City Palace.",
      "Breakfast and front-desk support help keep your itinerary smooth, whether you are here for a short escape or a longer membership holiday.",
    ],
    highlights: [
      "Member-friendly Udaipur stay",
      "Comfortable air-conditioned rooms",
      "Close to major sightseeing circuits",
      "Family-ready hospitality",
    ],
    amenities: [
      "Free Wi-Fi in all rooms",
      "Air Conditioning",
      "Heater",
      "Hair Dryer",
      "Towels",
      "Laundry",
      "Phone",
      "Safety locker",
    ],
    facilities: [
      "Airport transfer",
      "Luggage storage",
      "Car park",
      "Front desk [24-hour]",
      "Breakfast [free]",
    ],
  },
  {
    slug: "trident-udaipur",
    name: "Trident Udaipur",
    destinationSlug: "udaipur",
    city: "Udaipur",
    country: "India",
    stars: 5,
    tagline: "Lakeside luxury on the banks of Pichola",
    coverImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/08/240127241-qt13y9w2z0dudv1ja999hgg1p2zar2to8q5ek4jnj8.jpg",
    gallery: [
      "https://lagrandseasholiday.com/wp-content/uploads/2025/08/240127241-qt13y9w2z0dudv1ja999hgg1p2zar2to8q5ek4jnj8.jpg",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-05-1.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-06.webp",
    ],
    summary:
      "Trident Udaipur is a refined lakeside hotel known for elegant rooms, serene gardens, and memorable views over Lake Pichola.",
    description: [
      "Set along Lake Pichola, Trident Udaipur blends contemporary comfort with Rajasthani grace — a favourite for members who want polished service and calm water views.",
      "Spend mornings by the pool, evenings with lake breezes, and days exploring City Palace, Jag Mandir, and the old city lanes just a short drive away.",
      "Dining venues, spa-ready downtime, and attentive concierge support make this a premium base for a classic Udaipur holiday.",
    ],
    highlights: [
      "Iconic Lake Pichola setting",
      "Premium rooms & gardens",
      "Pool and leisure facilities",
      "Close to City Palace circuit",
    ],
    amenities: [
      "Free Wi-Fi in all rooms",
      "Air Conditioning",
      "Hair Dryer",
      "Towels",
      "Laundry",
      "Safety locker",
    ],
    facilities: [
      "Airport transfer",
      "Fitness center",
      "Swimming pool",
      "Car park",
      "Front desk [24-hour]",
      "Breakfast [free]",
      "Restaurant & lounge",
    ],
  },
  {
    slug: "lake-pichola-hotel",
    name: "Lake Pichola Hotel",
    destinationSlug: "udaipur",
    city: "Udaipur",
    country: "India",
    stars: 4,
    tagline: "Wake up to lake light and palace silhouettes",
    coverImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/08/139161234-qt14ch8a8vtttqesceab5vesuoyz2f7nj11jmnhhic.jpg",
    gallery: [
      "https://lagrandseasholiday.com/wp-content/uploads/2025/08/139161234-qt14ch8a8vtttqesceab5vesuoyz2f7nj11jmnhhic.jpg",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/room-04.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-03-1.webp",
    ],
    summary:
      "Lake Pichola Hotel puts you close to Udaipur's most romantic waterscape — ideal for sunset views, boat rides, and heritage walks.",
    description: [
      "Named after the lake that defines Udaipur, this stay is perfect for travellers who want atmosphere as much as comfort.",
      "Step out for boat rides, ghats, cafés, and palace viewpoints, then return to restful rooms and warm hospitality.",
      "A strong choice for couples and photographers chasing golden-hour reflections across Lake Pichola.",
    ],
    highlights: [
      "Near Lake Pichola experiences",
      "Heritage neighbourhood access",
      "Sunset-friendly location",
      "Comfortable member rooms",
    ],
    amenities: [
      "Free Wi-Fi in all rooms",
      "Air Conditioning",
      "Hair Dryer",
      "Towels",
      "Laundry",
      "Phone",
    ],
    facilities: [
      "Airport transfer",
      "Luggage storage",
      "Front desk [24-hour]",
      "Breakfast options",
      "Restaurant",
    ],
  },
  {
    slug: "lassi-guest-house",
    name: "Lassi Guest House",
    destinationSlug: "udaipur",
    city: "Udaipur",
    country: "India",
    stars: 3,
    tagline: "Homely stay with local Udaipur character",
    coverImage:
      "https://lagrandseasholiday.com/wp-content/uploads/2025/08/526862966-qt14itn2dmii6z70an0nhrrt7bp60vefefkj8w2tic.jpg",
    gallery: [
      "https://lagrandseasholiday.com/wp-content/uploads/2025/08/526862966-qt14itn2dmii6z70an0nhrrt7bp60vefefkj8w2tic.jpg",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-02-1.webp",
      "https://lagrandseasholiday.com/wp-content/uploads/2024/02/Room-01-1.webp",
    ],
    summary:
      "Lassi Guest House is a charming, value-forward member stay with friendly service and a convenient base for exploring Udaipur.",
    description: [
      "For members who prefer a more intimate scale, Lassi Guest House offers a welcoming atmosphere without losing the essentials of a comfortable holiday.",
      "Clean rooms, helpful hosts, and a practical location make sightseeing, shopping, and lakeside evenings easy to plan.",
      "A warm pick for first-time visitors and families who want authenticity alongside convenience.",
    ],
    highlights: [
      "Friendly boutique hospitality",
      "Value-forward member option",
      "Handy for city exploration",
      "Relaxed, local character",
    ],
    amenities: [
      "Free Wi-Fi in all rooms",
      "Air Conditioning",
      "Towels",
      "Laundry",
      "Phone",
    ],
    facilities: [
      "Luggage storage",
      "Front desk support",
      "Breakfast options",
      "Airport transfer on request",
    ],
  },
];

export function getHotelBySlug(slug: string) {
  return HOTELS.find((h) => h.slug === slug);
}

export function getHotelsByDestination(destinationSlug: string) {
  return HOTELS.filter((h) => h.destinationSlug === destinationSlug);
}

export function getRelatedHotels(slug: string, limit = 3) {
  const hotel = getHotelBySlug(slug);
  if (!hotel) return [];
  return HOTELS.filter((h) => h.destinationSlug === hotel.destinationSlug && h.slug !== slug).slice(
    0,
    limit,
  );
}
