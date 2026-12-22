import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";

const legalPages: Record<string, { title: string; summary: string }> = {
  privacy: {
    title: "Privacy Policy",
    summary: "How Zbot collects, uses, and protects workspace and contact information.",
  },
  terms: {
    title: "Terms of Service",
    summary: "Terms governing access to the Zbot WhatsApp marketing platform.",
  },
  refund: {
    title: "Refund Policy",
    summary: "Subscription billing, cancellation, and refund eligibility.",
  },
  "data-protection": {
    title: "Data Protection",
    summary: "Security controls, data processing, and opt-in compliance.",
  },
  cookies: {
    title: "Cookie Policy",
    summary: "Essential session cookies and preference storage used on Zbot.",
  },
};

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = legalPages[slug];
  if (!page) return {};
  return { title: `${page.title} | Zbot`, description: page.summary };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = legalPages[slug];
  if (!page) notFound();

  return (
    <main className="w-full bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 text-h2 text-midnight">{page.title}</h1>
        <p className="mt-6 text-lg text-midnight/80">{page.summary}</p>
        <div className="mt-10 rounded-tail border border-midnight/10 bg-mist p-6 text-sm text-midnight/80">
          [Review and replace with final legal copy before launch.]
        </div>
      </div>
    </main>
  );
}
