const rawPhone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919789569580").trim().replace(/[ ()-]/g, "").replace(/^\+/, "") || "";
const phone = /^[1-9]\d{9,14}$/.test(rawPhone) ? rawPhone : "";
const handle = (process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/_babis_fashion").trim().match(/^https:\/\/(?:www\.)?instagram\.com\/([\w.]{1,30})\/?$/i)?.[1];
const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const url = origin ? new URL(origin).origin : "http://localhost:3000";
const live = process.env.NEXT_PUBLIC_LAUNCH_APPROVED === "true" && url.startsWith("https://") && Boolean(phone);

export const siteConfig = {
  name: "Babi’s Fashion",
  shortName: "Babi’s",
  domain: new URL(url).hostname,
  url,
  live,
  tagline: "Fashion for every version of you.",
  description:
    "Babi’s Fashion brings together contemporary Western wear and timeless Indian traditional wear — curated for individuality, confidence, and effortless elegance.",
  announcement: phone ? "Order anytime on WhatsApp" : "Discover Your Signature Style",
  currency: "INR",
  currencySymbol: "₹",
  locale: "en-IN",
  whatsappNumber: phone,
  whatsappDisplay: phone ? "+" + phone : "",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
  instagramUrl: handle ? "https://www.instagram.com/" + handle : "",
  instagramHandle: handle ? "@" + handle : "",
  businessHours: process.env.NEXT_PUBLIC_BUSINESS_HOURS?.trim() || "",
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  categoryDropdown: [
    { label: "All Collections", href: "/categories" },
    { label: "Western Wear", href: "/categories?category=western" },
    { label: "Traditional Wear", href: "/categories?category=traditional" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
