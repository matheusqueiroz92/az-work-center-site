import { SiteHeader } from "@/components/layout/site-header";
import { solutionSlugs } from "@/types/content";

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export default async function SolutionHeader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <SiteHeader currentHref={`/solucoes/${slug}`} />;
}
