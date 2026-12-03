import type { Lang } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/data";

/* Service page content taken over from the previous website. */

type Item = { title: string; text: string };
export type Plan = { name: string; price: string; unit: string; popular?: boolean; features: string[] };
export type ServiceExtra = {
  headline: string;
  blocks: Item[];
  faqs: { q: string; a: string }[];
  plans?: Plan[];
};

export const serviceExtra: Partial<Record<ServiceSlug, Record<Lang, ServiceExtra>>> = {
  "seo-agentur": {
    de: {
      headline: "Intelligente SEO, die Traffic, Leads und Verkäufe generiert",
      blocks: [
        { title: "Linkaufbau", text: "Linkaufbau ist eine wirkungsvolle Strategie, die Ihre Website an die Spitze der Suchmaschinenergebnisse bringen kann. Ohne hochwertige Backlinks ist es schwer, sich abzuheben. Unsere Experten entwickeln innovative Linkbuilding-Strategien und nutzen eine robuste Datenbank mit wirksamen Backlinks." },
        { title: "Website-Wachstum", text: "SEO kombiniert strategische Keywords, überzeugenden Content und hochwertige Backlinks, um die Position Ihrer Website zu verbessern. Mit starker SEO hebt sich Ihre Website ab, zieht mehr Besucher an und erreicht ihr volles Potenzial." },
        { title: "Online-Marketing", text: "Um die Nase vorn zu behalten, brauchen Sie eine kluge Strategie und aktuelles Wissen über Trends, Algorithmen und Suchmaschinen-Updates. So sticht Ihr Unternehmen in der digitalen Welt hervor." },
        { title: "High-End-Strategien und -Analysen", text: "Analyse ist im Online-Marketing entscheidend, denn viele Wettbewerber stehen seit Jahren in den Rankings. Strategien müssen vorausschauend geplant werden, da SEO über einen längeren Zeitraum wirkt." },
        { title: "Kompetentes Team", text: "Unsere Autoren, SEO-Experten und weiteren Teammitglieder bringen jahrelange Erfahrung mit, um Ihre Website mit erstklassigen Fähigkeiten nach vorne zu bringen." },
        { title: "Sichtbarkeit und Ranking", text: "SEO macht Ihre Website in Suchmaschinen sichtbar, verbessert das Ranking, erreicht Ihre Zielgruppe und generiert organischen Traffic." },
      ],
      faqs: [
        { q: "Was ist SEO?", a: "SEO steht für Suchmaschinenoptimierung. Mit verschiedenen Techniken und Strategien wird eine Website bei Google, Bing und Yahoo sichtbarer. Ziel ist mehr organischer (kostenloser) Traffic und ein besseres Ranking." },
        { q: "Warum ist SEO wichtig?", a: "SEO baut auf natürliche Weise Traffic auf. Ein höheres Ranking bringt mehr Sichtbarkeit, Glaubwürdigkeit und potenzielle Kunden." },
        { q: "Wie lange dauert es, Ergebnisse von SEO zu sehen?", a: "SEO ist eine langfristige Strategie. Der Zeitrahmen hängt von Wettbewerb, Alter der Website und Qualität der Maßnahmen ab. Oft dauert es mehrere Monate bis zu deutlichen Verbesserungen." },
        { q: "Wie kann ich den Erfolg meiner SEO-Bemühungen messen?", a: "Über Kennzahlen wie organischen Traffic, Keyword-Rankings, Konversionsraten und Nutzerinteraktion – zum Beispiel mit Google Analytics und der Google Search Console." },
      ],
      plans: [
        { name: "Bronze", price: "€259", unit: "/ Monat", features: ["Den Verkehr erhöhen", "SEO-Optimierung", "Wöchentliche Berichterstattung", "Mindestlieferzeit 6 Monate"] },
        { name: "Silver", price: "€432", unit: "/ Monat", popular: true, features: ["Website-Traffic", "SEO-Optimierung", "Inhaltserstellung", "Mindestlieferzeit 6 Monate"] },
        { name: "Gold", price: "€865", unit: "/ Monat", features: ["Wettbewerbsanalyse", "Inhaltserstellung", "Website-Wartung", "Lokales SEO-Wachstum", "Mindestlieferzeit 6 Monate"] },
      ],
    },
    en: {
      headline: "Smart SEO that generates traffic, leads and sales",
      blocks: [
        { title: "Link building", text: "Link building is a powerful strategy that can take your website to the top of search results. Without quality backlinks it is hard to stand out. Our experts build innovative link strategies and use a strong database of effective backlinks." },
        { title: "Website growth", text: "SEO combines strategic keywords, convincing content and quality backlinks to improve your position. Strong SEO makes your site stand out, attracts more visitors and unlocks its full potential." },
        { title: "Online marketing", text: "Staying ahead takes a smart strategy and current knowledge of trends, algorithms and search engine updates, so your business stands out online." },
        { title: "High-end strategy and analytics", text: "Analysis is essential because many competitors have held rankings for years. Strategies must be planned ahead, as SEO delivers results over a longer period." },
        { title: "A skilled team", text: "Our writers, SEO experts and team members bring years of experience to push your website forward." },
        { title: "Visibility and ranking", text: "SEO makes your website visible, improves its ranking, reaches your audience and generates organic traffic." },
      ],
      faqs: [
        { q: "What is SEO?", a: "SEO stands for search engine optimisation: techniques and strategies that make a website more visible on Google, Bing and Yahoo, to gain organic (free) traffic and rank higher." },
        { q: "Why is SEO important?", a: "SEO builds traffic naturally. Ranking higher brings more visibility, credibility and potential customers." },
        { q: "How long until I see results?", a: "SEO is a long-term strategy. Timing depends on competition, the age of the site and the quality of the work. It often takes several months to see significant improvements." },
        { q: "How do I measure success?", a: "Through organic traffic, keyword rankings, conversion rates and engagement, for example with Google Analytics and Google Search Console." },
      ],
      plans: [
        { name: "Bronze", price: "€259", unit: "/ month", features: ["Increase traffic", "SEO optimisation", "Weekly reporting", "Minimum delivery period 6 months"] },
        { name: "Silver", price: "€432", unit: "/ month", popular: true, features: ["Website traffic", "SEO optimisation", "Content creation", "Minimum delivery period 6 months"] },
        { name: "Gold", price: "€865", unit: "/ month", features: ["Competitor analysis", "Content creation", "Website maintenance", "Local SEO growth", "Minimum delivery period 6 months"] },
      ],
    },
  },

  "social-media-agentur": {
    de: {
      headline: "Mehr Umsatz, Kunden und Sichtbarkeit mit unserem Social Media Marketing",
      blocks: [
        { title: "Kampagnenziele festlegen", text: "Mehr Markenbekanntheit, Sichtbarkeit und Traffic: Die Ziele müssen klar definiert sein. Wir legen die Ziele fest, die am besten zu Ihrem Unternehmen passen." },
        { title: "Plattformen auswählen", text: "Welche Plattform eignet sich am besten für den Austausch mit Ihrem Publikum? Unsere Experten beraten Sie mit jahrelanger Erfahrung und Recherche." },
        { title: "Werbemittel und Markentexte", text: "Passend zu Kampagne, Zielgruppe und Plattform entstehen Anzeigendesign, Markentext oder Video, mit denen Sie sich vom Wettbewerb abheben." },
        { title: "Landingpages und Anzeigen", text: "Wir erstellen Landingpages, die zum Anzeigentext passen und einen klaren Call-to-Action enthalten, starten die Anzeigen und überwachen die Ergebnisse." },
        { title: "Gezielteres Ad-Targeting", text: "Wir bauen Kampagnen für Ihr Unternehmen auf und gewinnen daraus Erkenntnisse darüber, was noch fehlt." },
        { title: "End-to-End-Unterstützung", text: "Mehr Kunden bedeuten mehr Umsatz: Wir begleiten Sie mit globaler Reichweite von Anfang bis Ende." },
      ],
      faqs: [
        { q: "Warum ist Social Media Marketing wichtig?", a: "Es schafft Markenbekanntheit, präsentiert Ihr Unternehmen der Zielgruppe und bindet Kunden. Ohne diesen Kanal verlieren Sie online Geschäft." },
        { q: "Welche Vorteile hat Social Media Marketing?", a: "Markenbekanntheit, gezielte Werbung, Kundenbindung, Kosteneffizienz, Analyse-Einblicke, Website-Traffic und Wettbewerbsvorteile." },
        { q: "Welche Arten von Social Media Marketing gibt es?", a: "Zum Beispiel Content-Marketing, Influencer-Marketing, Social-Media-Werbung und Community-Management." },
      ],
      plans: [
        { name: "Standard Plan", price: "€519", unit: "/ Monat", features: ["Social-Media-Management", "Social-Media-Beiträge", "Follower erhöhen", "Social-Media-Optimierung", "Website-Wartung"] },
        { name: "Premium Plan", price: "€865", unit: "/ Monat", popular: true, features: ["Social-Media-Management", "Social-Media-Beiträge", "Marken-ORM stärken", "Social-Media-Optimierung", "Social-Media-Anzeigen", "Website-Wartung"] },
      ],
    },
    en: {
      headline: "More sales, customers and visibility with our social media marketing",
      blocks: [
        { title: "Set campaign goals", text: "Awareness, visibility and traffic: goals need to be clear. We set the goals that suit your business best." },
        { title: "Choose the platforms", text: "Which platform is best for talking to your audience? Our experts advise you with years of experience and research." },
        { title: "Creatives and brand copy", text: "Ad design, brand copy or video matched to campaign, audience and platform, so you stand out from competitors." },
        { title: "Landing pages and ads", text: "We build landing pages that match the ad copy with a clear call to action, launch the ads and monitor results." },
        { title: "Sharper ad targeting", text: "We build campaigns for your business and learn from them what is still missing." },
        { title: "End-to-end support", text: "More customers mean more revenue: we support you from start to finish with global reach." },
      ],
      faqs: [
        { q: "Why is social media marketing important?", a: "It builds awareness, puts your business in front of your audience and keeps customers engaged. Without it you lose business online." },
        { q: "What are the benefits?", a: "Brand awareness, targeted advertising, engagement, cost efficiency, analytics, website traffic and a competitive edge." },
        { q: "What types of social media marketing exist?", a: "For example content marketing, influencer marketing, social advertising and community management." },
      ],
      plans: [
        { name: "Standard Plan", price: "€519", unit: "/ month", features: ["Social media management", "Social media posts", "Grow followers", "Social media optimisation", "Website maintenance"] },
        { name: "Premium Plan", price: "€865", unit: "/ month", popular: true, features: ["Social media management", "Social media posts", "Improve brand ORM", "Social media optimisation", "Social media ads", "Website maintenance"] },
      ],
    },
  },

  "google-ads-agentur": {
    de: {
      headline: "PPC Marketing – eine Strategie mit geringem Risiko und hoher Rendite",
      blocks: [
        { title: "Marketing und Werbung", text: "Wenn Sie Anzeigen schalten, erscheint der Name Ihres Unternehmens ganz oben in den Suchergebnissen." },
        { title: "Umsetzbare Leads", text: "Wer zum richtigen Zeitpunkt wirbt, etwa mit einem Sale zu Weihnachten, macht aus Interessenten eher Kunden." },
        { title: "Messbare Daten", text: "Das Beste am PPC-Marketing: Die Rendite jeder Plattform lässt sich nachverfolgen und liefert wertvolle Erkenntnisse." },
        { title: "Glaubwürdigkeit und Umsatz", text: "PPC bringt Besucher aus Suchmaschinen und sozialen Medien, stärkt die Markenpräsenz und erhöht die Kaufwahrscheinlichkeit." },
        { title: "Anzeigentext und Landingpage", text: "Klarer CTA, passende Sprache, laufende Tests, starke Schlagzeile, überzeugendes Layout und gezielte Keywords." },
        { title: "ROI maximieren", text: "Werbebudget vor dem Start festlegen, relevante Anzeigen erstellen und den Qualitätsfaktor verbessern." },
      ],
      faqs: [
        { q: "Was ist PPC-Werbung?", a: "Ein Online-Marketingmodell, bei dem der Werbetreibende für jeden Klick auf seine Anzeige zahlt. Besucher werden eingekauft, statt organisch gewonnen zu werden." },
        { q: "Welche Plattformen kann ich nutzen?", a: "Am verbreitetsten sind Google Ads und Microsoft Advertising. Auch Facebook, Instagram und X bieten PPC-Anzeigen." },
        { q: "Was ist der Unterschied zwischen PPC und SEO?", a: "PPC bezahlt für Anzeigenplätze und liefert sofortige Ergebnisse. SEO optimiert die Website für organische Ergebnisse und ist eine langfristige Strategie." },
      ],
    },
    en: {
      headline: "PPC marketing: a low-risk, high-return strategy",
      blocks: [
        { title: "Marketing and advertising", text: "When you run ads, your business name appears at the very top of the search results." },
        { title: "Actionable leads", text: "Advertising at the right moment, such as a Christmas sale, turns more people into customers." },
        { title: "Measurable data", text: "The best part of PPC: you can track the return on each platform and learn from it." },
        { title: "Credibility and revenue", text: "PPC brings visitors from search and social, strengthens brand presence and raises the chance of a purchase." },
        { title: "Ad copy and landing page", text: "Clear call to action, matching language, ongoing tests, a strong headline, a compelling layout and targeted keywords." },
        { title: "Maximise ROI", text: "Fix the budget before launch, write relevant ads and improve the Quality Score." },
      ],
      faqs: [
        { q: "What is PPC advertising?", a: "An online model where the advertiser pays for every click on an ad. Visitors are bought rather than earned organically." },
        { q: "Which platforms can I use?", a: "Google Ads and Microsoft Advertising are the most common. Facebook, Instagram and X also offer PPC ads." },
        { q: "How does PPC differ from SEO?", a: "PPC pays for ad placements and works immediately. SEO optimises the site for organic results and is a long-term strategy." },
      ],
    },
  },

  "webentwicklung-agentur": {
    de: {
      headline: "Kreative Webdesign-Dienstleistungen, die im Gedächtnis bleiben",
      blocks: [
        { title: "Schnellere Botschaft", text: "Visuelle Elemente drücken Gedanken viel schneller aus und gewinnen die Aufmerksamkeit Ihres Publikums." },
        { title: "Mehr Engagement", text: "Bilder fesseln, werden häufiger geteilt als Text und erreichen Ihr Publikum schneller." },
        { title: "Mehr Umsatz", text: "Videos und kreative Visuals, die Ihr Produkt erklären, steigern die Verkaufschancen." },
        { title: "Hilfe für Ihr SEO", text: "Gut gemachte Visuals unterstützen die Platzierung und erleichtern Crawling und Indexierung." },
        { title: "Unser Prozess", text: "Layout nach Abstimmung mit Ihnen: auf jedem Gerät gut aussehend, sicher, schnell, einfach zu verwalten und für die Suche optimiert." },
        { title: "Handlungsorientiert und bezahlbar", text: "Konversionsoptimiert, mobil optimiert, mit neuester Technologie und zum erschwinglichen Preis." },
      ],
      faqs: [
        { q: "Was ist Website-Design und -Entwicklung?", a: "Das Erstellen einer Website von Grund auf. Design betrifft Aussehen und Bedienung, Entwicklung die technische Seite und die Funktion." },
        { q: "Warum ist eine Website für mein Unternehmen wichtig?", a: "Sie ist Ihre Online-Präsenz: weltweite Reichweite, Werbung für Leistungen, Vertrauen und Informationen rund um die Uhr." },
        { q: "Wie lange dauert es, eine Website zu erstellen?", a: "Das hängt von der Komplexität ab. Eine einfache Website dauert einige Wochen, ein großer Shop oder eine Unternehmensseite mehrere Monate." },
        { q: "Was ist responsives Webdesign?", a: "Ihre Website passt sich Smartphones, Tablets und Desktops an. Das ist wichtig für Nutzererlebnis und SEO." },
      ],
    },
    en: {
      headline: "Creative web design that leaves a lasting impression",
      blocks: [
        { title: "Faster message", text: "Visuals express ideas much faster and win your audience's attention." },
        { title: "More engagement", text: "Images captivate, get shared more than text and reach your audience sooner." },
        { title: "More sales", text: "Videos and creative visuals that explain your product improve your chances of selling." },
        { title: "Helps your SEO", text: "Well-made visuals support rankings and make crawling and indexing easier." },
        { title: "Our process", text: "Layouts agreed with you: great on every screen, secure, fast, easy to manage and search optimised." },
        { title: "Action-driven and affordable", text: "Conversion and mobile optimised, built with current technology at a fair price." },
      ],
      faqs: [
        { q: "What is website design and development?", a: "Building a website from scratch. Design covers look and interaction, development the technical side that makes it work." },
        { q: "Why does my business need a website?", a: "It is your online presence: worldwide reach, promotion, trust and information around the clock." },
        { q: "How long does it take?", a: "It depends on complexity. A simple site takes a few weeks, a large shop or corporate site several months." },
        { q: "What is responsive web design?", a: "Your site adapts to phones, tablets and desktops, which matters for usability and SEO." },
      ],
    },
  },

  "content-writing": {
    de: {
      headline: "Inhalte, die Ihre Geschichte erzählen",
      blocks: [
        { title: "Pressemitteilungen und Gastbeiträge", text: "Unsere Autoren decken die überzeugendsten Aspekte Ihres Unternehmens auf und erstellen pressegerechte Inhalte, die Ihre Geschichte erzählen." },
        { title: "Blog- und Website-Inhalte", text: "Ein Blog informiert Ihr Publikum mit Einblicken, die zählen. Ihre Website-Texte erzählen, wer Sie sind, was Sie anbieten und wie Sie helfen." },
        { title: "Social-Media- und SEO-Inhalte", text: "Posts, die das Scrollen stoppen, und SEO-Inhalte, die in den Rankings aufsteigen – von Autoren, die sich auf Ihre Nische spezialisieren." },
        { title: "Themen und Keyword-Recherche", text: "Wir tauchen in Ihr Unternehmen ein, wählen passende Themen und recherchieren die leistungsstärksten Keywords." },
        { title: "100 % plagiatsfreie Inhalte", text: "Sobald Keywords und Themen feststehen, erstellen unsere Autoren authentische, hochwertige Inhalte – unabhängig von der Nische." },
      ],
      faqs: [
        { q: "Warum ist Content-Erstellung im digitalen Marketing wichtig?", a: "Gute Inhalte informieren und überzeugen Ihre Zielgruppe, verbessern das Ranking, bauen Vertrauen auf und fördern Kundenbindung." },
        { q: "Ist Content wichtig für SEO?", a: "Absolut. Suchmaschinen bevorzugen relevante, originelle Inhalte. Sie bedienen Keywords, halten Besucher, verdienen Backlinks und bilden das Fundament für SEO." },
        { q: "Lohnt sich KI-gestützte Content-Erstellung?", a: "Ja, wenn sie klug eingesetzt wird. KI beschleunigt Entwürfe, bei Tiefe, Originalität und Markenstimme gewinnen menschliche Autoren. Am besten kombiniert man beides." },
        { q: "Was ist Content-Erstellung?", a: "Relevante Inhalte wie Blogartikel, Videos, Social-Media-Posts oder Grafiken, die Ihre Zielgruppe informieren, unterhalten und überzeugen." },
      ],
      plans: [
        { name: "Basisplan", price: "$0.10", unit: "/ Wort", features: ["Blogbeiträge", "Artikel", "Pressemitteilungen", "Web-2.0-Inhalte", "Social-Media-Inhalte"] },
        { name: "Premium-Plan", price: "$0.50", unit: "/ Wort", popular: true, features: ["Gastbeiträge", "Website-Inhalte", "Social-Media-Inhalte", "Produktbeschreibungen", "SEO-Inhalte"] },
      ],
    },
    en: {
      headline: "Content that tells your story",
      blocks: [
        { title: "Press releases and guest posts", text: "Our writers find the most compelling sides of your business and turn them into press-ready stories." },
        { title: "Blog and website content", text: "A blog informs your audience with insights that matter. Website copy says who you are, what you offer and how you help." },
        { title: "Social and SEO content", text: "Posts that stop the scroll and SEO content that climbs the rankings, written by niche specialists." },
        { title: "Topics and keyword research", text: "We study your business, pick fitting topics and research the strongest keywords." },
        { title: "100% plagiarism free", text: "Once keywords and topics are set, our writers create authentic, quality content for any niche." },
      ],
      faqs: [
        { q: "Why does content matter in digital marketing?", a: "Good content informs and persuades your audience, improves rankings, builds trust and keeps customers." },
        { q: "Is content important for SEO?", a: "Absolutely. Search engines favour relevant, original content. It targets keywords, keeps visitors, earns backlinks and underpins SEO." },
        { q: "Is AI-assisted content worth it?", a: "Yes, used wisely. AI speeds up drafting; for depth, originality and brand voice human writers still win. Combine both." },
        { q: "What is content creation?", a: "Producing relevant articles, videos, posts or graphics that inform, entertain and persuade your audience." },
      ],
      plans: [
        { name: "Basic", price: "$0.10", unit: "/ word", features: ["Blog posts", "Articles", "Press releases", "Web 2.0 content", "Social media content"] },
        { name: "Premium", price: "$0.50", unit: "/ word", popular: true, features: ["Guest posts", "Website content", "Social media content", "Product descriptions", "SEO content"] },
      ],
    },
  },
};
