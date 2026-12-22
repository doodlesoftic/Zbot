import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { featuresBySlug, featuresList } from "@/content/features";
import { FeatureTemplate } from "@/components/sections/FeatureTemplate";

export function generateStaticParams() {
  return featuresList.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = featuresBySlug[slug];
  if (!feature) return {};
  return {
    title: feature.seo.title,
    description: feature.seo.description,
  };
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = featuresBySlug[slug];
  if (!feature) notFound();

  return <FeatureTemplate feature={feature} />;
}
