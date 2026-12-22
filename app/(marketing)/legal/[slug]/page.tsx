import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface LegalSection {
  heading: string;
  body: string;
}

const legalPages: Record<
  string,
  { title: string; updated: string; summary: string; sections: LegalSection[] }
> = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: December 2026",
    summary:
      "How Zbot collects, uses, stores, and protects information when you visit our website or use our WhatsApp marketing platform.",
    sections: [
      {
        heading: "1. Information we collect",
        body: "We collect account details you provide during sign-up (such as name, work email, company name, and WhatsApp business number), workspace configuration data, and support enquiries submitted through our contact form.",
      },
      {
        heading: "2. How we use information",
        body: "We use your information to operate the Zbot platform, authenticate your workspace, deliver customer support, process billing, and send essential service notices. We do not sell your personal information.",
      },
      {
        heading: "3. WhatsApp Business Platform & Meta",
        body: "Messaging sent through Zbot is processed via the official WhatsApp Business Platform provided by Meta. Opt-in records, templates, and message delivery statuses are handled according to your workspace settings and Meta's platform policies.",
      },
      {
        heading: "4. Data retention & security",
        body: "We apply access controls, encrypted transport (HTTPS), and session protections to safeguard workspace data. You may request export or deletion of your account data at any time by contacting support.",
      },
      {
        heading: "5. Your rights",
        body: "Depending on your region, you may have the right to access, correct, export, or delete personal data held by Zbot, or withdraw consent for optional communications.",
      },
      {
        heading: "6. Contact",
        body: "For privacy enquiries or data requests, please reach out through our Contact page and select Support.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Last updated: December 2026",
    summary: "Terms governing access to and use of the Zbot WhatsApp marketing platform.",
    sections: [
      {
        heading: "1. Account responsibilities",
        body: "You are responsible for maintaining the confidentiality of your login credentials and for all activity conducted under your Zbot workspace.",
      },
      {
        heading: "2. Acceptable use & consent",
        body: "You must only message recipients who have explicitly opted in to receive WhatsApp communications from your business, and you must honour STOP/opt-out requests promptly.",
      },
      {
        heading: "3. Billing & Meta charges",
        body: "Zbot subscription fees cover platform access. Official WhatsApp conversation fees are billed separately by Meta with 0% markup from Zbot. Applicable taxes (such as 18% GST) are added to subscription invoices.",
      },
      {
        heading: "4. Availability & updates",
        body: "We work to keep Zbot reliable and may update features, security controls, or integrations from time to time.",
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    updated: "Last updated: December 2026",
    summary: "Subscription billing, trial cancellation, and refund eligibility.",
    sections: [
      {
        heading: "1. Free trial",
        body: "Every new workspace receives a 7-day free trial with no credit card required, so you can evaluate Zbot before committing to a paid plan.",
      },
      {
        heading: "2. Subscription cancellations",
        body: "You may cancel your Zbot subscription before the next billing cycle to prevent renewal. Access continues until the end of your current paid period.",
      },
      {
        heading: "3. Meta message charges",
        body: "Conversation fees billed directly by Meta are non-refundable through Zbot.",
      },
    ],
  },
  "data-protection": {
    title: "Data Protection",
    updated: "Last updated: December 2026",
    summary: "Security controls, opt-in compliance, and customer data stewardship.",
    sections: [
      {
        heading: "1. Access & role controls",
        body: "Workspaces support team roles and phone number masking so agents only see the contact information needed to respond to assigned chats.",
      },
      {
        heading: "2. Consent tracking",
        body: "Zbot stores opt-in status and opt-out events on contact records to support responsible, permission-based WhatsApp messaging.",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    updated: "Last updated: December 2026",
    summary: "Essential session cookies and local preference storage used on Zbot.",
    sections: [
      {
        heading: "1. Essential cookies",
        body: "We use httpOnly session cookies to keep authenticated users signed into their workspace securely.",
      },
      {
        heading: "2. Preferences",
        body: "We use browser storage to remember UI preferences such as dismissing the top announcement bar.",
      },
    ],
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
    <main className="w-full bg-paper py-14 md:py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mt-4 text-h2 text-midnight">{page.title}</h1>
          <p className="mt-3 text-sm text-midnight/55">{page.updated}</p>
          <p className="mt-6 text-lg text-midnight/80 leading-relaxed">
            {page.summary}
          </p>

          <div className="mt-10 divide-y divide-midnight/10 border-t border-midnight/10">
            {page.sections.map((section) => (
              <section key={section.heading} className="py-6">
                <h2 className="text-xl font-medium text-midnight">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-midnight/80">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-tail border border-midnight/10 bg-mist p-5 text-sm text-midnight/75">
            Note: Have your legal counsel review and confirm final policy language before launch.
          </div>
        </div>
      </Container>
    </main>
  );
}
