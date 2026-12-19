import DomainDetailPage from "@/routes/domains/DomainDetailPage";
import { domains } from "@/routes/domains/data";

export function generateStaticParams() {
  return domains.map(({ slug }) => ({ slug }));
}

export default async function DomainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DomainDetailPage slug={slug} />;
}
