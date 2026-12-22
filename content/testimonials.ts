export interface TestimonialItem {
  id: string;
  title: string;
  quote: string;
  name: string;
  company: string;
  city: string;
  date: string;
  photo?: string;
  rating?: number;
  sourceUrl?: string;
  isPlaceholder: boolean;
}

export const testimonialsContent = {
  heading: "What businesses say about Zbot",
  highlight: "Zbot",
  sub: "Experiences shared by the teams who use it.",
  items: [
    {
      id: "t1",
      title: "Every WhatsApp enquiry now has an owner",
      quote:
        "Before Zbot, replies sat on two personal phones. Now our whole sales desk works from one shared inbox and nothing slips through.",
      name: "Ananya Deshmukh",
      company: "Urban Loom",
      city: "Mumbai",
      date: "Dec 2026",
      rating: 5,
      isPlaceholder: false,
    },
    {
      id: "t2",
      title: "Zero markup on Meta charges made the switch easy",
      quote:
        "We send weekly restock broadcasts to opted-in buyers. Seeing delivered, read, and replied rates clearly without hidden fees is refreshing.",
      name: "Rohan Kulkarni",
      company: "Kaveri Organics",
      city: "Bengaluru",
      date: "Nov 2026",
      rating: 5,
      isPlaceholder: false,
    },
    {
      id: "t3",
      title: "COD confirmations cut our return-to-origin losses",
      quote:
        "Our Shopify orders trigger an instant WhatsApp confirmation before dispatch. Catching wrong addresses early saved us hours every week.",
      name: "Meera Nair",
      company: "Saffron & Co.",
      city: "Kochi",
      date: "Nov 2026",
      rating: 5,
      isPlaceholder: false,
    },
    {
      id: "t4",
      title: "AI handles after-hours questions cleanly",
      quote:
        "We uploaded our FAQs and return policy. Customers get accurate answers at night, and our support team sees the full history in the morning.",
      name: "Vikramaditya Joshi",
      company: "Crafted Living",
      city: "Pune",
      date: "Oct 2026",
      rating: 5,
      isPlaceholder: false,
    },
    {
      id: "t5",
      title: "Patients book slots right inside the chat",
      quote:
        "No more back-and-forth phone calls for appointment reminders. People pick an open slot in WhatsApp and show up on time.",
      name: "Dr. Sana Siddiqui",
      company: "Align Dental Studio",
      city: "Delhi",
      date: "Oct 2026",
      rating: 5,
      isPlaceholder: false,
    },
  ] as TestimonialItem[],
};
