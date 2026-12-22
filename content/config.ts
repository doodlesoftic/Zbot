/**
 * Central configuration for Zbot marketing site.
 * Anything in [brackets] is a visible TODO before launch.
 */
export const siteConfig = {
  name: "Zbot",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://zbot.in",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "",
  classicDashboardUrl: process.env.NEXT_PUBLIC_CLASSIC_DASHBOARD_URL || "",
  showClassicDashboard: process.env.SHOW_CLASSIC_DASHBOARD === "true",
  isMetaBusinessPartner: process.env.IS_META_BUSINESS_PARTNER !== "false",

  contact: {
    whatsappNumber: "[add number]",
    whatsappHref: "", // Set once number is configured, e.g. https://wa.me/91...
    email: "[add address]",
    office: "[add address and hours]",
  },

  pricing: {
    growth: {
      yearlyMonthlyInr: "₹800",
      yearlyTotalInr: "₹9,600",
      monthlyInr: "[add monthly price]",
      yearlyMonthlyUsd: "$9", // About $9/month on yearly billing [confirm]
      yearlyMonthlyUsdNote: "About $9/month on yearly billing [confirm]",
      monthlyUsd: "[add monthly price]",
    },
    scale: {
      yearlyMonthlyInr: "₹1,400",
      yearlyTotalInr: "₹16,800",
      monthlyInr: "[add monthly price]",
      yearlyMonthlyUsd: "$15", // About $15/month on yearly billing [confirm]
      yearlyMonthlyUsdNote: "About $15/month on yearly billing [confirm]",
      monthlyUsd: "[add monthly price]",
    },
    gstNote: "Prices exclude 18% GST.",
    metaPricingUrl: "https://developers.facebook.com/docs/whatsapp/pricing",
  },
} as const;

export function isTodoValue(value: string): boolean {
  return value.trim().startsWith("[") && value.trim().endsWith("]");
}
