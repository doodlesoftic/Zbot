import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutionsBySlug, solutionsList } from "@/content/solutions";
import { SolutionTemplate } from "@/components/sections/SolutionTemplate";

export function generateStaticParams() {
  return solutionsList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionsBySlug[slug];
  if (!solution) return {};
  return {
    title: solution.seo.title,
    description: solution.seo.description,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutionsBySlug[slug];
  if (!solution) notFound();

  return <SolutionTemplate solution={solution} />;
}
