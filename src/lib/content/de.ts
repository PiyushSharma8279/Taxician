import type { Content } from "./types";

export const de: Content = {
  langName: "Deutsch",
  site: {
    tagline: "Heben Sie Ihre Marke mit modernsten digitalen Strategien hervor.",
    about:
      "Mit TECH Codence erhalten Sie bequem von zu Hause aus eine Vielzahl günstiger Digital-Marketing-Leistungen – Webdesign, App-Entwicklung, SEO und Social-Media-Management, Content Writing, Blog-Beiträge und mehr. Starten Sie mit uns und bringen Sie Ihr Unternehmen auf ein neues Level.",
    metaTitle: "TECH Codence – SEO- & Digital-Marketing-Agentur in Deutschland",
    metaDescription:
      "TECH Codence bietet günstige Digital-Marketing-Leistungen: SEO, Social-Media-Management, PPC, Webdesign, App-Entwicklung, Content Writing und Blog-Beiträge.",
  },
  offices: {
    de: { country: "Deutschland", city: "Hamburg" },
    in: { country: "Indien", city: "Ghaziabad" },
  },
  nav: { home: "Startseite", about: "Über uns", services: "Leistungen", portfolio: "Projekte", pricing: "Preise", blog: "Blog", contact: "Kontakt" },

  services: [
    {
      slug: "seo",
      title: "Suchmaschinenoptimierung",
      short: "Mehr Sichtbarkeit bei Google und hochwertiger, relevanter Traffic.",
      description:
        "Suchmaschinenoptimierung (SEO) ist eine leistungsstarke digitale Marketingstrategie, die darauf abzielt, die Sichtbarkeit Ihrer Website in Suchmaschinen zu erhöhen. Durch fortschrittliche Techniken wie Keyword-Optimierung und strategischen Linkaufbau verbessert SEO Ihre organischen Rankings und bringt hochwertige, relevante Besucher auf Ihre Seite – damit Ihr Unternehmen online glänzt.",
      features: ["Keyword-Rankings", "Technisches SEO", "On-Page-SEO", "Website-Wachstum"],
      deliverables: ["Keyword-Recherche", "Technische SEO-Optimierung", "On-Page-Optimierung", "Leistungsbericht"],
    },
    {
      slug: "social-media",
      title: "Social-Media-Management",
      short: "Bedeutungsvolle Interaktionen mit Ihrer Zielgruppe auf jeder Plattform.",
      description:
        "Social-Media-Management bedeutet, die Präsenz Ihrer Marke auf verschiedenen sozialen Plattformen strategisch zu planen, umzusetzen und zu überwachen. Durch bedeutungsvolle Interaktionen mit Ihrer Zielgruppe, mehr Markenbekanntheit und qualitativ hochwertige Besucher auf Ihrer Website stärkt effektives Social-Media-Management die Kundenbindung und beschleunigt Ihr Wachstum.",
      features: ["Content-Planung", "Social-Media-Beiträge", "Community-Management", "Markenbekanntheit"],
      deliverables: ["Redaktionsplan", "Gestaltete Beiträge", "Interaktion mit der Zielgruppe", "Monatliche Auswertung"],
    },
    {
      slug: "ppc",
      title: "PPC-Marketing",
      short: "Zahlen Sie nur, wenn jemand klickt – für gezielten Traffic.",
      description:
        "PPC-Marketing (Pay-per-Click) ist eine dynamische Online-Werbestrategie, bei der Sie nur bezahlen, wenn jemand auf Ihre Anzeige klickt. Dieser kosteneffiziente Ansatz lenkt hochgradig zielgerichteten Traffic auf Ihre Website und hilft Ihnen, wichtige Marketingziele wie Lead-Generierung und Verkäufe mit maximaler Effizienz zu erreichen.",
      features: ["Google Ads", "Social-Media-Anzeigen", "Retargeting", "Conversion-Tracking"],
      deliverables: ["Kampagnen-Einrichtung", "Anzeigentexte & Creatives", "Gebotsmanagement", "Leistungsbericht"],
    },
    {
      slug: "web-development",
      title: "Webdesign & Entwicklung",
      short: "Moderne, schnelle Websites, die Kunden gewinnen.",
      description:
        "Wir gestalten und entwickeln moderne, responsive Websites, die auf jedem Gerät gut aussehen, schnell laden und vom ersten Tag an für Suchmaschinen bereit sind – damit Ihre Website so hart arbeitet wie Sie.",
      features: ["Individuelles Webdesign", "Responsive Layouts", "SEO-optimierter Aufbau", "Website-Wartung"],
      deliverables: ["Website-Design", "Entwicklung & Launch", "Geschwindigkeitsoptimierung", "Laufende Wartung"],
    },
    {
      slug: "app-development",
      title: "App-Entwicklung",
      short: "Mobile Apps, die Ihr Unternehmen direkt zu Ihren Kunden bringen.",
      description:
        "Von der Idee bis zum App Store gestalten und entwickeln wir benutzerfreundliche mobile Anwendungen, über die Ihre Kunden Sie schneller erreichen und gerne wiederkommen.",
      features: ["App-UI/UX-Design", "Android & iOS", "Backend-Anbindung", "Veröffentlichung im App Store"],
      deliverables: ["App-Design", "Entwicklung", "Tests", "Launch & Support"],
    },
    {
      slug: "content-writing",
      title: "Content Writing & Blog-Beiträge",
      short: "Inhalte, die Ihre Kunden informieren und bei Google ranken.",
      description:
        "Gut recherchierte Website-Texte, Blog-Artikel und Gastbeiträge – geschrieben für Ihre Zielgruppe und optimiert für Suchmaschinen. So schafft jeder Inhalt Vertrauen und bringt neue Besucher.",
      features: ["Website-Texte", "Blog-Artikel", "Blog-Veröffentlichung", "SEO-Texte"],
      deliverables: ["Content-Plan", "Geschriebene Artikel", "Veröffentlichung im Blog", "Content-Optimierung"],
    },
    {
      slug: "link-building",
      title: "Linkaufbau",
      short: "Das unverzichtbare Element für die Autorität Ihrer Website.",
      description:
        "Linkaufbau ist bei uns deutlich strategischer und fortschrittlicher, denn unsere Entwickler und SEO-Experten verstehen, wie Suchalgorithmen Links bewerten – und wie man hochwertige Links zu Ihrer Website gewinnt.",
      features: ["Strategie zuerst", "Geplante Umsetzung", "Hochwertige Backlinks", "Leistungsberichte"],
      deliverables: ["Linkstrategie", "Outreach & Platzierungen", "Backlink-Monitoring", "Leistungsbericht"],
    },
    {
      slug: "local-seo",
      title: "Google Unternehmensprofil",
      short: "Werden Sie von Kunden in Ihrer Nähe gefunden.",
      description:
        "Wir erstellen und optimieren Ihr Google Unternehmensprofil, damit Ihr Unternehmen in Google Maps und in den lokalen Suchergebnissen erscheint – mit den richtigen Kategorien, Fotos, Leistungen und Beiträgen.",
      features: ["Profil erstellen", "Profil optimieren", "Lokale Keywords", "Regelmäßige Beiträge"],
      deliverables: ["Einrichtung des Unternehmensprofils", "Fotos & Leistungen", "Lokales SEO", "Monatliche Beiträge"],
    },
  ],

  stats: ["Jahre Erfahrung", "Kunden weltweit", "Kundenbewertungen", "Länder: Deutschland, Indien, USA"],

  process: [
    { title: "Planung", text: "Wir hören uns Ihre Ziele an und planen die digitale Strategie, die zu Ihrem Unternehmen und Budget passt." },
    { title: "Recherche", text: "Wir analysieren Markt, Wettbewerber, Keywords und Zielgruppe, um die besten Chancen zu finden." },
    { title: "Zielsetzung", text: "Wir legen klare, messbare Ziele fest, damit Sie immer wissen, worauf wir hinarbeiten." },
    { title: "Endergebnis", text: "Wir setzen die Strategie um, berichten über die Ergebnisse – und verbessern laufend weiter." },
  ],

  whyUs: [
    { title: "Bezahlbar für jedes Unternehmen", text: "Start-ups, lokale Anbieter und kleine Unternehmen erhalten hochwertige digitale Leistungen zu Preisen, die zu einem begrenzten Budget passen." },
    { title: "Globale Reichweite", text: "Wir betreuen Kunden auf der ganzen Welt – von unseren Büros in Deutschland und Indien aus." },
    { title: "Volle Bequemlichkeit", text: "Alles, was Sie brauchen – Website, App, SEO, Social Media und Content – bequem von zu Hause und aus einer Hand." },
    { title: "Geschäftswachstum", text: "Unsere Strategien sind darauf ausgelegt, mehr Traffic auf Ihre Website zu bringen und Sie Ihren Zielen näherzubringen." },
    { title: "Immer auf dem neuesten Stand", text: "Digitale Algorithmen entwickeln sich ständig weiter – deshalb entwickelt unser Team laufend neue Strategien und bleibt den neuesten Trends einen Schritt voraus." },
  ],

  strategySteps: [
    { title: "Fokus auf Strategie", text: "Wir analysieren Ihre Nische und Ihre Wettbewerber und entscheiden, welche Links Ihre Rankings wirklich voranbringen." },
    { title: "Geplante Umsetzung", text: "Wir gewinnen Schritt für Schritt Links von relevanten, vertrauenswürdigen Websites – ohne fragwürdige Abkürzungen." },
    { title: "Leistungsbericht", text: "Sie erhalten klare Berichte über die aufgebauten Links und die Entwicklung Ihrer Rankings." },
  ],

  testimonials: [
    {
      name: "William Liam",
      role: "Gründer",
      service: "Professioneller SEO-Service",
      quote:
        "Meine neue Website wurde von TECH Codence gestaltet, die auch mein SEO betreuen. Ich bin mit ihren Leistungen sehr zufrieden und empfehle diese Firma wärmstens für SEO und Website-Design.",
    },
    {
      name: "Brock Hicks",
      role: "Geschäftsführer",
      service: "Website-Entwicklung",
      quote: "Ich suchte jemanden, der die Website für mein Unternehmen gestalten kann, und ich schätze sehr, wie sie mir beim Webdesign geholfen haben.",
    },
  ],

  pricing: [
    {
      name: "Basisplan",
      desc: "Alles, was Sie für bessere Google-Rankings brauchen.",
      features: ["Keyword-Rankings", "Technische Suchmaschinenoptimierung", "Website-Wachstum steigern", "On-Page-SEO", "Website-Wartung"],
    },
    {
      name: "Premium-Plan",
      desc: "SEO, Content und Social Media für schnelleres Wachstum.",
      features: [
        "Inhaltserstellung",
        "Social-Media-Beiträge",
        "Suchmaschinenoptimierung (SEO)",
        "Website-Wachstum steigern",
        "Website-Wartung",
        "Google Unternehmensprofil erstellen",
      ],
    },
  ],

  faqs: [
    {
      q: "Welche Leistungen bietet TECH Codence an?",
      a: "Wir bieten SEO, Social-Media-Management, PPC-Marketing, Webdesign und -entwicklung, App-Entwicklung, Content Writing, Blog-Beiträge, Linkaufbau und die Einrichtung Ihres Google Unternehmensprofils.",
    },
    { q: "Wie lange dauert es, bis SEO wirkt?", a: "SEO entfaltet seine Wirkung mit der Zeit. Rankings und Traffic verbessern sich meist nach einigen Monaten – abhängig von Ihrer Website, dem Wettbewerb und den Keywords." },
    { q: "Was ist PPC-Marketing?", a: "Pay-per-Click ist Online-Werbung, bei der Sie nur zahlen, wenn jemand auf Ihre Anzeige klickt. So bringen Sie schnell gezielte Besucher auf Ihre Website." },
    { q: "Arbeiten Sie auch mit kleinen Unternehmen und Start-ups?", a: "Ja. Unsere Pakete sind bewusst günstig, damit auch Start-ups, lokale Anbieter und kleine Unternehmen online wachsen können." },
    { q: "Arbeiten Sie auch mit Kunden außerhalb Deutschlands?", a: "Ja. Wir haben Büros in Deutschland und Indien und betreuen Kunden auf der ganzen Welt." },
    { q: "Wie erhalte ich ein Angebot?", a: "Schreiben Sie uns über das Kontaktformular, per E-Mail an info@techcodence.de oder rufen Sie uns an – wir erstellen Ihnen ein Angebot für Ihr Projekt." },
  ],

  projects: [
    {
      slug: "community-engagement",
      title: "Gemeinschaftliches Engagement",
      tags: ["Marketing", "Vertrieb"],
      summary: "Eine engagierte Online-Community aufbauen, die Follower zu Kunden macht.",
      challenge: "Die Marke hatte Follower in den sozialen Medien, aber kaum Interaktion und fast keine Verkäufe über ihre Kanäle.",
      approach: [
        { title: "Zielgruppenanalyse", text: "Wir haben herausgefunden, was die Zielgruppe interessiert und welche Plattformen sie wirklich nutzt." },
        { title: "Content-Plan", text: "Ein regelmäßiger Redaktionsplan mit nützlichen, interaktiven Inhalten statt reiner Werbung." },
        { title: "Vom Engagement zum Verkauf", text: "Klare Handlungsaufforderungen, die engagierte Follower zur Website und zu den Angeboten führen." },
      ],
    },
    {
      slug: "traffic-management",
      title: "Verkehrsmanagement",
      tags: ["Profit", "Wachstum"],
      summary: "Mehr der richtigen Besucher – und mehr Gewinn aus jedem Besuch.",
      challenge: "Die Website hatte Besucher, aber zu wenige echte Käufer – der Traffic wurde nicht zu Gewinn.",
      approach: [
        { title: "Keyword-Strategie", text: "Wir haben uns auf Suchbegriffe mit klarer Kaufabsicht konzentriert." },
        { title: "On-Page- und technisches SEO", text: "Schnellere Seiten, bessere Struktur und Inhalte, die die Fragen der Käufer beantworten." },
        { title: "Gezieltes PPC", text: "Bezahlte Kampagnen für die wertvollsten Keywords, während SEO wächst." },
      ],
    },
    {
      slug: "revenue-growth",
      title: "Einkommenswachstum",
      tags: ["Management", "Werbung"],
      summary: "Eine vollständige Online-Präsenz, die Monat für Monat mehr Umsatz bringt.",
      challenge: "Das Unternehmen hatte eine veraltete Website und keinen klaren Plan für das digitale Marketing.",
      approach: [
        { title: "Neue Website", text: "Eine moderne, responsive Website, die Besucher zu Anfragen macht." },
        { title: "Lokale Sichtbarkeit", text: "Ein vollständiges Google Unternehmensprofil, damit Kunden in der Nähe das Unternehmen finden." },
        { title: "Laufende Werbung", text: "Betreute Kampagnen und regelmäßige Berichte, damit das Wachstum auf Kurs bleibt." },
      ],
    },
  ],

  posts: [
    {
      slug: "seo-in-the-age-of-ai-overviews",
      title: "SEO im Zeitalter der KI-Übersichten: Was noch funktioniert",
      excerpt: "KI-Antworten kosten Klicks. So bleiben Sie sichtbar, werden zitiert und steigern weiter Ihren organischen Traffic.",
      category: "SEO",
      readTime: "7 Min. Lesezeit",
      author: "TECH Codence Team",
      body: [
        "Die Suche hat sich in den letzten zwei Jahren stärker verändert als im ganzen Jahrzehnt davor. KI-Übersichten und Antworten im Assistenten-Stil stehen bei immer mehr Suchanfragen über den klassischen zehn blauen Links.",
        "Die gute Nachricht: Die Grundlagen zählen weiterhin. Seiten, die technisch sauber, klar strukturiert und wirklich hilfreich sind, werden von KI-Systemen bevorzugt zitiert.",
        "Sammeln Sie die Fragen, die Ihre Kunden in jeder Phase stellen, und beantworten Sie jede direkt in den ersten zwei Sätzen eines Abschnitts. Untermauern Sie die Antwort mit Daten, Beispielen und Schema-Markup, damit Maschinen sie zuverlässig verstehen.",
        "Bauen Sie außerdem Erwähnungen Ihrer Marke außerhalb Ihrer eigenen Website auf. Bewertungen, Podcasts, Branchenübersichten und digitale PR liefern die Signale, mit denen KI-Assistenten entscheiden, wen sie empfehlen.",
      ],
    },
    {
      slug: "google-ads-budget-guide",
      title: "So investieren Sie Ihre ersten 1.000 € in Google Ads (ohne Geld zu verschwenden)",
      excerpt: "Ein praktischer Schritt-für-Schritt-Leitfaden für profitable Suchkampagnen mit kleinem Budget.",
      category: "PPC",
      readTime: "9 Min. Lesezeit",
      author: "TECH Codence Team",
      body: [
        "Kleine Budgets bestrafen breites Targeting. Konzentrieren Sie sich zuerst: eine Leistung mit hoher Kaufabsicht, ein Standort und eine enge Auswahl an Keywords mit exakter und Wortgruppen-Übereinstimmung.",
        "Stellen Sie vor dem Start sicher, dass das Conversion-Tracking für Anrufe, Formulare und WhatsApp-Klicks funktioniert. Ohne Tracking arbeitet die automatische Gebotsstrategie im Blindflug.",
        "Nutzen Sie die ersten zwei Wochen zum Lernen. Fügen Sie täglich auszuschließende Keywords hinzu, pausieren Sie Keywords, die Budget ohne Conversions verbrauchen, und testen Sie zwei Überschriften für Ihre Landingpage.",
        "Ab etwa 30 Conversions können Sie auf Ziel-CPA-Gebote umstellen und schrittweise erweitern – immer nur eine neue Anzeigengruppe auf einmal.",
      ],
    },
    {
      slug: "local-seo-checklist",
      title: "Die Local-SEO-Checkliste für Unternehmen mit mehreren Standorten",
      excerpt: "Alles, was Sie brauchen, um in jeder Stadt bei Google Maps zu ranken – in einer Checkliste.",
      category: "Lokales SEO",
      readTime: "6 Min. Lesezeit",
      author: "TECH Codence Team",
      body: [
        "Lokale Rankings hängen von drei Faktoren ab: Relevanz, Entfernung und Bekanntheit. Ihren Standort können Sie nicht verschieben – die anderen beiden Faktoren aber beeinflussen.",
        "Jeder Standort braucht ein eigenes, vollständig ausgefülltes Google Unternehmensprofil mit passenden Kategorien, Leistungen, Fotos und wöchentlichen Beiträgen.",
        "Erstellen Sie für jeden Standort eine eigene Landingpage mit individuellen Inhalten, eingebetteter Karte, lokalen Bewertungen und LocalBusiness-Schema.",
        "Bitten Sie jeden zufriedenen Kunden um eine Bewertung und antworten Sie auf alle – positive wie negative – innerhalb von 48 Stunden.",
      ],
    },
    {
      slug: "core-web-vitals-conversions",
      title: "Warum eine schnellere Website Ihr günstigster Conversion-Gewinn ist",
      excerpt: "Eine Sekunde weniger Ladezeit bringt oft mehr Conversions als ein Redesign. Hier fangen Sie an.",
      category: "Webdesign",
      readTime: "5 Min. Lesezeit",
      author: "TECH Codence Team",
      body: [
        "Jede zusätzliche Sekunde Ladezeit kostet Besucher – und wer warten muss, kauft seltener.",
        "Beginnen Sie mit den Bildern: moderne Formate, die richtige Größe und Lazy Loading für alles unterhalb des sichtbaren Bereichs.",
        "Prüfen Sie danach Skripte von Drittanbietern. Chat-Widgets, Heatmaps und alte Tracking-Pixel verursachen oft sekundenlange Verzögerungen.",
        "Setzen Sie schließlich auf ein modernes Framework oder ein gut abgestimmtes Hosting mit Edge-Caching. Der Effekt auf SEO und Conversions ist erheblich.",
      ],
    },
  ],

  marqueeWords: ["SEO", "Social Media", "PPC-Marketing", "Webdesign", "App-Entwicklung", "Content Writing", "Blog-Beiträge", "Linkaufbau", "Online-Marketing", "Echtzeitanalysen"],

  highlights: [
    { k: "Link generieren", v: "Linkaufbau" },
    { k: "Marketing", v: "Online-Marketing" },
    { k: "PPC", v: "Bezahlen pro Klick" },
    { k: "Social", v: "Social-Media-Marketing" },
    { k: "Analytik", v: "Echtzeitanalysen" },
  ],

  ui: {
    home: "Startseite",
    learnMore: "Mehr erfahren",
    topBar: { seoCheck: "SEO-Score Ihrer Website prüfen –", free: "kostenlos" },
    header: {
      auditEyebrow: "Kostenloser SEO-Check",
      auditTitle: "Finden Sie heraus, wie gut Ihre Website rankt.",
      auditLink: "Website prüfen",
      cta: "Kontakt",
      mobileCta: "Kostenloses Angebot",
      allServices: "Alle Leistungen",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      switchTo: "View in English",
    },
    footer: {
      newsletterTitle: ["Jetzt", "abonnieren!"],
      newsletterText: "Digital-Marketing-Tipps und News von TECH Codence direkt in Ihr Postfach.",
      company: "Unternehmen",
      ourServices: "Unsere Leistungen",
      office: "Büro {country}",
      copyright: "Copyright © 2026 TECH Codence. Alle Rechte vorbehalten.",
      terms: "AGB",
      privacy: "Datenschutz",
      contact: "Kontaktieren Sie uns",
    },
    newsletter: { placeholder: "Ihre E-Mail-Adresse", label: "E-Mail-Adresse", subscribe: "Abonnieren", subscribed: "Abonniert" },
    floating: { backToTop: "Nach oben", whatsapp: "Per WhatsApp schreiben" },
    hero: {
      badge: "basierend auf 1.258 Bewertungen",
      slides: [
        {
          eyebrow: "Erweitern Sie Ihr Geschäft mit uns",
          title: ["Stärken Sie Ihre Marke.", "Wachsen Sie mit uns."],
          text: "TECH Codence Technologies ist Ihr One-Stop-Ziel für alle Marketinglösungen – mit über 10 Jahren Erfahrung und innovativen Strategien für Kunden auf der ganzen Welt.",
          metric: "Organischer Traffic",
        },
        {
          eyebrow: "SEO · Social Media · PPC",
          title: ["Mehr organischer Traffic,", "stärkere Online-Präsenz."],
          text: "Steigern Sie den organischen Verkehr und verstärken Sie Ihre Online-Präsenz für unvergleichliches Unternehmenswachstum – mit SEO, Social-Media-Management und PPC-Marketing.",
          metric: "Werbe-Rendite",
        },
        {
          eyebrow: "Webdesign & App-Entwicklung",
          title: ["Websites und Apps, die Sie", "zu neuen Höhen bringen."],
          text: "Webdesign, App-Entwicklung, Content Writing, Blog-Beiträge und mehr – bequem von zu Hause aus und zu äußerst wettbewerbsfähigen Preisen.",
          metric: "Conversion-Rate",
        },
      ],
      primary: "Nehmen Sie Kontakt auf",
      secondary: "Leistungen ansehen",
      sample: "Beispiel-Dashboard",
      growing: "Wachsend",
      stats: ["Keywords", "Leads", "Besucher"],
      cardQuery: "„seo agentur hamburg“",
      cardRanked: "Platz 1 bei Google",
      cardLeads: "Neue Leads diese Woche",
      showSlide: "Folie anzeigen",
    },
    about: {
      eyebrow: "Über uns",
      title: ["Beschleunigen Sie Ihr Wachstum mit", "leistungsstarkem, datengesteuertem Marketing"],
      text:
        "Bei TECH Codence Technologies entwickelt unser talentiertes Team kontinuierlich innovative Strategien und bleibt den neuesten Technologietrends immer einen Schritt voraus – denn digitale Algorithmen entwickeln sich ständig weiter. Wir bieten ein umfassendes Spektrum an Leistungen, darunter Webdesign, App-Entwicklung, Social-Media-Management, SEO, Blog-Beiträge und mehr – alles zu äußerst wettbewerbsfähigen Preisen.",
      points: [
        "Innovative, datengesteuerte Strategien",
        "Immer am Puls der neuesten Trends",
        "Webdesign & App-Entwicklung",
        "SEO, Social Media & PPC",
        "Content Writing & Blog-Beiträge",
        "Äußerst wettbewerbsfähige Preise",
      ],
      chartLabel: "Monatliche Sitzungen",
      ratingLabel: "basierend auf 1.258 Bewertungen",
      clientsCard: "Über 100 Kunden weltweit vertrauen uns",
      countries: "Deutschland · Indien · USA",
      years: ["Jahre", "Erfahrung"],
      more: "Mehr über uns",
    },
    services: { eyebrow: "Unsere Leistungen", title: ["Mehr organischer Traffic und eine", "stärkere Online-Präsenz"], viewAll: "Alle Leistungen ansehen" },
    audit: {
      badge: "Kostenloser SEO-Check",
      title: ["Überprüfen Sie das SEO Ihrer Website –", "Punktzahl umsonst!"],
      text: "Geben Sie Ihre Website und E-Mail-Adresse ein. Wir prüfen das SEO Ihrer Website und senden Ihnen das Ergebnis – kostenlos.",
      websiteLabel: "Website",
      emailLabel: "E-Mail",
      submit: "Überprüfen",
      doneTitle: "Ihre Anfrage ist unterwegs!",
      doneText: "Wir prüfen {url} und senden Ihnen das Ergebnis per E-Mail.",
      yourWebsite: "Ihre Website",
    },
    strategy: {
      eyebrow: "Linkaufbau",
      title: ["Das", "unverzichtbare Element", "für Ihre Website"],
      text: "Linkaufbau ist bei uns deutlich strategischer und fortschrittlicher, denn unsere Entwickler und SEO-Experten verstehen, wie Suchalgorithmen Links bewerten – und wie man hochwertige Links zu Ihrer Website gewinnt.",
      chips: ["Relevante Websites", "Keine fragwürdigen Abkürzungen", "Klare Berichte"],
      trackerLabel: "Rank-Tracker",
      trackerTitle: "Keyword-Positionen",
      example: "Beispiel",
      keywords: ["seo agentur hamburg", "website erstellen lassen", "google ads agentur", "social media marketing"],
      details: "Leistungsdetails",
    },
    process: {
      eyebrow: "Arbeitsablauf",
      title: ["Unser", "Arbeitsprozess"],
      text: "Wir hören uns die Ziele unserer Kunden an, entwickeln spezifische digitale Strategien und setzen digitale Lösungen ein, um ihnen zu helfen, ihre Ziele zu erreichen.",
    },
    whyUs: {
      eyebrow: "Warum uns wählen",
      title: ["Bringen Sie Ihr Unternehmen zu", "neuen Höhen"],
      text: "Beim Aufbau einer Online-Präsenz stehen Start-ups, lokale Anbieter und kleine Unternehmen oft vor dem größten Hindernis: begrenzten Budgets. Mit TECH Codence erhalten Sie erschwingliche, hochwertige Angebote für alle digitalen Anforderungen – und der Erfolg online wird einfacher als je zuvor.",
      cta: "Projekt starten",
      clients: ["Kunden", "weltweit"],
    },
    portfolio: {
      eyebrow: "Frühere Projekte",
      title: ["Unsere vorgestellten", "Projekte"],
      text: "Wir hören uns die Ziele unserer Kunden an, entwickeln spezifische digitale Strategien und setzen digitale Lösungen ein, um ihnen zu helfen, ihre Ziele zu erreichen.",
      all: "Alle",
      project: "Projekt",
    },
    testimonials: {
      eyebrow: "Kundenstimmen",
      title: ["Was Kunden", "über uns sagen"],
      stats: ["Durchschnittliche Bewertung", "Bewertungen", "Kunden weltweit", "Jahre Erfahrung"],
      prev: "Zurück",
      next: "Weiter",
      show: "Kundenstimme anzeigen von",
    },
    pricing: {
      eyebrow: "Unsere Pakete",
      title: ["Wählen Sie unsere", "besten Tarife"],
      text: "Günstige Pakete für Start-ups, lokale Anbieter und wachsende Unternehmen.",
      popular: "Am beliebtesten",
      perMonth: "/ Monat",
      save: "{n} % sparen",
      buy: "Jetzt buchen",
      custom: "Sie brauchen etwas Individuelles?",
      customLink: "Fragen Sie uns nach einem persönlichen Angebot",
    },
    tools: { heading: "Alles, was Ihr Unternehmen online braucht" },
    faq: {
      eyebrow: "FAQ",
      title: ["Fragen? Wir haben die", "Antworten."],
      text: "Alles, was Sie vor unserer Zusammenarbeit wissen sollten.",
      stillTitle: "Noch Fragen?",
      stillText: "Unser Team hilft Ihnen gerne – melden Sie sich einfach.",
      ask: "Frage stellen",
    },
    blog: {
      eyebrow: "Neuester Blog",
      title: ["Unsere neuesten", "Artikel"],
      readBlog: "Mehr anzeigen",
      wantTitle: "Sollen wir das für Sie übernehmen?",
      wantText: "Unser Team setzt jeden Schritt dieses Leitfadens für Sie um.",
      cta: "Mit einem Experten sprechen",
      keepReading: "Weiterlesen",
      quote: "Digitale Algorithmen ändern sich ständig – vorne bleiben die Unternehmen, die weiter lernen und sich anpassen.",
    },
    cta: {
      title: "Bereit, Ihr Unternehmen auf ein neues Level zu bringen?",
      text: "Erzählen Sie uns von Ihren Zielen und erhalten Sie ein Angebot für Ihr Projekt. Kontaktieren Sie uns noch heute – wir helfen gerne.",
      button: "Kostenloses Angebot anfordern",
      orCall: "oder rufen Sie an:",
    },
    contactForm: {
      title: "Erzählen Sie uns von Ihrem Projekt",
      required: "Mit * markierte Felder sind Pflichtfelder.",
      name: "Vollständiger Name *",
      email: "E-Mail *",
      phone: "Telefonnummer",
      website: "Website-URL",
      needHelp: "Wobei können wir helfen?",
      budget: "Monatliches Budget",
      budgets: ["< 500 €", "500 – 1.000 €", "1.000 – 3.000 €", "3.000 €+"],
      message: "Erzählen Sie uns von Ihren Zielen …",
      send: "Nachricht senden",
      doneTitle: "Danke – Nachricht erhalten!",
      doneText: "Unser Team meldet sich so schnell wie möglich bei Ihnen.",
    },
    contactPage: { office: "Büro", emailUs: "E-Mail", usa: "USA" },
    serviceDetail: {
      included: "Was enthalten ist",
      whatYouGet: "Das erhalten Sie",
      allServices: "Alle Leistungen",
      getEyebrow: "Angebot anfordern",
      getTitle: "Nicht sicher, wo Sie anfangen sollen?",
      getText: "Erzählen Sie uns von Ihrem Projekt, und wir senden Ihnen ein Angebot für {service}.",
      contact: "Kontakt aufnehmen",
    },
    projectDetail: {
      challenge: "Die Herausforderung",
      approach: "Unser Vorgehen",
      servicesUsed: "Eingesetzte Leistungen",
      wantTitle: "Sie möchten ein ähnliches Projekt?",
      wantText: "Erzählen Sie uns von Ihren Zielen und erhalten Sie ein Angebot für Ihr Unternehmen.",
      more: "Weitere Projekte",
    },
    legal: { onThisPage: "Auf dieser Seite", updated: "Stand:", questions: "Fragen?", emailUs: "Schreiben Sie uns an", orWrite: "oder per Post an" },
    notFound: { title: "Diese Seite ist von Seite eins gefallen.", text: "Die gesuchte Seite existiert nicht oder wurde verschoben.", back: "Zur Startseite" },
    errors: { generic: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.", network: "Netzwerkfehler. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut." },
  },

  pages: {
    about: {
      metaTitle: "Über uns",
      metaDescription: "TECH Codence Technologies: über 10 Jahre Erfahrung im digitalen Marketing und mehr als 100 Kunden weltweit – aus Deutschland und Indien.",
      title: "Lassen Sie Ihr Geschäft wachsen mit",
      highlight: "datengesteuertem Marketing",
      text: "TECH Codence Technologies ist Ihr One-Stop-Ziel für alle Marketinglösungen – mehr als 100 Kunden auf der ganzen Welt vertrauen uns.",
      values: [
        { title: "Unsere Mission", text: "Start-ups, lokalen Anbietern und kleinen Unternehmen bezahlbaren Zugang zu hochwertigem digitalem Marketing geben." },
        { title: "Unsere Vision", text: "Jedem Unternehmen zum Online-Erfolg verhelfen – egal, wo auf der Welt es zu Hause ist." },
        { title: "Unsere Werte", text: "Unseren Kunden zuhören, neuen Trends voraus sein und innovative Strategien liefern, die Ergebnisse erzielen." },
      ],
    },
    services: {
      metaTitle: "Leistungen",
      metaDescription: "SEO, Social-Media-Management, PPC-Marketing, Webdesign, App-Entwicklung, Content Writing und Linkaufbau.",
      title: "Alles, was Sie brauchen, um",
      highlight: "online zu wachsen",
      text: "Webdesign, App-Entwicklung, SEO, Social Media, Content Writing, Blog-Beiträge und mehr – alles aus einer Hand und zu wettbewerbsfähigen Preisen.",
    },
    pricing: {
      metaTitle: "Preise",
      metaDescription: "SEO- und Digital-Marketing-Pakete von TECH Codence: Basisplan ab 173 € pro Monat, Premium-Plan ab 519 € pro Monat.",
      title: "Unsere",
      highlight: "Pakete",
      text: "Günstige SEO- und Digital-Marketing-Pakete für jede Unternehmensgröße.",
    },
    portfolio: {
      metaTitle: "Projekte",
      metaDescription: "Vorgestellte Projekte von TECH Codence: gemeinschaftliches Engagement, Verkehrsmanagement und Einkommenswachstum.",
      title: "Unsere vorgestellten",
      highlight: "Projekte",
      text: "Wir hören uns die Ziele unserer Kunden an, entwickeln spezifische digitale Strategien und setzen digitale Lösungen ein, um ihnen zu helfen, ihre Ziele zu erreichen.",
    },
    blog: {
      metaTitle: "Blog",
      metaDescription: "Marketing- und Entwicklungs-Blogs von TECH Codence: SEO, PPC, Social Media und Webdesign.",
      title: "Neues aus dem",
      highlight: "TECH Codence Blog",
      text: "Tipps zu Marketing und Entwicklung: SEO, PPC, Social Media und Webdesign.",
    },
    contact: {
      metaTitle: "Kontakt",
      metaDescription: "Kontaktieren Sie TECH Codence in Hamburg oder Ghaziabad für SEO, Social Media, PPC, Web- und App-Entwicklung.",
      title: "Kontaktieren Sie",
      highlight: "uns",
      text: "Sie haben eine Frage oder möchten ein Angebot? Schreiben Sie uns oder rufen Sie eines unserer Büros an – wir helfen gerne.",
    },
  },

  legal: {
    updated: "November 2026",
    privacy: {
      metaTitle: "Datenschutzerklärung",
      metaDescription: "Wie TECH Codence Ihre personenbezogenen Daten erhebt, nutzt und schützt.",
      title: "Datenschutzerklärung",
      intro:
        "Diese Erklärung beschreibt, welche Daten TECH Codence Technologies erhebt, wenn Sie unsere Website besuchen oder mit uns zusammenarbeiten, wie wir sie nutzen und welche Wahlmöglichkeiten Sie haben.",
      sections: [
        {
          title: "Welche Daten wir erheben",
          body: [
            "Angaben, die Sie uns machen: Name, E-Mail-Adresse, Telefonnummer, Unternehmen, Website und alles, was Sie in unsere Kontakt-, SEO-Check- oder Newsletter-Formulare eingeben.",
            "Nutzungsdaten: besuchte Seiten, verwendetes Gerät und Browser sowie die Herkunft Ihres Besuchs, erfasst über Cookies und Analyse-Tools.",
          ],
        },
        {
          title: "Wofür wir die Daten nutzen",
          body: [
            "Um Anfragen zu beantworten, SEO-Checks und Angebote zu erstellen, beauftragte Leistungen zu erbringen und Ihnen den Newsletter zu senden, falls Sie ihn abonniert haben.",
            "Um zu verstehen, wie unsere Website genutzt wird, und sie zu verbessern. Wir verkaufen Ihre personenbezogenen Daten niemals.",
          ],
        },
        {
          title: "Cookies und Analyse",
          body: [
            "Wir verwenden notwendige Cookies für den Betrieb der Website und Analyse-Cookies (z. B. Google Analytics), um die Nutzung zu messen. Sie können Cookies jederzeit in Ihren Browser-Einstellungen blockieren oder löschen.",
          ],
        },
        {
          title: "Weitergabe an Dritte",
          body: [
            "Wir geben Daten nur an Dienstleister weiter, die uns beim Betrieb unseres Unternehmens unterstützen – etwa für E-Mail, Hosting, CRM und Analyse – und nur in dem Umfang, der für ihre Aufgabe nötig ist.",
            "Wir können Daten offenlegen, wenn wir gesetzlich dazu verpflichtet sind oder um unsere Rechte zu schützen.",
          ],
        },
        {
          title: "Speicherdauer und Sicherheit",
          body: [
            "Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck nötig ist oder gesetzliche Aufbewahrungsfristen es verlangen. Wir schützen sie mit angemessenen technischen und organisatorischen Maßnahmen.",
          ],
        },
        {
          title: "Ihre Rechte",
          body: [
            "Sie können Auskunft über Ihre Daten verlangen, sie berichtigen oder löschen lassen und dem Empfang von Marketing-E-Mails widersprechen. Jeder Newsletter enthält außerdem einen Abmeldelink.",
          ],
        },
        { title: "Änderungen dieser Erklärung", body: ["Wir können diese Erklärung von Zeit zu Zeit anpassen. Das Datum oben auf dieser Seite zeigt den aktuellen Stand."] },
      ],
    },
    terms: {
      metaTitle: "AGB",
      metaDescription: "Die Bedingungen für die Nutzung der Website und der Leistungen von TECH Codence.",
      title: "Allgemeine Geschäftsbedingungen",
      intro:
        "Diese Bedingungen gelten für die Nutzung der Website von TECH Codence und für die Marketing-Leistungen, die wir erbringen. Für einzelne Aufträge gilt zusätzlich das unterzeichnete Angebot; bei Abweichungen hat das Angebot Vorrang.",
      sections: [
        {
          title: "Nutzung unserer Website",
          body: ["Sie dürfen Inhalte unserer Website für private, nicht kommerzielle Zwecke ansehen und teilen. Bitte kopieren, verkaufen oder missbrauchen Sie sie nicht und stören Sie nicht den Betrieb der Website."],
        },
        {
          title: "Unsere Leistungen",
          body: [
            "Umfang, Ergebnisse, Zeitplan und Preise jedes Auftrags sind in Ihrem Angebot festgelegt. Wir erbringen die Leistungen mit der gebotenen Sorgfalt und halten Sie über den Fortschritt auf dem Laufenden.",
            "Marketing-Ergebnisse hängen von vielen Faktoren außerhalb unserer Kontrolle ab, etwa Suchalgorithmen, Richtlinien der Werbeplattformen und Marktbedingungen. Bestimmte Rankings oder Umsätze können wir daher nicht garantieren.",
          ],
        },
        {
          title: "Preise und Zahlung",
          body: [
            "Preise, Abrechnungszeiträume und Zahlungsbedingungen ergeben sich aus Ihrem Paket oder Angebot. Werbebudgets werden, sofern nicht anders vereinbart, direkt an die Werbeplattformen gezahlt.",
            "Kündigungsfristen und -bedingungen sind in Ihrem Angebot oder Vertrag geregelt.",
          ],
        },
        {
          title: "Ihre Mitwirkung",
          body: ["Sie stellen uns rechtzeitig die benötigten Zugänge, Informationen und Freigaben zur Verfügung und bestätigen, dass Sie die Rechte an den von Ihnen gelieferten Inhalten besitzen."],
        },
        {
          title: "Nutzungsrechte",
          body: [
            "Nach vollständiger Bezahlung gehören Ihnen die für Sie erstellten Endergebnisse. Unsere internen Werkzeuge, Vorlagen und Methoden bleiben unser Eigentum. Nicht vertrauliche Arbeiten dürfen wir in unserem Portfolio zeigen, sofern Sie nicht widersprechen.",
          ],
        },
        { title: "Haftung", body: ["Unsere Haftung richtet sich nach den gesetzlichen Bestimmungen und den Regelungen Ihres individuellen Vertrags."] },
        { title: "Anwendbares Recht", body: ["Es gilt das Recht der Bundesrepublik Deutschland."] },
      ],
    },
  },
};
