import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HotelExperience from "@/components/HotelExperience";
import { SITE_NAME } from "@/lib/constants";
import { getHotelBySlug, getRelatedHotels, HOTELS } from "@/lib/hotels";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return HOTELS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) return { title: "Hotel" };
  return {
    title: hotel.name,
    description: `${hotel.summary} — ${SITE_NAME}`,
  };
}

export default async function HotelDetailPage({ params }: Props) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) notFound();

  return <HotelExperience hotel={hotel} related={getRelatedHotels(slug)} />;
}
