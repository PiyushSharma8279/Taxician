import type { Lang } from "@/lib/i18n";

/* City and industry landing pages (URLs from the page-URL document). New draft copy: the old site had none. */

type Text = { name: string; focus: string; searches: string[] };
type Landing = { slug: string; kind: "city" | "industry"; de: Text; en: Text };

const city = (slug: string, deName: string, enName: string, deFocus: string, enFocus: string): Landing => ({
  slug: `seo-agentur-${slug}`,
  kind: "city",
  de: { name: deName, focus: deFocus, searches: [`seo agentur ${deName}`, `webdesign ${deName}`, `google ads agentur ${deName}`, `local seo ${deName}`] },
  en: { name: enName, focus: enFocus, searches: [`seo agency ${enName}`, `web design ${enName}`, `google ads agency ${enName}`, `local seo ${enName}`] },
});

const industry = (slug: string, de: Text, en: Text): Landing => ({ slug: `seo-agentur-fuer-${slug}`, kind: "industry", de, en });

export const landings: Landing[] = [
  city("muenchen", "München", "Munich",
    "In München treffen Technologieunternehmen, Industrie, Versicherungen und ein starker Mittelstand auf hohe Klickpreise. Organische Sichtbarkeit in Stadtteilen wie Schwabing, Maxvorstadt oder Haidhausen senkt die Abhängigkeit von teuren Anzeigen.",
    "Munich combines tech, industry, insurance and a strong mid-market with high click prices. Organic visibility in districts such as Schwabing, Maxvorstadt or Haidhausen reduces dependence on costly ads."),
  city("berlin", "Berlin", "Berlin",
    "Berlin ist Start-up-Hauptstadt mit vielen internationalen Zielgruppen. Hier zählen eine klare Positionierung, zweisprachige Inhalte und lokale Seiten für Bezirke wie Mitte, Kreuzberg oder Charlottenburg.",
    "Berlin is a start-up capital with many international audiences. Clear positioning, bilingual content and local pages for districts such as Mitte, Kreuzberg or Charlottenburg make the difference."),
  city("hamburg", "Hamburg", "Hamburg",
    "Hamburg ist unser deutscher Standort. Handel, Logistik, Medien und Dienstleister konkurrieren hier um Sichtbarkeit – von Altona und Eimsbüttel bis Wandsbek und Harburg. Termine vor Ort sind unkompliziert möglich.",
    "Hamburg is where our German office is. Trade, logistics, media and service firms compete for visibility from Altona and Eimsbüttel to Wandsbek and Harburg, and meeting in person is easy."),
  city("frankfurt", "Frankfurt am Main", "Frankfurt",
    "Frankfurt ist von Finanzwirtschaft, Beratung, Messe und Flughafen geprägt. Käufer vergleichen genau, deshalb sind fachlich starke Inhalte und Vertrauenssignale besonders wichtig.",
    "Frankfurt is shaped by finance, consulting, trade fairs and the airport. Buyers compare carefully, so expert content and trust signals matter especially."),
  city("duesseldorf", "Düsseldorf", "Düsseldorf",
    "Düsseldorf steht für Mode, Werbung, Beratung und Handel, mit starkem Einzugsgebiet an Rhein und Ruhr. Lokale Suchanfragen aus Stadt und Umland sollten gemeinsam geplant werden.",
    "Düsseldorf stands for fashion, advertising, consulting and retail, with a large Rhine-Ruhr catchment. City and surrounding-area searches should be planned together."),
  city("koeln", "Köln", "Cologne",
    "Köln ist Medien-, Messe- und Versicherungsstandort. Veedel wie Ehrenfeld, Nippes oder Deutz haben eigene lokale Suchanfragen, die sich gezielt bedienen lassen.",
    "Cologne is a hub for media, trade fairs and insurance. Neighbourhoods such as Ehrenfeld, Nippes or Deutz have their own local searches that can be targeted."),
  city("stuttgart", "Stuttgart", "Stuttgart",
    "Rund um Stuttgart prägen Automobilindustrie, Maschinenbau und Zulieferer die Wirtschaft. B2B-Suchanfragen sind spezifisch und lohnen sich schon bei kleinem Suchvolumen.",
    "Automotive, mechanical engineering and suppliers shape the Stuttgart region. B2B searches are specific and worthwhile even at low volume."),
  city("nuernberg", "Nürnberg", "Nuremberg",
    "Nürnberg und die Metropolregion mit Fürth und Erlangen vereinen Industrie, Technik und Handwerk. Eine regionale Keyword-Strategie erreicht alle drei Städte.",
    "Nuremberg and its metro area with Fürth and Erlangen combine industry, engineering and trades. A regional keyword strategy reaches all three cities."),
  city("leipzig", "Leipzig", "Leipzig",
    "Leipzig wächst schnell, mit Logistik, Kreativwirtschaft und vielen jungen Unternehmen. Wer früh lokale Autorität aufbaut, sichert sich einen Vorsprung.",
    "Leipzig is growing fast, with logistics, creative industries and many young firms. Building local authority early secures a head start."),
  city("dresden", "Dresden", "Dresden",
    "Dresden verbindet Mikroelektronik, Forschung und Tourismus. Je nach Zielgruppe braucht es technische B2B-Inhalte oder lokale Auffindbarkeit für Gäste.",
    "Dresden links microelectronics, research and tourism. Depending on your audience you need technical B2B content or local findability for visitors."),
  city("hannover", "Hannover", "Hanover",
    "Hannover ist Messestadt und Standort für Versicherungen und Industrie. Rund um große Messen steigt die Nachfrage – Inhalte sollten rechtzeitig vorbereitet sein.",
    "Hanover is a trade-fair city with insurance and industry. Demand rises around major fairs, so content should be ready in good time."),

  industry("zahnaerzte",
    { name: "Zahnärzte", focus: "Patienten suchen nach Behandlung und Ort, etwa Implantate oder Angstpatienten. Entscheidend sind Google-Unternehmensprofil, Bewertungen, verständliche Leistungsseiten und die Regeln des Heilmittelwerbegesetzes.", searches: ["zahnarzt in der nähe", "zahnimplantate kosten", "zahnarzt angstpatienten", "professionelle zahnreinigung"] },
    { name: "dentists", focus: "Patients search by treatment and place, such as implants or anxious-patient care. Your Google Business Profile, reviews, clear treatment pages and German healthcare advertising rules matter most.", searches: ["dentist near me", "dental implant cost", "dentist for anxious patients", "professional teeth cleaning"] }),
  industry("aerzte",
    { name: "Ärzte", focus: "Praxen gewinnen Patienten über Fachgebiet und Standort. Sachliche medizinische Inhalte, gepflegte Praxisdaten, Online-Terminwege und rechtssichere Werbung nach HWG bilden die Basis.", searches: ["hausarzt in der nähe", "orthopäde termin", "dermatologe privatpatienten", "kinderarzt neue patienten"] },
    { name: "doctors", focus: "Practices win patients through specialty and location. Factual medical content, accurate practice details, online booking and compliant healthcare advertising form the basis.", searches: ["gp near me", "orthopaedist appointment", "dermatologist private patients", "paediatrician new patients"] }),
  industry("rechtsanwaelte",
    { name: "Rechtsanwälte", focus: "Mandanten suchen mit einem konkreten Problem. Fundierte Ratgeber je Rechtsgebiet, Vertrauenssignale und lokale Sichtbarkeit führen zur Erstberatung – im Rahmen des anwaltlichen Berufsrechts.", searches: ["anwalt arbeitsrecht", "fachanwalt familienrecht", "kündigung anwalt", "erstberatung anwalt kosten"] },
    { name: "law firms", focus: "Clients search with a specific problem. Solid guides per practice area, trust signals and local visibility lead to a first consultation, within professional conduct rules.", searches: ["employment lawyer", "family law specialist", "dismissal lawyer", "initial consultation fees"] }),
  industry("steuerberater",
    { name: "Steuerberater", focus: "Gesucht werden Kanzleien mit passender Spezialisierung. Seiten zu Zielgruppen wie Selbstständigen, Ärzten oder E-Commerce und aktuelle Fachbeiträge bringen die richtigen Mandate.", searches: ["steuerberater in der nähe", "steuerberater für selbstständige", "steuerberater e-commerce", "steuerberater existenzgründung"] },
    { name: "tax advisors", focus: "People look for a firm with the right specialism. Pages for audiences such as freelancers, doctors or e-commerce, plus current articles, attract suitable mandates.", searches: ["tax advisor near me", "tax advisor for freelancers", "e-commerce tax advisor", "start-up tax advice"] }),
  industry("immobilienmakler",
    { name: "Immobilienmakler", focus: "Der wertvollste Lead ist der Verkäufer. Stadtteilseiten, Marktberichte und Bewertungsangebote machen Sie dort sichtbar, wo Eigentümer recherchieren.", searches: ["immobilienmakler in der nähe", "haus verkaufen", "immobilienbewertung kostenlos", "wohnung verkaufen makler"] },
    { name: "estate agents", focus: "The most valuable lead is the seller. District pages, market reports and valuation offers make you visible where owners research.", searches: ["estate agent near me", "sell my house", "free property valuation", "agent to sell flat"] }),
  industry("handwerker",
    { name: "Handwerker", focus: "Kunden suchen kurzfristig und lokal. Ein starkes Google-Unternehmensprofil, Leistungsseiten je Gewerk, Referenzfotos und schnelle Kontaktwege auf dem Smartphone bringen Aufträge.", searches: ["elektriker in der nähe", "sanitär notdienst", "dachdecker angebot", "maler kosten"] },
    { name: "trades businesses", focus: "Customers search urgently and locally. A strong Google Business Profile, pages per trade, project photos and fast mobile contact bring jobs.", searches: ["electrician near me", "emergency plumber", "roofer quote", "painter cost"] }),
  industry("onlineshops",
    { name: "Onlineshops", focus: "Im E-Commerce entscheiden Kategorie- und Produktseiten. Saubere Struktur, strukturierte Daten, Ladezeit und die Vermeidung doppelter Inhalte bringen organische Verkäufe.", searches: ["produkt online kaufen", "kategorie bestseller", "produktvergleich", "marke günstig bestellen"] },
    { name: "online shops", focus: "Category and product pages decide in e-commerce. Clean structure, structured data, speed and no duplicate content drive organic sales.", searches: ["buy product online", "category bestsellers", "product comparison", "order brand cheaply"] }),
  industry("saas",
    { name: "SaaS-Unternehmen", focus: "SaaS-Käufer recherchieren lange. Vergleichs-, Integrations- und Anwendungsfallseiten zusammen mit Fachinhalten füllen die Pipeline mit Demo-Anfragen.", searches: ["software für teams", "tool alternative", "software vergleich", "integration crm"] },
    { name: "SaaS companies", focus: "SaaS buyers research for a long time. Comparison, integration and use-case pages with expert content fill the pipeline with demo requests.", searches: ["software for teams", "tool alternative", "software comparison", "crm integration"] }),
  industry("restaurants",
    { name: "Restaurants", focus: "Gäste entscheiden über Karte, Fotos, Bewertungen und Entfernung. Ein gepflegtes Profil bei Google Maps, die Speisekarte als Webseite und Reservierungslinks sind entscheidend.", searches: ["restaurant in der nähe", "italienisch essen", "brunch reservieren", "restaurant für feiern"] },
    { name: "restaurants", focus: "Guests decide on menu, photos, reviews and distance. A maintained Google Maps profile, a web-page menu and booking links are key.", searches: ["restaurant near me", "italian food", "book brunch", "restaurant for parties"] }),
  industry("hotels",
    { name: "Hotels", focus: "Mehr Direktbuchungen bedeuten weniger Portalprovision. Zimmer- und Anlassseiten, Inhalte zur Umgebung und lokale Sichtbarkeit stärken Ihren eigenen Buchungsweg.", searches: ["hotel zentrum", "hotel mit parkplatz", "wellnesshotel wochenende", "tagungshotel"] },
    { name: "hotels", focus: "More direct bookings mean less portal commission. Room and occasion pages, local-area content and local visibility strengthen your own booking path.", searches: ["central hotel", "hotel with parking", "spa weekend", "conference hotel"] }),
  industry("photovoltaik",
    { name: "Photovoltaik-Anbieter", focus: "Interessenten vergleichen Kosten, Förderung und Speicher. Aktuelle Ratgeber, regionale Seiten und Referenzanlagen erzeugen qualifizierte Anfragen.", searches: ["photovoltaik kosten", "solaranlage mit speicher", "pv förderung", "solarteur in der nähe"] },
    { name: "solar companies", focus: "Prospects compare cost, funding and storage. Current guides, regional pages and reference installations create qualified enquiries.", searches: ["solar panel cost", "solar with battery", "solar funding", "solar installer near me"] }),
  industry("autohaeuser",
    { name: "Autohäuser", focus: "Käufer suchen Modell, Angebot und Werkstatt in der Nähe. Fahrzeug- und Serviceseiten sowie Profile je Standort bringen Probefahrten und Werkstatttermine.", searches: ["gebrauchtwagen in der nähe", "autohaus angebot", "probefahrt vereinbaren", "werkstatt termin"] },
    { name: "car dealerships", focus: "Buyers look for model, offer and workshop nearby. Vehicle and service pages plus a profile per location bring test drives and bookings.", searches: ["used cars near me", "dealer offers", "book test drive", "service appointment"] }),
  industry("fitnessstudios",
    { name: "Fitnessstudios", focus: "Mitglieder suchen im direkten Umkreis. Lokales SEO, Kursseiten, Bewertungen und ein klares Probetraining-Angebot füllen Ihr Studio.", searches: ["fitnessstudio in der nähe", "probetraining", "yoga kurs", "fitnessstudio preise"] },
    { name: "fitness studios", focus: "Members search close to home. Local SEO, class pages, reviews and a clear trial offer fill your studio.", searches: ["gym near me", "free trial session", "yoga class", "gym prices"] }),
  industry("maschinenbau",
    { name: "Maschinenbau", focus: "Einkäufer und Ingenieure suchen sehr spezifisch. Produkt- und Anwendungsseiten, technische Daten, mehrsprachiges SEO und Whitepaper liefern hochwertige B2B-Leads.", searches: ["sondermaschinenbau", "cnc lohnfertigung", "maschine hersteller", "automatisierung lösung"] },
    { name: "mechanical engineering", focus: "Buyers and engineers search very specifically. Product and application pages, technical data, multilingual SEO and whitepapers deliver quality B2B leads.", searches: ["special machine builder", "cnc contract manufacturing", "machine manufacturer", "automation solution"] }),
];

