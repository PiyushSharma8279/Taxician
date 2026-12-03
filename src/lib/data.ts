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
  "seo-agentur": { icon: Search, color: "from-brand to-[#049fee]" },
  "social-media-agentur": { icon: Share2, color: "from-[#ff5fa2] to-[#049fee]" },
  "google-ads-agentur": { icon: Target, color: "from-coral to-[#ffb36b]" },
  "webentwicklung-agentur": { icon: CodeXml, color: "from-brand to-[#00d4ff]" },
  "app-entwicklung-agentur": { icon: Smartphone, color: "from-[#00d4ff] to-[#5ee7ff]" },
  "content-writing": { icon: PenTool, color: "from-accent-600 to-[#5ee7ff]" },
  "linkaufbau": { icon: Link2, color: "from-[#ffb36b] to-coral" },
  "google-business-profile-optimierung": { icon: MapPin, color: "from-[#5ee7ff] to-[#00d4ff]" },
} satisfies Record<string, { icon: LucideIcon; color: string }>;
export type ServiceSlug = keyof typeof serviceMeta;
export const serviceSlugs = Object.keys(serviceMeta) as ServiceSlug[];

export const projectMeta = {
  "community-engagement": { gradient: "from-[#0b63e5] via-[#0884ec] to-[#00d4ff]", services: ["social-media-agentur", "content-writing", "google-ads-agentur"] },
  "traffic-management": { gradient: "from-[#ff7a59] via-[#ff9f6b] to-[#ffd36b]", services: ["seo-agentur", "google-ads-agentur", "linkaufbau"] },
  "revenue-growth": { gradient: "from-[#0a1330] via-[#13267a] to-[#0b63e5]", services: ["webentwicklung-agentur", "google-business-profile-optimierung", "google-ads-agentur"] },
} satisfies Record<string, { gradient: string; services: ServiceSlug[] }>;
export type ProjectSlug = keyof typeof projectMeta;
export const projectSlugs = Object.keys(projectMeta) as ProjectSlug[];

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
