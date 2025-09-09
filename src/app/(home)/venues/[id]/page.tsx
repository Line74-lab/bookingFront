"use server";

import { VenueDetailSection } from "@/components/admin/venue-detail-section";

interface VenueDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function VenueDetailPage({
  params,
}: VenueDetailPageProps) {
  const { id } = await params;
  return <VenueDetailSection venueId={Number.parseInt(id)} />;
}
