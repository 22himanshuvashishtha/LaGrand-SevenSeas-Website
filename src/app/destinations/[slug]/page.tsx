import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DestinationExperience from "@/components/DestinationExperience";
import {
  getAllDestinationSlugs,
  getDestinationDetail,
} from "@/lib/destination-details";
import { getHotelsByDestination } from "@/lib/hotels";
import { SITE_NAME } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllDestinationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationDetail(slug);
  if (!destination) return { title: "Destination" };
  return {
    title: destination.name,
    description: `${destination.blurb} Explore hotels and experiences with ${SITE_NAME}.`,
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationDetail(slug);
  if (!destination) notFound();

  const hotels = getHotelsByDestination(slug);

  return <DestinationExperience destination={destination} hotels={hotels} />;
}
