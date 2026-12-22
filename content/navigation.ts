export interface NavFeatureItem {
  name: string;
  slug: string;
  description: string;
  icon: string;
  comingSoon?: boolean;
}

export interface NavFeatureGroup {
  group: "Converse" | "Grow" | "Sell" | "Connect";
  items: NavFeatureItem[];
}

export const announcementBarContent = {
  text: "Zbot works alongside your WhatsApp Business app. See how coexistence works.",
  ctaLabel: "Learn more",
  ctaHref: "/features/coexistence",
};

export const featureGroups: NavFeatureGroup[] = [
  {
    group: "Converse",
    items: [
      {
        name: "Chatbot Builder",
        slug: "chatbot-builder",
        description: "Build WhatsApp flows by dragging blocks on a canvas.",
        icon: "Workflow",
      },
      {
        name: "AI Chatbot",
        slug: "ai-chatbot",
        description: "An AI assistant trained on your business content.",
        icon: "Sparkles",
      },
      {
        name: "Live Chat",
        slug: "live-chat",
        description: "A shared inbox for your WhatsApp business number.",
        icon: "MessageSquare",
      },
      {
        name: "Form Flows",
        slug: "form-flows",
        description: "Collect structured details with native WhatsApp Flows.",
        icon: "ClipboardList",
      },
    ],
  },
  {
    group: "Grow",
    items: [
      {
        name: "Broadcasting",
        slug: "broadcasting",
        description: "Segmented template broadcasts with delivery reporting.",
        icon: "Megaphone",
      },
      {
        name: "Drip Campaigns",
        slug: "drip-campaigns",
        description: "Timed message sequences that nurture leads.",
        icon: "Clock",
      },
      {
        name: "Click-to-WhatsApp Ads",
        slug: "ctwa-ads",
        description: "Capture Facebook and Instagram ad leads into Zbot.",
        icon: "MousePointerClick",
        comingSoon: true,
      },
    ],
  },
  {
    group: "Sell",
    items: [
      {
        name: "Commerce",
        slug: "commerce",
        description: "Show a catalog, take orders and collect payments.",
        icon: "ShoppingBag",
      },
      {
        name: "Appointment Booking",
        slug: "appointment-booking",
        description: "Let customers pick a slot and get reminders in chat.",
        icon: "CalendarCheck",
      },
      {
        name: "Shopify Automation",
        slug: "shopify-automation",
        description: "Order alerts, COD confirmation and cart reminders.",
        icon: "Store",
      },
    ],
  },
  {
    group: "Connect",
    items: [
      {
        name: "Automation",
        slug: "automation",
        description: "Trigger messages from what customers and apps do.",
        icon: "Zap",
      },
      {
        name: "Integrations",
        slug: "integrations",
        description: "Link stores, payments, forms, sheets and custom systems.",
        icon: "Blocks",
      },
      {
        name: "Coexistence",
        slug: "coexistence",
        description: "Use WhatsApp Business app and Zbot on one number.",
        icon: "Smartphone",
      },
    ],
  },
];

export const solutionsNav = [
  { name: "Marketing", href: "/solutions/marketing", description: "Campaigns that reach the right people." },
  { name: "Sales", href: "/solutions/sales", description: "Qualify, route and follow up." },
  { name: "Support", href: "/solutions/support", description: "Faster answers with full context." },
];

export const footerContent = {
  headline: "Conversations that move business forward.",
  ctaLabel: "Book a walkthrough",
  ctaHref: "/contact?topic=demo",
  trademark: "WhatsApp is a trademark of its owner. (c) 2026 Zbot.",
  columns: {
    product: [
      { label: "Features Overview", href: "/features" },
      { label: "Chatbot Builder", href: "/features/chatbot-builder" },
      { label: "AI Chatbot", href: "/features/ai-chatbot" },
      { label: "Live Chat", href: "/features/live-chat" },
      { label: "Broadcasting", href: "/features/broadcasting" },
      { label: "Pricing", href: "/pricing" },
    ],
    solutions: [
      { label: "Zbot for Marketing", href: "/solutions/marketing" },
      { label: "Zbot for Sales", href: "/solutions/sales" },
      { label: "Zbot for Support", href: "/solutions/support" },
    ],
    company: [
      { label: "Contact", href: "/contact" },
      { label: "Partners", href: "/contact?topic=partnership" },
    ],
    legal: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Refund", href: "/legal/refund" },
      { label: "Data Protection", href: "/legal/data-protection" },
      { label: "Cookies", href: "/legal/cookies" },
    ],
  },
};
