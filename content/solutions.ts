export interface SolutionPageData {
  slug: "marketing" | "sales" | "support";
  name: string;
  seo: { title: string; description: string };
  hero: {
    headline: string;
    text: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  challenges: {
    headline: string;
    items: { title: string; text: string }[];
  };
  playbooks: {
    headline: string;
    items: { title: string; text: string }[];
  };
  workflow: {
    headline: string;
    text: string;
    nodes: string[];
  };
  metrics: {
    headline: string;
    items: { label: string; value: string }[];
  };
  toolkit: {
    headline: string;
    items: { label: string; href: string; comingSoon?: boolean }[];
  };
  faq: {
    headline: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    headline: string;
    text: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}

export const solutionsList: SolutionPageData[] = [
  {
    slug: "marketing",
    name: "Zbot for Marketing",
    seo: {
      title: "Zbot for Marketing | WhatsApp Platform",
      description: "Plan, segment, send and measure WhatsApp campaigns.",
    },
    hero: {
      headline: "Campaigns your audience opens and answers",
      text: "Plan, segment, send and measure WhatsApp campaigns.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    challenges: {
      headline: "What slows marketing teams",
      items: [
        { title: "Low engagement", text: "Generic messages get ignored." },
        { title: "Messy lists", text: "No clear segments or consent." },
        { title: "Weak attribution", text: "Hard to link replies to sales." },
      ],
    },
    playbooks: {
      headline: "Plays you can run",
      items: [
        { title: "Launch", text: "Tease, announce, remind." },
        { title: "Cart recovery", text: "Timed reminders." },
        { title: "Win-back", text: "Offer for quiet customers." },
      ],
    },
    workflow: {
      headline: "A day with Zbot",
      text: "Segment contacts, send a template, let the bot answer questions, pass buyers to sales.",
      nodes: ["Segment contacts", "Send template", "Bot answers", "Pass to sales"],
    },
    metrics: {
      headline: "Numbers to watch",
      items: [
        { label: "Read rate", value: "74%" },
        { label: "Reply rate", value: "18%" },
        { label: "Opt-out rate", value: "0.4%" },
      ],
    },
    toolkit: {
      headline: "Tools behind it",
      items: [
        { label: "Broadcasting", href: "/features/broadcasting" },
        { label: "Drip Campaigns", href: "/features/drip-campaigns" },
        { label: "Commerce", href: "/features/commerce" },
        { label: "Click-to-WhatsApp Ads", href: "/features/ctwa-ads", comingSoon: true },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Can I buy lists?", answer: "No. Message only people who opted in." },
        { question: "Can I test messages?", answer: "Send variants to separate segments and compare." },
        { question: "Who approves templates?", answer: "Meta." },
      ],
    },
    finalCta: {
      headline: "Ready for your marketing team?",
      text: "Start small and expand.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Contact sales", href: "/contact?topic=sales" },
    },
  },
  {
    slug: "sales",
    name: "Zbot for Sales",
    seo: {
      title: "Zbot for Sales | WhatsApp Platform",
      description: "Qualify, assign and follow up every WhatsApp enquiry.",
    },
    hero: {
      headline: "Reach the lead while interest is high",
      text: "Qualify, assign and follow up every WhatsApp enquiry.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    challenges: {
      headline: "What slows sales teams",
      items: [
        { title: "Slow first reply", text: "Leads move on." },
        { title: "No ownership", text: "Two reps reply, or none." },
        { title: "Lost follow-up", text: "Promises get forgotten." },
      ],
    },
    playbooks: {
      headline: "Plays you can run",
      items: [
        { title: "Qualify", text: "Bot asks need and timeline." },
        { title: "Route", text: "Assign by product or region." },
        { title: "Nurture", text: "Sequence until reply." },
      ],
    },
    workflow: {
      headline: "A day with Zbot",
      text: "Lead writes in, bot qualifies, rep is assigned, details sync to CRM, follow-up is scheduled.",
      nodes: ["Lead writes in", "Bot qualifies", "Rep assigned", "CRM sync", "Follow-up"],
    },
    metrics: {
      headline: "Numbers to watch",
      items: [
        { label: "First response time", value: "1m 40s" },
        { label: "Qualified leads", value: "42%" },
        { label: "Conversion rate", value: "14%" },
      ],
    },
    toolkit: {
      headline: "Tools behind it",
      items: [
        { label: "Chatbot Builder", href: "/features/chatbot-builder" },
        { label: "Live Chat", href: "/features/live-chat" },
        { label: "Automation", href: "/features/automation" },
        { label: "Integrations", href: "/features/integrations" },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Does it sync CRM?", answer: "By API, webhook or connector." },
        { question: "Can managers reassign?", answer: "Yes." },
        { question: "Are numbers private?", answer: "Masking is available." },
      ],
    },
    finalCta: {
      headline: "Ready for your sales team?",
      text: "Start small and expand.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Contact sales", href: "/contact?topic=sales" },
    },
  },
  {
    slug: "support",
    name: "Zbot for Support",
    seo: {
      title: "Zbot for Support | WhatsApp Platform",
      description: "Automate routine questions and give agents full context.",
    },
    hero: {
      headline: "Faster help without losing the human touch",
      text: "Automate routine questions and give agents full context.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    challenges: {
      headline: "What slows support teams",
      items: [
        { title: "Repeat queries", text: "Agents retype the same answers." },
        { title: "Long waits", text: "No cover after hours." },
        { title: "Missing history", text: "Customers explain twice." },
      ],
    },
    playbooks: {
      headline: "Plays you can run",
      items: [
        { title: "Self-serve", text: "Order status and FAQs." },
        { title: "Triage", text: "Label by issue." },
        { title: "Escalate", text: "Hand over with context." },
      ],
    },
    workflow: {
      headline: "A day with Zbot",
      text: "AI answers common questions, complex cases move to an agent, notes stay on the contact.",
      nodes: ["AI answers", "Handover to agent", "Notes saved"],
    },
    metrics: {
      headline: "Numbers to watch",
      items: [
        { label: "Resolution time", value: "8m" },
        { label: "Bot-resolved share", value: "56%" },
        { label: "Open chats", value: "18" },
      ],
    },
    toolkit: {
      headline: "Tools behind it",
      items: [
        { label: "AI Chatbot", href: "/features/ai-chatbot" },
        { label: "Live Chat", href: "/features/live-chat" },
        { label: "Form Flows", href: "/features/form-flows" },
        { label: "Automation", href: "/features/automation" },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Is support 24/7?", answer: "Automated replies can run any time." },
        { question: "Can customers ask for a person?", answer: "Yes, set that rule." },
        { question: "Is there ticketing?", answer: "Chats can be labelled, assigned and resolved." },
      ],
    },
    finalCta: {
      headline: "Ready for your support team?",
      text: "Start small and expand.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Contact sales", href: "/contact?topic=sales" },
    },
  },
];

export const solutionsBySlug: Record<string, SolutionPageData> = Object.fromEntries(
  solutionsList.map((s) => [s.slug, s])
);
