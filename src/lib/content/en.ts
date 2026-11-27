import type { Content } from "./types";

export const en: Content = {
  langName: "English",
  site: {
    tagline: "Elevate your brand with cutting-edge digital strategies.",
    about:
      "TECH Codence is a platform where you can get digital marketing services — website design, app development, SEO and social media, content writing, blog posting and more — from the comfort of your home, at a minimal price. Start with us and take your business to new heights.",
    metaTitle: "TECH Codence — SEO & Digital Marketing Company in Germany",
    metaDescription:
      "TECH Codence offers affordable digital marketing services: SEO, social media management, PPC, website design, app development, content writing and blog posting.",
  },
  offices: {
    de: { country: "Germany", city: "Hamburg" },
    in: { country: "India", city: "Ghaziabad" },
  },
  nav: { home: "Home", about: "About", services: "Services", portfolio: "Portfolio", pricing: "Pricing", blog: "Blog", contact: "Contact" },

  services: [
    {
      slug: "seo",
      title: "Search Engine Optimisation",
      short: "Raise your visibility on Google and attract high-quality, relevant traffic.",
      description:
        "Search engine optimisation (SEO) is a powerful digital marketing strategy that increases your website's visibility in search engines. Using advanced techniques such as keyword optimisation and strategic link building, SEO lifts your organic rankings and brings high-quality, relevant visitors to your site — helping your business shine online.",
      features: ["Keyword ranking", "Technical SEO", "On-page SEO", "Website growth"],
      deliverables: ["Keyword research", "Technical SEO fixes", "On-page optimisation", "Performance report"],
    },
    {
      slug: "social-media",
      title: "Social Media Management",
      short: "Build meaningful interactions with your audience on every platform.",
      description:
        "Social media management means strategically planning, running and monitoring your brand's presence across social platforms. By building meaningful interactions with your audience, increasing brand awareness and driving quality visitors to your website, effective social media management strengthens customer loyalty and accelerates your growth.",
      features: ["Content planning", "Social media posts", "Community management", "Brand awareness"],
      deliverables: ["Content calendar", "Designed posts", "Audience engagement", "Monthly insights"],
    },
    {
      slug: "ppc",
      title: "PPC Marketing",
      short: "Pay only when someone clicks — and drive highly targeted traffic.",
      description:
        "PPC (pay-per-click) marketing is a dynamic online advertising strategy where you only pay when someone clicks your ad. This cost-efficient approach sends highly targeted traffic to your website, helping you reach key marketing goals such as lead generation and sales with maximum efficiency.",
      features: ["Google Ads", "Social media ads", "Retargeting", "Conversion tracking"],
      deliverables: ["Campaign setup", "Ad copy & creatives", "Bid management", "Performance report"],
    },
    {
      slug: "web-development",
      title: "Website Design & Development",
      short: "Modern, fast websites designed to win customers.",
      description:
        "We design and build modern, responsive websites that look great on every device, load quickly and are ready for search engines from day one — so your website works as hard as you do.",
      features: ["Custom web design", "Responsive layouts", "SEO-ready build", "Website maintenance"],
      deliverables: ["Website design", "Development & launch", "Speed optimisation", "Ongoing maintenance"],
    },
    {
      slug: "app-development",
      title: "App Development",
      short: "Mobile apps that bring your business to your customers' pockets.",
      description:
        "From idea to app store, we design and develop user-friendly mobile applications that help your customers reach you faster and keep coming back.",
      features: ["App UI/UX design", "Android & iOS", "Backend integration", "App store launch"],
      deliverables: ["App design", "Development", "Testing", "Launch & support"],
    },
    {
      slug: "content-writing",
      title: "Content Writing & Blog Posting",
      short: "Content that informs your customers and ranks on Google.",
      description:
        "Well-researched website copy, blog articles and guest posts written for your audience and optimised for search — so every piece of content builds trust and brings in new visitors.",
      features: ["Website content", "Blog articles", "Blog posting", "SEO copywriting"],
      deliverables: ["Content plan", "Written articles", "Blog publishing", "Content optimisation"],
    },
    {
      slug: "link-building",
      title: "Link Building",
      short: "The essential element for your website's authority.",
      description:
        "Link building is far more strategic and advanced with us, because our developers and SEO experts understand how search algorithms evaluate links — and how to earn high-quality links that point to your website.",
      features: ["Strategy first", "Planned execution", "Quality backlinks", "Performance reports"],
      deliverables: ["Link strategy", "Outreach & placements", "Backlink monitoring", "Performance report"],
    },
    {
      slug: "local-seo",
      title: "Google Business Profile",
      short: "Get found by customers searching near you.",
      description:
        "We create and optimise your Google Business Profile so your business appears on Google Maps and local search results — with the right categories, photos, services and posts.",
      features: ["Profile creation", "Profile optimisation", "Local keywords", "Regular posts"],
      deliverables: ["Google Business Profile setup", "Photos & services", "Local SEO", "Monthly posts"],
    },
  ],

  stats: ["Years of experience", "Clients worldwide", "Client reviews", "Countries: Germany, India, USA"],

  process: [
    { title: "Planning", text: "We listen to your goals and plan the digital strategy that fits your business and budget." },
    { title: "Research", text: "We study your market, competitors, keywords and audience to find the best opportunities." },
    { title: "Goal setting", text: "We set clear, measurable targets so you always know what we're working towards." },
    { title: "Final result", text: "We put the strategy into action and report on the results — then keep improving." },
  ],

  whyUs: [
    { title: "Affordable for every business", text: "Start-ups, local businesses and small companies get high-quality digital services at prices that fit a limited budget." },
    { title: "Global reach", text: "We serve clients around the world from our offices in Germany and India." },
    { title: "Complete convenience", text: "Get everything you need — website, app, SEO, social media and content — from home, in one place." },
    { title: "Business growth", text: "Our strategies are built to drive more traffic to your website and help you reach your goals." },
    { title: "Always up to date", text: "Digital algorithms keep changing, so our team keeps developing new strategies and stays ahead of the latest trends." },
  ],

  strategySteps: [
    { title: "Focus on strategy", text: "We study your niche and competitors to decide which links will really move your rankings." },
    { title: "Plan execution", text: "We earn links step by step from relevant, trusted websites — never spammy shortcuts." },
    { title: "Performance report", text: "You get clear reports showing the links we built and how your rankings respond." },
  ],

  testimonials: [
    {
      name: "William Liam",
      role: "Founder",
      service: "Professional SEO service",
      quote:
        "My new website was designed by TECH Codence, and they also look after my SEO. I'm very happy with their services and warmly recommend this company for SEO and website design.",
    },
    {
      name: "Brock Hicks",
      role: "Managing Director",
      service: "Website development",
      quote: "I was looking for someone who could design the website for my company, and I really appreciate how they helped me with the web design.",
    },
  ],

  pricing: [
    {
      name: "Basic Plan",
      desc: "Everything you need to start ranking on Google.",
      features: ["Keyword ranking", "Technical SEO", "Website growth", "On-page SEO", "Website maintenance"],
    },
    {
      name: "Premium Plan",
      desc: "SEO, content and social media for faster growth.",
      features: ["Content creation", "Social media posts", "Search engine optimisation (SEO)", "Website growth", "Website maintenance", "Google Business Profile setup"],
    },
  ],

  faqs: [
    {
      q: "What services does TECH Codence offer?",
      a: "We offer SEO, social media management, PPC marketing, website design and development, app development, content writing, blog posting, link building and Google Business Profile setup.",
    },
    { q: "How long does SEO take to show results?", a: "SEO builds over time. Rankings and traffic usually start to improve after a few months, depending on your website, competition and keywords." },
    { q: "What is PPC marketing?", a: "Pay-per-click is online advertising where you only pay when someone clicks your ad. It's a fast way to bring targeted visitors to your website." },
    { q: "Do you work with small businesses and start-ups?", a: "Yes. Our packages are designed to be affordable, so start-ups, local businesses and small companies can grow online too." },
    { q: "Do you work with clients outside Germany?", a: "Yes. We have offices in Germany and India and work with clients around the world." },
    { q: "How do I get a quote?", a: "Send us a message through the contact form, email info@techcodence.de or call us — we'll prepare an offer for your project." },
  ],

  projects: [
    {
      slug: "community-engagement",
      title: "Community Engagement",
      tags: ["Marketing", "Sales"],
      summary: "Building an engaged online community that turns followers into customers.",
      challenge: "The brand had followers on social media, but little interaction and almost no sales coming from its channels.",
      approach: [
        { title: "Audience research", text: "We found out what the audience cares about and which platforms they really use." },
        { title: "Content plan", text: "A regular posting plan with useful, interactive content instead of pure advertising." },
        { title: "From engagement to sales", text: "Clear calls to action that guide engaged followers to the website and offers." },
      ],
    },
    {
      slug: "traffic-management",
      title: "Traffic Management",
      tags: ["Profit", "Growth"],
      summary: "More of the right visitors — and more profit from every visit.",
      challenge: "The website received visitors, but too few of them were real buyers, so traffic was not turning into profit.",
      approach: [
        { title: "Keyword strategy", text: "We focused on search terms with clear buying intent." },
        { title: "On-page and technical SEO", text: "Faster pages, better structure and content that answers what buyers search for." },
        { title: "Targeted PPC", text: "Paid campaigns for the most valuable keywords while SEO grows." },
      ],
    },
    {
      slug: "revenue-growth",
      title: "Revenue Growth",
      tags: ["Management", "Advertising"],
      summary: "A complete online presence built to grow income month after month.",
      challenge: "The business had an outdated website and no clear plan for digital marketing.",
      approach: [
        { title: "New website", text: "A modern, responsive website designed to turn visitors into enquiries." },
        { title: "Local visibility", text: "A complete Google Business Profile so nearby customers can find the business." },
        { title: "Ongoing advertising", text: "Managed campaigns and regular reports to keep growth on track." },
      ],
    },
  ],

  posts: [
    {
      slug: "seo-in-the-age-of-ai-overviews",
      title: "SEO in the age of AI Overviews: what still works",
      excerpt: "AI answers are eating clicks. Here's how to stay visible, get cited and keep organic traffic growing.",
      category: "SEO",
      readTime: "7 min read",
      author: "TECH Codence Team",
      body: [
        "Search has changed more in the last two years than in the previous decade. AI Overviews and assistant-style answers now sit above the traditional ten blue links for a growing share of queries.",
        "The good news: the fundamentals still matter. Pages that are technically sound, clearly structured and genuinely helpful are exactly what AI systems prefer to quote.",
        "Start by mapping the questions your buyers ask at every stage, then answer each one directly in the first two sentences of a section. Support it with data, examples and schema markup so machines can parse it with confidence.",
        "Finally, build brand mentions beyond your own site. Reviews, podcasts, industry roundups and digital PR all feed the signals that help AI assistants decide who to recommend.",
      ],
    },
    {
      slug: "google-ads-budget-guide",
      title: "How to spend your first €1,000 on Google Ads (without wasting it)",
      excerpt: "A practical, step-by-step framework for launching profitable search campaigns on a small budget.",
      category: "PPC",
      readTime: "9 min read",
      author: "TECH Codence Team",
      body: [
        "Small budgets punish broad targeting. Your first job is to narrow focus: pick one high-intent service, one location and a tight set of exact and phrase match keywords.",
        "Before launch, make sure conversion tracking is firing for calls, forms and WhatsApp clicks. Without it, automated bidding is flying blind.",
        "Spend the first two weeks learning. Add negatives daily, pause keywords that eat spend without converting, and test two landing page headlines.",
        "Once you have 30+ conversions, switch to target CPA bidding and expand gradually — one new ad group at a time.",
      ],
    },
    {
      slug: "local-seo-checklist",
      title: "The local SEO checklist for businesses with several locations",
      excerpt: "Everything you need to rank on Google Maps in every city you serve — in one checklist.",
      category: "Local SEO",
      readTime: "6 min read",
      author: "TECH Codence Team",
      body: [
        "Local rankings come down to three things: relevance, distance and prominence. You can't move your shop, but you can control the other two.",
        "Each location needs its own fully completed Google Business Profile with accurate categories, services, photos and weekly posts.",
        "Build a dedicated landing page per location with unique content, embedded maps, local reviews and LocalBusiness schema.",
        "Ask every happy customer for a review and respond to all of them — positive or negative — within 48 hours.",
      ],
    },
    {
      slug: "core-web-vitals-conversions",
      title: "Why a faster website is your cheapest conversion win",
      excerpt: "Shaving a second off load time can lift conversions more than a redesign. Here's where to start.",
      category: "Web Design",
      readTime: "5 min read",
      author: "TECH Codence Team",
      body: [
        "Every extra second of load time costs you visitors, and visitors who wait are less likely to buy.",
        "Begin with images: serve modern formats, size them correctly and lazy-load anything below the fold.",
        "Next, audit third-party scripts. Chat widgets, heatmaps and old tracking pixels often add seconds of blocking time.",
        "Finally, move to a modern framework or a well-tuned host with edge caching. The compound effect on SEO and conversions is significant.",
      ],
    },
  ],

  marqueeWords: ["SEO", "Social Media", "PPC Marketing", "Web Design", "App Development", "Content Writing", "Blog Posting", "Link Building", "Online Marketing", "Real-time Analytics"],

  highlights: [
    { k: "Link generation", v: "Link building" },
    { k: "Marketing", v: "Online marketing" },
    { k: "PPC", v: "Pay per click" },
    { k: "Social", v: "Social media marketing" },
    { k: "Analytics", v: "Real-time analytics" },
  ],

  ui: {
    home: "Home",
    learnMore: "Learn more",
    topBar: { seoCheck: "Check your website's SEO score —", free: "free" },
    header: {
      auditEyebrow: "Free SEO check",
      auditTitle: "Find out how well your website ranks.",
      auditLink: "Check my website",
      cta: "Let's Talk",
      mobileCta: "Get a free quote",
      allServices: "All services",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchTo: "Auf Deutsch ansehen",
    },
    footer: {
      newsletterTitle: ["Get", "subscribed!"],
      newsletterText: "Digital marketing tips and news from TECH Codence, straight to your inbox.",
      company: "Company",
      ourServices: "Our Services",
      office: "{country} Office",
      copyright: "Copyright © 2026 TECH Codence. All rights reserved.",
      terms: "Terms & Conditions",
      privacy: "Privacy Policy",
      contact: "Contact us",
    },
    newsletter: { placeholder: "Your email address", label: "Email address", subscribe: "Subscribe", subscribed: "Subscribed" },
    floating: { backToTop: "Back to top", whatsapp: "Chat on WhatsApp" },
    hero: {
      badge: "based on 1,258 reviews",
      slides: [
        {
          eyebrow: "Grow your business with us",
          title: ["Elevate your brand.", "Grow your business."],
          text: "TECH Codence Technologies is your one-stop destination for all marketing solutions — with over 10 years of experience and innovative strategies for clients around the world.",
          metric: "Organic traffic",
        },
        {
          eyebrow: "SEO · Social Media · PPC",
          title: ["Boost your organic traffic,", "strengthen your presence."],
          text: "Increase organic traffic and strengthen your online presence for unmatched business growth — with SEO, social media management and PPC marketing.",
          metric: "Return on ad spend",
        },
        {
          eyebrow: "Web Design & App Development",
          title: ["Websites and apps that", "take you to new heights."],
          text: "Website design, app development, content writing, blog posting and more — from the comfort of your home, at very competitive prices.",
          metric: "Conversion rate",
        },
      ],
      primary: "Get in touch",
      secondary: "Explore services",
      sample: "Sample dashboard",
      growing: "Growing",
      stats: ["Keywords", "Leads", "Visitors"],
      cardQuery: "“seo agency hamburg”",
      cardRanked: "Ranked #1 on Google",
      cardLeads: "New leads this week",
      showSlide: "Show slide",
    },
    about: {
      eyebrow: "About us",
      title: ["Accelerate your growth with", "powerful data-driven marketing"],
      text:
        "At TECH Codence Technologies, our talented team keeps developing innovative strategies and stays one step ahead of the latest technology trends — because digital algorithms never stop changing. We offer a full range of services, including web design, app development, social media management, SEO, blog posting and more, all at very competitive prices.",
      points: [
        "Innovative, data-driven strategies",
        "Always ahead of the latest trends",
        "Web design & app development",
        "SEO, social media & PPC",
        "Content writing & blog posting",
        "Very competitive prices",
      ],
      chartLabel: "Monthly sessions",
      ratingLabel: "based on 1,258 reviews",
      clientsCard: "Trusted by 100+ clients worldwide",
      countries: "Germany · India · USA",
      years: ["Years of", "experience"],
      more: "More about us",
    },
    services: { eyebrow: "Our services", title: ["Boost organic traffic and", "strengthen your online presence"], viewAll: "View all services" },
    audit: {
      badge: "Free SEO score check",
      title: ["Check your website's SEO —", "score for free!"],
      text: "Enter your website and email address. We'll check your website's SEO and send you the results — free of charge.",
      websiteLabel: "Website",
      emailLabel: "Email",
      submit: "Check now",
      doneTitle: "Your request is on its way!",
      doneText: "We'll check {url} and send the results to your inbox.",
      yourWebsite: "your website",
    },
    strategy: {
      eyebrow: "Link building",
      title: ["The", "essential element", "for your website"],
      text: "Link building is much more strategic and advanced with us, because our developers and SEO experts understand how search algorithms evaluate links — and how to earn quality links to your website.",
      chips: ["Relevant websites", "No spammy shortcuts", "Clear reporting"],
      trackerLabel: "Rank tracker",
      trackerTitle: "Keyword positions",
      example: "Example",
      keywords: ["seo agency hamburg", "website design company", "google ads agency", "social media marketing"],
      details: "Service details",
    },
    process: {
      eyebrow: "Workflow",
      title: ["Our", "work process"],
      text: "We listen to our clients' goals, develop specific digital strategies and put digital solutions in place to help them reach those goals.",
    },
    whyUs: {
      eyebrow: "Why choose us",
      title: ["Take your business to", "new heights"],
      text: "Start-ups, local businesses and small companies often face the biggest hurdle online: a limited budget. With TECH Codence you get affordable, high-quality offers for all your digital needs — making it easier than ever to succeed online.",
      cta: "Start your project",
      clients: ["clients", "worldwide"],
    },
    portfolio: {
      eyebrow: "Past projects",
      title: ["Our featured", "projects"],
      text: "We listen to our clients' goals, develop specific digital strategies and use digital solutions to help them achieve them.",
      all: "All",
      project: "project",
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: ["What clients", "say about us"],
      stats: ["Average rating", "Reviews", "Clients worldwide", "Years of experience"],
      prev: "Previous",
      next: "Next",
      show: "Show testimonial from",
    },
    pricing: {
      eyebrow: "Our packages",
      title: ["Choose our", "best plans"],
      text: "Affordable packages for start-ups, local businesses and growing companies.",
      popular: "Most popular",
      perMonth: "/ monthly",
      save: "Save {n}%",
      buy: "Buy now",
      custom: "Need something custom?",
      customLink: "Contact us for a personal offer",
    },
    tools: { heading: "Everything your business needs online" },
    faq: {
      eyebrow: "FAQs",
      title: ["Questions? We've got", "answers."],
      text: "Everything you need to know before we start working together.",
      stillTitle: "Still have questions?",
      stillText: "Our team is happy to help — just get in touch.",
      ask: "Ask us anything",
    },
    blog: {
      eyebrow: "Insights",
      title: ["Our latest", "articles"],
      readBlog: "Read the blog",
      wantTitle: "Want this done for you?",
      wantText: "Our team can implement every step of this guide.",
      cta: "Talk to an expert",
      keepReading: "Keep reading",
      quote: "Digital algorithms keep changing — the businesses that keep learning and adapting are the ones that stay ahead.",
    },
    cta: {
      title: "Ready to take your business to new heights?",
      text: "Tell us about your goals and get an offer for your project. Contact us today — we're happy to help.",
      button: "Get a free quote",
      orCall: "or call",
    },
    contactForm: {
      title: "Tell us about your project",
      required: "Fields marked * are required.",
      name: "Full name *",
      email: "Email *",
      phone: "Phone number",
      website: "Website URL",
      needHelp: "What do you need help with?",
      budget: "Monthly budget",
      budgets: ["< €500", "€500 – 1,000", "€1,000 – 3,000", "€3,000+"],
      message: "Tell us about your goals...",
      send: "Send message",
      doneTitle: "Thanks — message received!",
      doneText: "Our team will get back to you as soon as possible.",
    },
    contactPage: { office: "office", emailUs: "Email us", usa: "USA" },
    serviceDetail: {
      included: "What's included",
      whatYouGet: "What you get",
      allServices: "All services",
      getEyebrow: "Get an offer",
      getTitle: "Not sure where to start?",
      getText: "Tell us about your project and we'll send you an offer for {service}.",
      contact: "Contact us",
    },
    projectDetail: {
      challenge: "The challenge",
      approach: "Our approach",
      servicesUsed: "Services used",
      wantTitle: "Want a project like this?",
      wantText: "Tell us your goals and get an offer for your business.",
      more: "More projects",
    },
    legal: { onThisPage: "On this page", updated: "Last updated", questions: "Questions?", emailUs: "Email us at", orWrite: "or write to" },
    notFound: { title: "This page fell off page one.", text: "The page you're looking for doesn't exist or has moved.", back: "Back to home" },
    errors: { generic: "Something went wrong. Please try again.", network: "Network error. Please check your connection and try again." },
  },

  pages: {
    about: {
      metaTitle: "About Us",
      metaDescription: "TECH Codence Technologies: over 10 years of digital marketing experience, serving 100+ clients worldwide from Germany and India.",
      title: "Grow your business with",
      highlight: "data-driven marketing",
      text: "TECH Codence Technologies is your one-stop destination for all marketing solutions — trusted by more than 100 clients around the world.",
      values: [
        { title: "Our mission", text: "Give start-ups, local businesses and small companies affordable access to high-quality digital marketing." },
        { title: "Our vision", text: "Help every business succeed online — wherever it is in the world." },
        { title: "Our values", text: "Listening to our clients, staying ahead of new trends and delivering innovative strategies that achieve results." },
      ],
    },
    services: {
      metaTitle: "Services",
      metaDescription: "SEO, social media management, PPC marketing, website design, app development, content writing and link building.",
      title: "Everything you need to",
      highlight: "grow online",
      text: "Website design, app development, SEO, social media, content writing, blog posting and more — all in one place, at competitive prices.",
    },
    pricing: {
      metaTitle: "Pricing",
      metaDescription: "TECH Codence SEO and digital marketing packages: Basic Plan from €173 per month and Premium Plan from €519 per month.",
      title: "Our",
      highlight: "packages",
      text: "Affordable SEO and digital marketing packages for every business size.",
    },
    portfolio: {
      metaTitle: "Portfolio",
      metaDescription: "Featured projects by TECH Codence: community engagement, traffic management and revenue growth.",
      title: "Our featured",
      highlight: "projects",
      text: "We listen to our clients' goals, develop specific digital strategies and put digital solutions in place to help them reach those goals.",
    },
    blog: {
      metaTitle: "Blog",
      metaDescription: "Marketing and development blogs from TECH Codence: SEO, PPC, social media and web design.",
      title: "Latest from the",
      highlight: "TECH Codence blog",
      text: "Marketing and development tips on SEO, PPC, social media and web design.",
    },
    contact: {
      metaTitle: "Contact",
      metaDescription: "Contact TECH Codence in Hamburg or Ghaziabad for SEO, social media, PPC, web and app development.",
      title: "Contact",
      highlight: "us",
      text: "Have a question or need a quote? Write to us or call one of our offices — we're happy to help.",
    },
  },

  legal: {
    updated: "November 2026",
    privacy: {
      metaTitle: "Privacy Policy",
      metaDescription: "How TECH Codence collects, uses and protects your personal information.",
      title: "Privacy Policy",
      intro:
        "This policy explains what information TECH Codence Technologies collects when you visit our website or work with us, how we use it, and the choices you have. We keep it short and in plain language.",
      sections: [
        {
          title: "Information we collect",
          body: [
            "Details you give us: your name, email, phone number, company, website and anything you write in our contact, audit or newsletter forms.",
            "Usage data: pages you visit, the device and browser you use, and how you arrived on our site, collected through cookies and analytics tools.",
          ],
        },
        {
          title: "How we use it",
          body: [
            "To reply to enquiries, prepare audits and proposals, deliver services you've hired us for, and send the newsletter if you subscribed.",
            "To understand how our website is used so we can improve it. We never sell your personal information.",
          ],
        },
        {
          title: "Cookies and analytics",
          body: [
            "We use essential cookies to make the site work and analytics cookies (such as Google Analytics) to measure traffic. You can block or delete cookies in your browser settings at any time.",
          ],
        },
        {
          title: "Sharing with third parties",
          body: [
            "We share data only with service providers who help us run the business — for example email, hosting, CRM and analytics tools — and only as much as they need to do their job.",
            "We may disclose information if required by law or to protect our rights.",
          ],
        },
        {
          title: "Data retention and security",
          body: [
            "We keep personal data only as long as needed for the purpose it was collected for, or as long as legal retention periods require. We use reasonable technical and organisational measures to protect it.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You can ask us to access, correct or delete your personal information, or to stop sending you marketing emails, by contacting us. Every newsletter also includes an unsubscribe link.",
          ],
        },
        { title: "Changes to this policy", body: ["We may update this policy from time to time. The date at the top of this page shows when it last changed."] },
      ],
    },
    terms: {
      metaTitle: "Terms & Conditions",
      metaDescription: "The terms that apply when you use TECH Codence's website and services.",
      title: "Terms & Conditions",
      intro:
        "These terms apply to your use of the TECH Codence website and to the marketing services we provide. Specific engagements are also covered by a signed proposal or statement of work, which takes priority if the two differ.",
      sections: [
        {
          title: "Using our website",
          body: ["You may browse and share content from our website for personal and non-commercial use. Please don't copy, resell or misuse it, or try to disrupt how it works."],
        },
        {
          title: "Our services",
          body: [
            "The scope, deliverables, timelines and fees for each engagement are set out in your proposal. We'll deliver the work with reasonable skill and care and keep you informed of progress.",
            "Marketing results depend on many factors outside our control, such as search engine algorithms, ad platform policies and market conditions, so we don't guarantee specific rankings or revenue.",
          ],
        },
        {
          title: "Fees and payment",
          body: [
            "Prices, billing intervals and payment terms are stated in your package or offer. Ad spend is paid directly to the ad platforms unless agreed otherwise.",
            "Notice periods and cancellation terms are set out in your offer or contract.",
          ],
        },
        {
          title: "Your responsibilities",
          body: ["You agree to give us timely access to the accounts, information and approvals we need, and confirm you have the rights to any content or materials you supply."],
        },
        {
          title: "Intellectual property",
          body: [
            "Once fees are paid, you own the final deliverables we create for you. We keep ownership of our internal tools, templates and methods, and may show non-confidential work in our portfolio unless you ask us not to.",
          ],
        },
        { title: "Limitation of liability", body: ["Our liability is governed by the statutory provisions and by the terms of your individual contract."] },
        { title: "Governing law", body: ["These terms are governed by the laws of the Federal Republic of Germany."] },
      ],
    },
  },
};
