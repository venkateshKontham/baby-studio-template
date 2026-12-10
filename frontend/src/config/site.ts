import { publicEnv } from "@/lib/env";
import { normalizeWhatsAppNumber } from "@/lib/whatsapp";

/** Central application configuration. Contact details come from env, never hardcoded. */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "youtube" | "pinterest";
  label: string;
  href: string;
}

const isHttpUrl = (value: string) => /^https:\/\/[^\s]+$/i.test(value);

const socialCandidates: SocialLink[] = [
  { platform: "instagram", label: "Instagram", href: publicEnv.instagramUrl },
  { platform: "facebook", label: "Facebook", href: publicEnv.facebookUrl },
  { platform: "youtube", label: "YouTube", href: publicEnv.youtubeUrl },
  { platform: "pinterest", label: "Pinterest", href: publicEnv.pinterestUrl },
];

export const siteConfig = {
  name: "Baby Studio",
  tagline: "Little Moments, Forever Memories.",
  description:
    "Newborn, baby milestone, cake smash, maternity and family photography. Gentle, safety-first sessions and timeless portraits.",
  url: publicEnv.siteUrl.replace(/\/$/, ""),
  locale: "en_IN",
  /** Shown wherever sample content appears. */
  demoNotice: "Demo content: photographs, prices, reviews and articles are samples for this template.",
  ogImage: { url: "/og-default.jpg", width: 1200, height: 630, alt: "Baby Studio photography" },
} as const;

export const mainNav: NavItem[] = [
  { label: "Gallery", href: "/gallery" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/testimonials" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Photography",
    links: [
      { label: "Newborn", href: "/photography/newborn" },
      { label: "Baby milestones", href: "/photography/milestone" },
      { label: "Cake smash", href: "/photography/cake-smash" },
      { label: "Maternity", href: "/photography/maternity" },
      { label: "Family", href: "/photography/family" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Packages & pricing", href: "/packages" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Journal", href: "/blog" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Book a session", href: "/booking" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
];

export const contactConfig = {
  email: publicEnv.studioEmail,
  phone: publicEnv.studioPhone,
  address: publicEnv.studioAddress,
  hours: publicEnv.studioHours,
  mapsEmbedUrl: publicEnv.mapsEmbedUrl.startsWith("https://www.google.com/maps/embed")
    ? publicEnv.mapsEmbedUrl
    : "",
  /** Normalized WhatsApp number, or null when not configured / invalid. */
  whatsappNumber: normalizeWhatsAppNumber(publicEnv.whatsappNumber),
  social: socialCandidates.filter((link) => isHttpUrl(link.href)),
} as const;
