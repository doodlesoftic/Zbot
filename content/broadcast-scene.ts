export const broadcastSceneContent = {
  ariaLabel: "Sample WhatsApp broadcast from send to replies",
  sampleLabel: "Sample data",
  preview: {
    brand: "Urban Loom",
    initials: "UL",
    accountType: "Business account",
    dateChip: "Today",
    headline: "Winter collection is here",
    body: "Hi Priya, enjoy 20% off until Sunday.",
    optOut: "Reply STOP to opt out.",
    time: "6:00 PM",
    buttons: ["Shop now", "View catalogue"],
    replyText: "Show me the jackets",
  },
  campaign: {
    title: "Winter sale",
    chips: ["Past buyers", "VIP", "Delhi NCR"],
    schedule: "Schedule: Today, 6:00 PM",
    contactsCount: "12,480 contacts",
    buttonLabel: "Send broadcast",
  },
  recipients: [
    { id: "PS", x: 760, y: 60 },
    { id: "RV", x: 880, y: 150 },
    { id: "AK", x: 820, y: 270 },
  ],
  stats: [
    { id: "sent", x: 440, y: 60, value: 12480, suffix: "", label: "Messages sent", icon: "Send" },
    { id: "delivered", x: 720, y: 370, value: 98, suffix: "%", label: "Delivered", icon: "CheckCheck" },
    { id: "clicks", x: 440, y: 490, value: 2340, suffix: "", label: "Button clicks", icon: "MousePointerClick" },
    { id: "replies", x: 720, y: 480, value: 860, suffix: "", label: "Replies", icon: "MessageCircle" },
  ],
  floatingIcons: [
    { id: "megaphone", x: 390, y: 130, icon: "Megaphone", delay: 0 },
    { id: "bell", x: 696, y: 250, icon: "Bell", delay: 0.8 },
    { id: "zap", x: 690, y: 585, icon: "Zap", delay: 1.5 },
  ],
};
