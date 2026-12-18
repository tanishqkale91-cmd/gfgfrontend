import { notFound } from "next/navigation";
import EventDetailPage from "@/routes/event/EventDetailPage";
import { eventDetails } from "@/routes/event/data";

export function generateStaticParams() {
  return eventDetails.map(({ slug }) => ({ slug }));
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = eventDetails.findIndex((event) => event.slug === slug);
  if (index === -1) notFound();

  return <EventDetailPage event={eventDetails[index]} index={index} />;
}
