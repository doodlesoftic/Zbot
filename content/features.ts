export interface FeaturePageData {
  slug: string;
  name: string;
  comingSoon?: boolean;
  seo: { title: string; description: string };
  hero: {
    headline: string;
    text: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  howItWorks: {
    headline: string;
    steps: { label: string; text: string }[];
  };
  capabilities: {
    headline: string;
    items: { title: string; text: string }[];
  };
  whyItMatters: {
    headline: string;
    text: string;
  };
  useCases: {
    headline: string;
    items: { title: string; text: string }[];
  };
  faq: {
    headline: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    headline: string;
    text: string;
    button: { label: string; href: string };
  };
  mockup: {
    badge: string;
    title: string;
    rows: string[];
  };
}

export const featuresOverviewContent = {
  seo: {
    title: "Zbot Features | WhatsApp Business Tools",
    description: "All Zbot tools for campaigns, chat, commerce and automation.",
  },
  hero: {
    headline: "Every tool your WhatsApp channel needs",
    text: "Start with what hurts most. Everything shares the same contacts and inbox.",
    cta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
  },
  index: {
    headline: "Thirteen tools, four jobs",
  },
  sharedFoundation: {
    headline: "One contact, one history",
    text: "Labels, custom fields, segments, roles, number masking and reporting work across every tool.",
    modules: ["Labels", "Custom fields", "Segments", "Roles", "Number masking", "Reporting"],
  },
  finalCta: {
    headline: "Not sure where to begin?",
    text: "Tell us your goal and we will suggest a setup.",
    button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
  },
};

export const featuresList: FeaturePageData[] = [
  {
    slug: "chatbot-builder",
    name: "Chatbot Builder",
    seo: {
      title: "Chatbot Builder | Zbot",
      description: "Build WhatsApp flows by dragging blocks on a canvas, with no code.",
    },
    hero: {
      headline: "Design conversations you can see",
      text: "Build WhatsApp flows by dragging blocks on a canvas, with no code.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Pick a starter flow or a blank canvas." },
        { label: "Step 2", text: "Connect messages, buttons, questions and conditions." },
        { label: "Step 3", text: "Test in preview, then publish." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Visual canvas", text: "See every path at once." },
        { title: "Buttons and lists", text: "Guide replies with taps." },
        { title: "Conditions", text: "Branch by answer, label or field." },
        { title: "Human handover", text: "Send a chat to an agent at any step." },
      ],
    },
    whyItMatters: {
      headline: "Good bots shorten the wait",
      text: "Handle the repeat questions so your people take the ones that need judgement.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Lead capture", text: "Collect name, need and budget." },
        { title: "Order status", text: "Look up an order through an API step." },
        { title: "Menu bot", text: "Route visitors to the right team." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Is coding needed?", answer: "No." },
        { question: "Can I edit a live flow?", answer: "Yes, edit and publish again." },
        { question: "Can a person take over?", answer: "Yes, from the inbox." },
      ],
    },
    finalCta: {
      headline: "Put Chatbot Builder to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Flow Canvas",
      title: "Lead Qualification Flow",
      rows: ["1. Welcome message + Quick reply buttons", "2. Condition: Budget > ₹50k", "3. Action: Assign to Sales Rep"],
    },
  },
  {
    slug: "ai-chatbot",
    name: "AI Chatbot",
    seo: {
      title: "AI Chatbot | Zbot",
      description: "An AI assistant trained on your business content, with handover to people.",
    },
    hero: {
      headline: "Answers from your knowledge, any hour",
      text: "An AI assistant trained on your business content, with handover to people.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Add FAQs, documents and product details." },
        { label: "Step 2", text: "Set tone, limits and handover rules." },
        { label: "Step 3", text: "Review chats and improve answers." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Your knowledge", text: "Replies based on approved content." },
        { title: "Natural questions", text: "Understands everyday phrasing." },
        { title: "Handover rules", text: "Escalate sensitive topics." },
        { title: "Model choice", text: "Connect supported AI providers." },
      ],
    },
    whyItMatters: {
      headline: "Automation with a safety net",
      text: "You decide what the assistant covers and when a person steps in.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Product queries", text: "Explain features and availability." },
        { title: "After hours", text: "Reply when the team is away." },
        { title: "Pre-sales", text: "Qualify before routing." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Can it be wrong?", answer: "Yes, AI can make mistakes, so review chats and set handover rules." },
        { question: "Can I turn it off per chat?", answer: "Yes." },
        { question: "Which languages?", answer: "Depends on the connected model; test yours first." },
      ],
    },
    finalCta: {
      headline: "Put AI Chatbot to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "AI Assistant",
      title: "Grounded Knowledge Reply",
      rows: ["Sources: FAQ.pdf, Pricing.md", "Confidence: High · Handover: Off", "Reply: Sent in 1.2s"],
    },
  },
  {
    slug: "live-chat",
    name: "Live Chat",
    seo: {
      title: "Live Chat | Zbot",
      description: "A shared inbox for your WhatsApp business number.",
    },
    hero: {
      headline: "One number. Whole team. No collisions.",
      text: "A shared inbox for your WhatsApp business number.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Invite teammates and set roles." },
        { label: "Step 2", text: "Assign chats by hand or by rule." },
        { label: "Step 3", text: "Reply with notes, labels and quick replies." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Ownership", text: "Every chat has an assignee." },
        { title: "Private notes", text: "Add context customers never see." },
        { title: "Quick replies", text: "Answer common questions in a keystroke." },
        { title: "Number masking", text: "Hide customer numbers from agents." },
      ],
    },
    whyItMatters: {
      headline: "Context beats speed alone",
      text: "Agents see history, labels and orders before they type.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Sales desk", text: "Split leads between reps." },
        { title: "Support queue", text: "Sort by label and urgency." },
        { title: "Multi-branch", text: "Send chats to the right location." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Can agents send media?", answer: "Yes: text, images, files and voice." },
        { question: "Is there a reply window?", answer: "Free-form replies follow Meta's 24-hour window; outside it use templates." },
        { question: "Mobile friendly?", answer: "Yes." },
      ],
    },
    finalCta: {
      headline: "Put Live Chat to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Shared Inbox",
      title: "Active Conversations (12)",
      rows: ["Assignee: Vikram · Label: VIP", "Private Note: Prefers evening call", "Quick Reply: /pricing-inr"],
    },
  },
  {
    slug: "broadcasting",
    name: "Broadcasting",
    seo: {
      title: "Broadcasting | Zbot",
      description: "Segmented template broadcasts with scheduling and delivery reporting.",
    },
    hero: {
      headline: "Send campaigns that feel personal",
      text: "Segmented template broadcasts with scheduling and delivery reporting.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Choose an opted-in segment." },
        { label: "Step 2", text: "Pick an approved template and fill variables." },
        { label: "Step 3", text: "Schedule, send and review results." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Segments", text: "Filter by label, field or activity." },
        { title: "Personalisation", text: "Insert names, orders and dates." },
        { title: "Retry", text: "Resend eligible failed messages." },
        { title: "Reporting", text: "Delivered, read and replied." },
      ],
    },
    whyItMatters: {
      headline: "Relevance protects your reputation",
      text: "Smaller, well-chosen audiences help keep your number's quality rating healthy.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Sale launch", text: "Invite past buyers first." },
        { title: "Renewals", text: "Remind before expiry." },
        { title: "Events", text: "Send dates and passes." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Do templates need approval?", answer: "Yes, by Meta." },
        { question: "Is sending unlimited?", answer: "Meta sets messaging limits for each account." },
        { question: "Can I schedule?", answer: "Yes." },
      ],
    },
    finalCta: {
      headline: "Put Broadcasting to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Broadcast",
      title: "Spring Collection Launch",
      rows: ["Segment: Opt-in Buyers (3,200)", "Template: launch_v1 (Approved)", "Delivered: 98% · Read: 79%"],
    },
  },
  {
    slug: "commerce",
    name: "WhatsApp Commerce",
    seo: {
      title: "WhatsApp Commerce | Zbot",
      description: "Show a catalog, take orders and collect payments inside WhatsApp.",
    },
    hero: {
      headline: "Turn a chat into a checkout",
      text: "Show a catalog, take orders and collect payments inside WhatsApp.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Add your catalog." },
        { label: "Step 2", text: "Share products in chat or carousel." },
        { label: "Step 3", text: "Collect payment and confirm the order." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Catalog", text: "Products with images and prices." },
        { title: "Carousel messages", text: "Swipeable product cards." },
        { title: "Payments", text: "Connect supported gateways." },
        { title: "Order updates", text: "Send confirmations and shipping news." },
      ],
    },
    whyItMatters: {
      headline: "Fewer steps, fewer drop-offs",
      text: "Customers choose and pay without leaving the conversation.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Retail", text: "Sell new arrivals." },
        { title: "Food", text: "Take repeat orders." },
        { title: "Services", text: "Collect booking deposits." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Which payments work?", answer: "Depends on your country and gateway." },
        { question: "Is WhatsApp Pay available?", answer: "Only where Meta supports it." },
        { question: "Do I need a website?", answer: "No." },
      ],
    },
    finalCta: {
      headline: "Put WhatsApp Commerce to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Commerce",
      title: "In-Chat Order #ZB-204",
      rows: ["Item: Organic Cotton Tote × 2", "Total: ₹1,180", "Status: Payment confirmed"],
    },
  },
  {
    slug: "automation",
    name: "Automation",
    seo: {
      title: "Automation | Zbot",
      description: "Trigger messages and actions from what customers and your apps do.",
    },
    hero: {
      headline: "Let events start the conversation",
      text: "Trigger messages and actions from what customers and your apps do.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Choose a trigger." },
        { label: "Step 2", text: "Add conditions and delays." },
        { label: "Step 3", text: "Set the message or action." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Keyword triggers", text: "Reply to specific words." },
        { title: "Welcome and away", text: "Greet every new chat." },
        { title: "Webhooks", text: "Receive and send events." },
        { title: "API steps", text: "Fetch or update data mid-flow." },
      ],
    },
    whyItMatters: {
      headline: "Repetition is a job for software",
      text: "Your team keeps the conversations that need a person.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "New lead", text: "Send a brochure and assign a rep." },
        { title: "Payment received", text: "Send receipt." },
        { title: "No reply", text: "Follow up politely." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Do I need a developer?", answer: "Not for built-in triggers." },
        { question: "Can I connect my CRM?", answer: "Yes, by API, webhook or connector." },
        { question: "Can I pause rules?", answer: "Yes." },
      ],
    },
    finalCta: {
      headline: "Put Automation to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Automation Rule",
      title: "Webhook: Payment Received",
      rows: ["Trigger: Razorpay payment.captured", "Delay: Immediate", "Action: Send receipt template"],
    },
  },
  {
    slug: "integrations",
    name: "Integrations",
    seo: {
      title: "Integrations | Zbot",
      description: "Link stores, payments, forms, sheets and custom systems.",
    },
    hero: {
      headline: "Your stack, connected to WhatsApp",
      text: "Link stores, payments, forms, sheets and custom systems.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Pick an integration." },
        { label: "Step 2", text: "Authorise and map fields." },
        { label: "Step 3", text: "Choose what triggers a message." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Stores", text: "Shopify and WooCommerce." },
        { title: "Sheets and forms", text: "Google Sheets and Google Forms." },
        { title: "Connectors", text: "Zapier and Pabbly Connect." },
        { title: "Developer tools", text: "REST API and webhooks." },
      ],
    },
    whyItMatters: {
      headline: "Data typed once",
      text: "Fewer copy-paste errors between tools.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Order alerts", text: "From your store." },
        { title: "Lead sync", text: "From forms to inbox." },
        { title: "Reports", text: "Push replies to a sheet." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Is there an API?", answer: "Yes." },
        { question: "Custom system?", answer: "Use webhooks or HTTP steps." },
        { question: "Extra fees?", answer: "Third-party tools may charge their own." },
      ],
    },
    finalCta: {
      headline: "Put Integrations to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Connected Apps",
      title: "Active Syncs",
      rows: ["Shopify → Order Alerts (Connected)", "Google Sheets → Lead Log (Connected)", "REST API → Custom CRM (Active)"],
    },
  },
  {
    slug: "drip-campaigns",
    name: "Drip Campaigns",
    seo: {
      title: "Drip Campaigns | Zbot",
      description: "Timed message sequences that nurture leads and bring buyers back.",
    },
    hero: {
      headline: "Follow up without remembering to",
      text: "Timed message sequences that nurture leads and bring buyers back.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Choose who enters." },
        { label: "Step 2", text: "Set messages and gaps." },
        { label: "Step 3", text: "Stop on reply or purchase." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Sequences", text: "Multi-step journeys." },
        { title: "Time delays", text: "Hours or days." },
        { title: "Exit rules", text: "Stop when goals are met." },
        { title: "Tracking", text: "See progress per step." },
      ],
    },
    whyItMatters: {
      headline: "Persistence, politely",
      text: "A clear opt-out and sensible spacing keep follow-ups welcome.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Onboarding", text: "Guide new users." },
        { title: "Cart recovery", text: "Remind about saved items." },
        { title: "Repeat purchase", text: "Nudge at reorder time." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Are templates required?", answer: "Outside the 24-hour window, yes." },
        { question: "Can a reply stop it?", answer: "Yes." },
        { question: "Can I edit a sequence?", answer: "Yes." },
      ],
    },
    finalCta: {
      headline: "Put Drip Campaigns to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Drip Sequence",
      title: "Trial Onboarding (3 Steps)",
      rows: ["Day 0: Welcome + Setup guide", "Day 2: Import contacts tip", "Exit rule: Stop on first reply"],
    },
  },
  {
    slug: "ctwa-ads",
    name: "Click-to-WhatsApp Ads",
    comingSoon: true,
    seo: {
      title: "Click-to-WhatsApp Ads | Zbot",
      description: "Coming soon: capture Facebook and Instagram ad leads straight into Zbot.",
    },
    hero: {
      headline: "From ad tap to tracked lead",
      text: "Coming soon: capture Facebook and Instagram ad leads straight into Zbot.",
      primaryCta: { label: "Join the early list", href: "/contact?topic=early-access" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Create a Meta ad with a WhatsApp button." },
        { label: "Step 2", text: "Zbot greets and qualifies the lead." },
        { label: "Step 3", text: "Track which ad started the chat." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Lead capture", text: "Contacts saved automatically." },
        { title: "Instant greeting", text: "No waiting." },
        { title: "Source tags", text: "Know the ad." },
        { title: "Routing", text: "Send to the right rep." },
      ],
    },
    whyItMatters: {
      headline: "Don't pay for silence",
      text: "An instant first reply gives ad spend a chance to convert.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Property", text: "Capture visit requests." },
        { title: "Education", text: "Qualify enquiries." },
        { title: "Clinics", text: "Start bookings." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Is it live?", answer: "Not yet." },
        { question: "Who bills ad spend?", answer: "Meta." },
        { question: "Which platforms?", answer: "Planned for Facebook and Instagram." },
      ],
    },
    finalCta: {
      headline: "Put Click-to-WhatsApp Ads to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Join the early list", href: "/contact?topic=early-access" },
    },
    mockup: {
      badge: "Coming Soon",
      title: "Ad Attribution Preview",
      rows: ["Source: Instagram Reel #14", "Auto-tag: ctwa_festive_lead", "Routed to: Inbound Sales"],
    },
  },
  {
    slug: "coexistence",
    name: "WhatsApp Coexistence",
    seo: {
      title: "WhatsApp Coexistence | Zbot",
      description: "Use the WhatsApp Business app and Zbot on the same eligible number.",
    },
    hero: {
      headline: "Keep your app. Add the platform.",
      text: "Use the WhatsApp Business app and Zbot on the same eligible number.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Check eligibility." },
        { label: "Step 2", text: "Link through Meta's onboarding." },
        { label: "Step 3", text: "Chat from the app while Zbot automates." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Same number", text: "Customers notice no change." },
        { title: "Synced chats", text: "Supported messages appear in both." },
        { title: "Team access", text: "Agents use the inbox." },
        { title: "Automation", text: "Bots and broadcasts run on the platform." },
      ],
    },
    whyItMatters: {
      headline: "Change without disruption",
      text: "Adopt automation without giving up the habits that work.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Owner-led shops", text: "Owner keeps the phone." },
        { title: "Growing teams", text: "Add agents gradually." },
        { title: "Field sales", text: "Reply on the move." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Is every number eligible?", answer: "No. Meta sets the rules." },
        { question: "Do all app features sync?", answer: "No, some differ." },
        { question: "Can I disconnect?", answer: "Yes." },
      ],
    },
    finalCta: {
      headline: "Put WhatsApp Coexistence to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Coexistence",
      title: "Number Sync Status",
      rows: ["Number: +91 98XXX XXXXX", "App & Platform: Linked", "Sync: Supported messages active"],
    },
  },
  {
    slug: "form-flows",
    name: "WhatsApp Form Flows",
    seo: {
      title: "WhatsApp Form Flows | Zbot",
      description: "Collect structured details with native WhatsApp Flows.",
    },
    hero: {
      headline: "Forms people finish inside the chat",
      text: "Collect structured details with native WhatsApp Flows.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Design screens and fields." },
        { label: "Step 2", text: "Send the flow in a message." },
        { label: "Step 3", text: "Receive answers in Zbot or your tools." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Multi-screen", text: "Break long forms up." },
        { title: "Validation", text: "Catch bad entries." },
        { title: "Field mapping", text: "Save to contact record." },
        { title: "Exports", text: "Send to sheets or CRM." },
      ],
    },
    whyItMatters: {
      headline: "No link, no login",
      text: "Customers answer where they already are.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Registration", text: "Event sign-ups." },
        { title: "Surveys", text: "Post-purchase feedback." },
        { title: "Applications", text: "Collect eligibility details." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Is it native?", answer: "Yes, it uses WhatsApp Flows." },
        { question: "Can I use conditions?", answer: "Yes, for supported field types." },
        { question: "Where is data saved?", answer: "In Zbot and connected tools." },
      ],
    },
    finalCta: {
      headline: "Put WhatsApp Form Flows to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Native Flow",
      title: "Event Registration Form",
      rows: ["Screen 1: Name & Work Email", "Screen 2: Session Preference", "Submit → Saved to Contact"],
    },
  },
  {
    slug: "appointment-booking",
    name: "Appointment Booking",
    seo: {
      title: "Appointment Booking | Zbot",
      description: "Let customers pick a slot, get reminders and pay inside WhatsApp.",
    },
    hero: {
      headline: "Fill your calendar from chat",
      text: "Let customers pick a slot, get reminders and pay inside WhatsApp.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Set services and hours." },
        { label: "Step 2", text: "Customer picks a slot." },
        { label: "Step 3", text: "Zbot confirms and reminds." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Slot selection", text: "Only open times shown." },
        { title: "Reminders", text: "Reduce forgotten visits." },
        { title: "Reschedule", text: "Change in chat." },
        { title: "Deposits", text: "Collect where supported." },
      ],
    },
    whyItMatters: {
      headline: "Fewer calls, fuller days",
      text: "Customers book when it suits them.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Salons", text: "Stylist slots." },
        { title: "Clinics", text: "Consultation times." },
        { title: "Coaches", text: "Class bookings." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Calendar sync?", answer: "Through supported integrations." },
        { question: "Can staff override?", answer: "Yes." },
        { question: "Multiple services?", answer: "Yes." },
      ],
    },
    finalCta: {
      headline: "Put Appointment Booking to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Booking",
      title: "Available Slots · Thu",
      rows: ["10:30 AM · 11:15 AM · 02:00 PM", "Selected: 11:15 AM", "Reminder: Scheduled 2h before"],
    },
  },
  {
    slug: "shopify-automation",
    name: "Shopify Automation",
    seo: {
      title: "Shopify Automation | Zbot",
      description: "Order alerts, COD confirmation and cart reminders on WhatsApp.",
    },
    hero: {
      headline: "Your Shopify store, talking to buyers",
      text: "Order alerts, COD confirmation and cart reminders on WhatsApp.",
      primaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
      secondaryCta: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    howItWorks: {
      headline: "Three steps",
      steps: [
        { label: "Step 1", text: "Connect your store." },
        { label: "Step 2", text: "Switch on the events you need." },
        { label: "Step 3", text: "Review replies and recovered orders." },
      ],
    },
    capabilities: {
      headline: "What you get",
      items: [
        { title: "Order alerts", text: "Placed, shipped, delivered." },
        { title: "COD confirmation", text: "Confirm before dispatch." },
        { title: "Cart reminders", text: "Bring shoppers back." },
        { title: "Customer sync", text: "Segment by purchase." },
      ],
    },
    whyItMatters: {
      headline: "Protect every order",
      text: "Early confirmation can catch wrong or unwanted COD orders before shipping.",
    },
    useCases: {
      headline: "Where teams use it",
      items: [
        { title: "Fashion", text: "Size follow-up." },
        { title: "Beauty", text: "Refill reminders." },
        { title: "Home goods", text: "Delivery updates." },
      ],
    },
    faq: {
      headline: "Common questions",
      items: [
        { question: "Need code?", answer: "No." },
        { question: "Is opt-in required?", answer: "Yes." },
        { question: "WooCommerce?", answer: "See Integrations." },
      ],
    },
    finalCta: {
      headline: "Put Shopify Automation to work",
      text: "Set it up in your Zbot workspace.",
      button: { label: "Book a walkthrough", href: "/contact?topic=demo" },
    },
    mockup: {
      badge: "Shopify Sync",
      title: "COD Confirmation #SH-891",
      rows: ["Customer: Neha Kapoor", "Action: Confirm COD order", "Status: Confirmed before dispatch"],
    },
  },
];

export const featuresBySlug: Record<string, FeaturePageData> = Object.fromEntries(
  featuresList.map((f) => [f.slug, f])
);