export const landingSlugs = landings.map((l) => l.slug);

/** Localised page text for one landing page. */
export function getLanding(slug: string, lang: Lang) {
  const l = landings.find((x) => x.slug === slug);
  if (!l) return;
  const t = l[lang];
  const city = l.kind === "city";
  const de = lang === "de";
  const where = city ? (de ? `in ${t.name}` : `in ${t.name}`) : de ? `für ${t.name}` : `for ${t.name}`;
  return {
    kind: l.kind,
    ...t,
    title: de ? `SEO Agentur ${where}` : `SEO agency ${where}`,
    intro: de ? `Mehr Sichtbarkeit bei Google und mehr Anfragen – mit SEO ${where}.` : `More visibility on Google and more enquiries with SEO ${where}.`,
    focusTitle: city ? (de ? `SEO für den Standort ${t.name}` : `SEO for ${t.name}`) : de ? `Worauf es für ${t.name} ankommt` : `What matters for ${t.name}`,
    searchTitle: de ? "Beispiele für Suchanfragen" : "Example searches",
    faqs: de
      ? [
          { q: `Was kostet SEO ${where}?`, a: "Unsere SEO-Pakete beginnen bei 259 € pro Monat (Bronze), Silver kostet 432 € und Gold 865 €. Die Mindestlieferzeit beträgt 6 Monate." },
          { q: "Wie lange dauert es, bis SEO wirkt?", a: "Meist mehrere Monate, abhängig von Wettbewerb, Alter der Website und den umgesetzten Maßnahmen." },
          { q: "Garantieren Sie Platz 1 bei Google?", a: "Nein. Rankings hängen von Faktoren ab, die niemand kontrolliert. Wir arbeiten transparent und berichten regelmäßig über die Entwicklung." },
        ]
      : [
          { q: `What does SEO ${where} cost?`, a: "Our SEO plans start at €259 per month (Bronze); Silver is €432 and Gold €865. The minimum delivery period is 6 months." },
          { q: "How long until SEO works?", a: "Usually several months, depending on competition, the age of the site and the work done." },
          { q: "Do you guarantee position 1 on Google?", a: "No. Rankings depend on factors nobody controls. We work transparently and report progress regularly." },
        ],
  };
}
