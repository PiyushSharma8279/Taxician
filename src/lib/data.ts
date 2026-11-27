import {
  Search,
  TrendingUp,
  Share2,
  PenTool,
  CodeXml,
  Smartphone,
  Link2,
  MapPin,
  Target,
  Rocket,
  Globe2,
  Wallet,
  Home,
  Lightbulb,
  BarChart3,
  Telescope,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Language-neutral data. All text lives in src/lib/content/{de,en}.ts  */
/* ------------------------------------------------------------------ */

export const site = {
  name: "TECH Codence",
  legalName: "TECH Codence Technologies",
  url: "https://www.techcodence.de",
  phone: "+49 1781094271",
  email: "info@techcodence.de",
  usaPhone: "+1 646-585-3985",
  whatsapp: "491781094271",
};

export const offices = [
  { key: "de", address: "Barnerstraße 25, 22765 Hamburg", phone: "+49 1781094271" },
  { key: "in", address: "B-92, Sahibabad, Ghaziabad, 201005, U.P.", phone: "+91 76699 91957" },
] as const;
export type OfficeKey = (typeof offices)[number]["key"];

export const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

export const serviceMeta = {
  seo: { icon: Search, color: "from-brand to-[#a77bff]" },
  "social-media": { icon: Share2, color: "from-[#ff5fa2] to-[#a77bff]" },
  ppc: { icon: Target, color: "from-coral to-[#ffb36b]" },
  "web-development": { icon: CodeXml, color: "from-brand to-[#3ec7ff]" },
  "app-development": { icon: Smartphone, color: "from-[#3ec7ff] to-[#7cf0c5]" },
  "content-writing": { icon: PenTool, color: "from-lime-600 to-[#7cf0c5]" },
  "link-building": { icon: Link2, color: "from-[#ffb36b] to-coral" },
  "local-seo": { icon: MapPin, color: "from-[#7cf0c5] to-[#3ec7ff]" },
} satisfies Record<string, { icon: LucideIcon; color: string }>;
export type ServiceSlug = keyof typeof serviceMeta;
export const serviceSlugs = Object.keys(serviceMeta) as ServiceSlug[];

export const projectMeta = {
  "community-engagement": { gradient: "from-[#6c47ff] via-[#8a6bff] to-[#3ec7ff]", services: ["social-media", "content-writing", "ppc"] },
  "traffic-management": { gradient: "from-[#ff7a59] via-[#ff9f6b] to-[#ffd36b]", services: ["seo", "ppc", "link-building"] },
  "revenue-growth": { gradient: "from-[#0a0a1f] via-[#28286a] to-[#6c47ff]", services: ["web-development", "local-seo", "ppc"] },
} satisfies Record<string, { gradient: string; services: ServiceSlug[] }>;
export type ProjectSlug = keyof typeof projectMeta;
export const projectSlugs = Object.keys(projectMeta) as ProjectSlug[];

export const postMeta = {
  "seo-in-the-age-of-ai-overviews": { gradient: "from-[#6c47ff] to-[#3ec7ff]", date: "2026-11-18" },
  "google-ads-budget-guide": { gradient: "from-coral to-[#ffd36b]", date: "2026-11-06" },
  "local-seo-checklist": { gradient: "from-lime-600 to-[#7cf0c5]", date: "2026-10-22" },
  "core-web-vitals-conversions": { gradient: "from-[#0a0a1f] to-brand", date: "2026-10-09" },
} satisfies Record<string, { gradient: string; date: string }>;
export type PostSlug = keyof typeof postMeta;
export const postSlugs = Object.keys(postMeta) as PostSlug[];

export const processIcons: LucideIcon[] = [Lightbulb, Telescope, Target, Rocket];
export const whyUsIcons: LucideIcon[] = [Wallet, Globe2, Home, TrendingUp, BarChart3];

export const pricingMeta = [
  { monthly: 173, save: 25, popular: false },
  { monthly: 519, save: 35, popular: true },
];

export const statValues = [
  { value: 10, suffix: "+" },
  { value: 100, suffix: "+" },
  { value: 1258, suffix: "" },
  { value: 3, suffix: "" },
];
