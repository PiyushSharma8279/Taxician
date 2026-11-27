import type { OfficeKey, PostSlug, ProjectSlug, ServiceSlug } from "@/lib/data";

/** A heading with a highlighted (gradient) part: [before, highlight, after?]. */
export type HL = [string, string, string?];
type TT = { title: string; text: string };
type PageText = { metaTitle: string; metaDescription: string; title: string; highlight?: string; text: string };

export type ServiceText = {
  slug: ServiceSlug;
  title: string;
  short: string;
  description: string;
  features: string[];
  deliverables: string[];
};

export type ProjectText = {
  slug: ProjectSlug;
  title: string;
  tags: string[];
  summary: string;
  challenge: string;
  approach: TT[];
};

export type PostText = {
  slug: PostSlug;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  body: string[];
};

export type LegalDoc = { metaTitle: string; metaDescription: string; title: string; intro: string; sections: { title: string; body: string[] }[] };

export type Content = {
  langName: string;
  site: { tagline: string; about: string; metaTitle: string; metaDescription: string };
  offices: Record<OfficeKey, { country: string; city: string }>;
  nav: { home: string; about: string; services: string; portfolio: string; pricing: string; blog: string; contact: string };
  services: ServiceText[];
  stats: string[];
  process: TT[];
  whyUs: TT[];
  strategySteps: TT[];
  testimonials: { name: string; role: string; service: string; quote: string }[];
  pricing: { name: string; desc: string; features: string[] }[];
  faqs: { q: string; a: string }[];
  projects: ProjectText[];
  posts: PostText[];
  marqueeWords: string[];
  highlights: { k: string; v: string }[];

  ui: {
    home: string;
    learnMore: string;
    topBar: { seoCheck: string; free: string };
    header: {
      auditEyebrow: string;
      auditTitle: string;
      auditLink: string;
      cta: string;
      mobileCta: string;
      allServices: string;
      openMenu: string;
      closeMenu: string;
      switchTo: string;
    };
    footer: {
      newsletterTitle: HL;
      newsletterText: string;
      company: string;
      ourServices: string;
      office: string;
      copyright: string;
      terms: string;
      privacy: string;
      contact: string;
    };
    newsletter: { placeholder: string; label: string; subscribe: string; subscribed: string };
    floating: { backToTop: string; whatsapp: string };
    hero: {
      badge: string;
      slides: { eyebrow: string; title: [string, string]; text: string; metric: string }[];
      primary: string;
      secondary: string;
      sample: string;
      growing: string;
      stats: [string, string, string];
      cardQuery: string;
      cardRanked: string;
      cardLeads: string;
      showSlide: string;
    };
    about: {
      eyebrow: string;
      title: HL;
      text: string;
      points: string[];
      chartLabel: string;
      ratingLabel: string;
      clientsCard: string;
      countries: string;
      years: [string, string];
      more: string;
    };
    services: { eyebrow: string; title: HL; viewAll: string };
    audit: {
      badge: string;
      title: HL;
      text: string;
      websiteLabel: string;
      emailLabel: string;
      submit: string;
      doneTitle: string;
      doneText: string;
      yourWebsite: string;
    };
    strategy: {
      eyebrow: string;
      title: HL;
      text: string;
      chips: [string, string, string];
      trackerLabel: string;
      trackerTitle: string;
      example: string;
      keywords: string[];
      details: string;
    };
    process: { eyebrow: string; title: HL; text: string };
    whyUs: { eyebrow: string; title: HL; text: string; cta: string; clients: [string, string] };
    portfolio: { eyebrow: string; title: HL; text: string; all: string; project: string };
    testimonials: { eyebrow: string; title: HL; stats: [string, string, string, string]; prev: string; next: string; show: string };
    pricing: { eyebrow: string; title: HL; text: string; popular: string; perMonth: string; save: string; buy: string; custom: string; customLink: string };
    tools: { heading: string };
    faq: { eyebrow: string; title: HL; text: string; stillTitle: string; stillText: string; ask: string };
    blog: { eyebrow: string; title: HL; readBlog: string; wantTitle: string; wantText: string; cta: string; keepReading: string; quote: string };
    cta: { title: string; text: string; button: string; orCall: string };
    contactForm: {
      title: string;
      required: string;
      name: string;
      email: string;
      phone: string;
      website: string;
      needHelp: string;
      budget: string;
      budgets: [string, string, string, string];
      message: string;
      send: string;
      doneTitle: string;
      doneText: string;
    };
    contactPage: { office: string; emailUs: string; usa: string };
    serviceDetail: { included: string; whatYouGet: string; allServices: string; getEyebrow: string; getTitle: string; getText: string; contact: string };
    projectDetail: { challenge: string; approach: string; servicesUsed: string; wantTitle: string; wantText: string; more: string };
    legal: { onThisPage: string; updated: string; questions: string; emailUs: string; orWrite: string };
    notFound: { title: string; text: string; back: string };
    errors: { generic: string; network: string };
  };

  pages: {
    about: PageText & { values: TT[] };
    services: PageText;
    pricing: PageText;
    portfolio: PageText;
    blog: PageText;
    contact: PageText;
  };
  legal: { updated: string; privacy: LegalDoc; terms: LegalDoc };
};
