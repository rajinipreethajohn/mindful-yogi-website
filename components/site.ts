// Shared links and facts, kept in one place so every page stays consistent.
// Only details already published on the approved site are listed here.

export const WORKSHOP_FORM_URL = "https://forms.gle/UvBHKtbELVdMuCZr6";
export const WORKSHOP_FLYER = "/jan-2027-workshop.png";
// The announcement bar hides itself once the session has finished.
export const WORKSHOP_ENDS_AT = "2027-01-14T09:30:00+08:00";

export const ENQUIRY_EMAIL = "hello.mindfulyogi@gmail.com";
export const YOUTUBE_URL = "https://www.youtube.com/@MindfulYogiOfficial";
export const KL_CITY_GUIDE_URL = "https://klcityguide.it.com/";

export function enquiryHref(subject?: string) {
  return subject
    ? `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${ENQUIRY_EMAIL}`;
}

export const navItems = [
  { key: "about", label: "About", href: "/about" },
  { key: "practice", label: "Practice", href: "/practice" },
  { key: "philosophy", label: "Philosophy", href: "/philosophy" },
  { key: "breath", label: "Breath & Meditation", href: "/breath-and-meditation" },
  { key: "work", label: "Work With Me", href: "/programmes" },
] as const;

export type NavKey = (typeof navItems)[number]["key"] | "home";
