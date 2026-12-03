// SEO helpers: page titles/descriptions and schema.org structured data (JSON-LD).
import { SITE } from "@/lib/data";

export const ORIGIN = "https://www.braziloffscript.com";

// Plain place names, used to build titles people actually search for.
export const PLACE = {
  rio:       { en: "Rio de Janeiro",       es: "Río de Janeiro",       pt: "Rio de Janeiro",       fr: "Rio de Janeiro",        it: "Rio de Janeiro" },
  bahia:     { en: "Bahia & Trancoso",     es: "Bahía y Trancoso",     pt: "Bahia e Trancoso",     fr: "Bahia et Trancoso",     it: "Bahia e Trancoso" },
  amazon:    { en: "Amazon Rainforest",    es: "Amazonía",             pt: "Amazônia",             fr: "Amazonie",              it: "Amazzonia" },
  foz:       { en: "Iguaçu Falls",         es: "Cataratas del Iguazú", pt: "Cataratas do Iguaçu",  fr: "Chutes d'Iguaçu",       it: "Cascate dell'Iguazú" },
  pantanal:  { en: "Pantanal & Bonito",    es: "Pantanal y Bonito",    pt: "Pantanal e Bonito",    fr: "Pantanal et Bonito",    it: "Pantanal e Bonito" },
  jalapao:   { en: "Jalapão",              es: "Jalapão",              pt: "Jalapão",              fr: "Jalapão",               it: "Jalapão" },
  noronha:   { en: "Fernando de Noronha",  es: "Fernando de Noronha",  pt: "Fernando de Noronha",  fr: "Fernando de Noronha",   it: "Fernando de Noronha" },
  lencois:   { en: "Lençóis Maranhenses",  es: "Lençóis Maranhenses",  pt: "Lençóis Maranhenses",  fr: "Lençóis Maranhenses",   it: "Lençóis Maranhenses" },
  northeast: { en: "Alagoas & Maragogi",   es: "Alagoas y Maragogi",   pt: "Alagoas e Maragogi",   fr: "Alagoas et Maragogi",   it: "Alagoas e Maragogi" },
};

const LANG = { en: "en", es: "es", pt: "pt-BR", fr: "fr", it: "it" };
const pick = (map, locale) => map?.[locale] ?? map?.en;

// ---- Social previews (WhatsApp, X, LinkedIn, AI answer cards) ----

export const DEFAULT_OG_IMAGE = `${ORIGIN}/blog/brazil-travel-guide-og.jpg`;

const absolute = src => !src ? DEFAULT_OG_IMAGE : src.startsWith("http") ? src : ORIGIN + src;

export function socialMeta(title, description, image) {
  const url = absolute(image);
  return {
    openGraph: { title, description, type: "website", siteName: SITE.name, images: [url] },
    twitter: { card: "summary_large_image", title, description, images: [url] },
  };
}

// Search engines show ~155 characters; cut at a word boundary instead of mid-word.
export function clipDescription(text, max = 158) {
  if (!text || text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "") + "…";
}

// Search-friendly titles for the packaged itineraries (their display names are poetic).
const TOUR_SEO_TITLE = {
  "best-of-brazil-10-days":   { en: "Best of Brazil in 10 Days: Rio & Trancoso Itinerary", es: "Lo mejor de Brasil en 10 días: Río y Trancoso", pt: "O melhor do Brasil em 10 dias: Rio e Trancoso", fr: "Le meilleur du Brésil en 10 jours : Rio et Trancoso", it: "Il meglio del Brasile in 10 giorni: Rio e Trancoso" },
  "women-who-explore":        { en: "Lençóis Maranhenses Women's Trip (6 Days)", es: "Viaje para mujeres a Lençóis Maranhenses (6 días)", pt: "Viagem para mulheres nos Lençóis Maranhenses (6 dias)", fr: "Voyage entre femmes aux Lençóis Maranhenses (6 jours)", it: "Viaggio per donne ai Lençóis Maranhenses (6 giorni)" },
  "lencois-women-trek":       { en: "Lençóis Maranhenses Trek for Women (7 Days)", es: "Trekking en Lençóis Maranhenses para mujeres (7 días)", pt: "Travessia dos Lençóis Maranhenses para mulheres (7 dias)", fr: "Trek aux Lençóis Maranhenses entre femmes (7 jours)", it: "Trekking ai Lençóis Maranhenses per donne (7 giorni)" },
  "rio-for-women":            { en: "Rio de Janeiro Women's Trip (6 Days)", es: "Viaje para mujeres a Río de Janeiro (6 días)", pt: "Viagem para mulheres no Rio de Janeiro (6 dias)", fr: "Voyage entre femmes à Rio de Janeiro (6 jours)", it: "Viaggio per donne a Rio de Janeiro (6 giorni)" },
  "amazon-women-exploration": { en: "Amazon Rainforest Women's Trip (7 Days)", es: "Viaje para mujeres a la Amazonía (7 días)", pt: "Viagem para mulheres na Amazônia (7 dias)", fr: "Voyage entre femmes en Amazonie (7 jours)", it: "Viaggio per donne in Amazzonia (7 giorni)" },
  "honeymoon-brazil":         { en: "Brazil Honeymoon: Trancoso or Fernando de Noronha", es: "Luna de miel en Brasil: Trancoso o Fernando de Noronha", pt: "Lua de mel no Brasil: Trancoso ou Fernando de Noronha", fr: "Lune de miel au Brésil : Trancoso ou Fernando de Noronha", it: "Luna di miele in Brasile: Trancoso o Fernando de Noronha" },
};

const DEST_TITLE = {
  en: p => `${p} Tailor-Made Trips & Local Travel Tips`,
  es: p => `${p}: viajes a medida y consejos locales`,
  pt: p => `${p}: viagens sob medida e dicas locais`,
  fr: p => `${p} : voyages sur mesure et conseils locaux`,
  it: p => `${p}: viaggi su misura e consigli locali`,
};
const TOUR_TITLE = {
  en: (p, d) => `${p} Private Itinerary (${d} Days)`,
  es: (p, d) => `Itinerario a medida por ${p} (${d} días)`,
  pt: (p, d) => `Roteiro privativo: ${p} (${d} dias)`,
  fr: (p, d) => `Itinéraire privé : ${p} (${d} jours)`,
  it: (p, d) => `Itinerario privato: ${p} (${d} giorni)`,
};
const TOUR_DESC = {
  en: d => `Private ${d}-day itinerary, fully tailor-made by a local expert.`,
  es: d => `Itinerario privado de ${d} días, totalmente a medida y diseñado por una experta local.`,
  pt: d => `Roteiro privativo de ${d} dias, totalmente sob medida, criado por uma especialista local.`,
  fr: d => `Itinéraire privé de ${d} jours, entièrement sur mesure, conçu par une experte locale.`,
  it: d => `Itinerario privato di ${d} giorni, completamente su misura, creato da un'esperta locale.`,
};

export const CATEGORY_TITLE = {
  "beyond-the-obvious": { en: "Beyond the Obvious: Iconic Brazil, Done Differently", es: "Más allá de lo obvio: el Brasil icónico, vivido de otra forma", pt: "Além do óbvio: o Brasil icônico, vivido de outro jeito", fr: "Hors des sentiers battus : le Brésil iconique, autrement", it: "Oltre l'ovvio: il Brasile iconico, vissuto diversamente" },
  "the-explorer":       { en: "The Explorer: Brazil Wildlife & Nature Trips",         es: "El explorador: viajes de naturaleza y fauna en Brasil",     pt: "O explorador: viagens de natureza e vida selvagem no Brasil", fr: "L'explorateur : voyages nature et faune au Brésil", it: "L'esploratore: viaggi natura e fauna in Brasile" },
  "paradise-found":     { en: "Paradise Found: Brazil's Best Beaches & Lagoons",     es: "Paraíso encontrado: las mejores playas y lagunas de Brasil", pt: "Paraíso encontrado: as melhores praias e lagoas do Brasil",  fr: "Paradis trouvé : les plus belles plages et lagunes du Brésil", it: "Paradiso ritrovato: le spiagge e le lagune più belle del Brasile" },
};

export function categoryTitle(slug, name, locale = "en") {
  return pick(CATEGORY_TITLE[slug], locale) || name;
}

export function placeName(slug, locale = "en") {
  return pick(PLACE[slug], locale);
}

export function destinationTitle(slug, name, locale = "en") {
  const place = pick(PLACE[slug], locale);
  return place ? (DEST_TITLE[locale] || DEST_TITLE.en)(place) : name;
}

export function tourTitle(tour, locale = "en") {
  const seo = pick(TOUR_SEO_TITLE[tour.slug], locale);
  if (seo) return seo;
  const place = pick(PLACE[tour.slug], locale);
  return place ? (TOUR_TITLE[locale] || TOUR_TITLE.en)(place, tour.days) : tour.title;
}

export function tourDescription(tour, locale = "en") {
  if (!tour) return undefined;
  const lead = tour.days ? (TOUR_DESC[locale] || TOUR_DESC.en)(tour.days) + " " : "";
  return clipDescription(lead + (tour.blurb || ""));
}

export const PAGE_SEO = {
  about: {
    en: ["About Us: A Local Brazil Travel Agency", "Meet Brazil Off Script: a Brazilian, locally run travel agency founded by Marina Vargas, designing slow, authentic, tailor-made journeys for international travelers."],
    es: ["Sobre nosotros: una agencia local en Brasil", "Conoce Brazil Off Script: una agencia de viajes brasileña fundada por Marina Vargas que diseña viajes a medida, auténticos y sin prisas para viajeros internacionales."],
    pt: ["Sobre nós: uma agência de viagens local no Brasil", "Conheça a Brazil Off Script: agência de viagens brasileira fundada por Marina Vargas, que cria roteiros sob medida, autênticos e sem pressa pelo Brasil."],
    fr: ["À propos : une agence de voyage locale au Brésil", "Découvrez Brazil Off Script : une agence de voyage brésilienne fondée par Marina Vargas, qui conçoit des voyages sur mesure, authentiques et sans hâte."],
    it: ["Chi siamo: un'agenzia di viaggi locale in Brasile", "Scopri Brazil Off Script: un'agenzia di viaggi brasiliana fondata da Marina Vargas che crea viaggi su misura, autentici e senza fretta."],
  },
  faq: {
    en: ["Brazil Travel FAQ: Safety, Costs & Planning", "Answers to the questions travelers ask before a trip to Brazil: how far ahead to plan, safety, typical daily costs, flights, dietary needs, families and cancellations."],
    es: ["Preguntas frecuentes sobre viajar a Brasil", "Respuestas a las dudas más comunes antes de viajar a Brasil: con cuánta antelación planificar, seguridad, costes, vuelos, dietas, familias y cancelaciones."],
    pt: ["Perguntas frequentes: viajar pelo Brasil", "Respostas às dúvidas mais comuns antes de uma viagem pelo Brasil: antecedência, segurança, custos, voos, restrições alimentares, famílias e cancelamentos."],
    fr: ["FAQ voyage au Brésil : sécurité, budget, organisation", "Les réponses aux questions qu'on se pose avant un voyage au Brésil : quand réserver, sécurité, budget, vols, régimes alimentaires, familles et annulations."],
    it: ["FAQ viaggio in Brasile: sicurezza, costi e organizzazione", "Le risposte alle domande più comuni prima di un viaggio in Brasile: quando prenotare, sicurezza, costi, voli, esigenze alimentari, famiglie e cancellazioni."],
  },
  contact: {
    en: ["Contact a Local Brazil Travel Expert", "Get in touch with Brazil Off Script by WhatsApp or email and start planning a private, tailor-made trip to Brazil with a local expert."],
    es: ["Contacto con una experta local en Brasil", "Escríbenos por WhatsApp o correo y empieza a planificar un viaje privado y a medida por Brasil con una experta local."],
    pt: ["Contato: planeje sua viagem pelo Brasil", "Fale com a Brazil Off Script por WhatsApp ou e-mail e comece a planejar uma viagem privativa e sob medida pelo Brasil."],
    fr: ["Contacter une experte locale du Brésil", "Contactez Brazil Off Script par WhatsApp ou e-mail et commencez à préparer un voyage privé et sur mesure au Brésil."],
    it: ["Contatta un'esperta locale del Brasile", "Contatta Brazil Off Script via WhatsApp o e-mail e inizia a organizzare un viaggio privato e su misura in Brasile."],
  },
  start: {
    en: ["Start Planning Your Brazil Trip", "Tell us how you like to travel and receive a first tailor-made Brazil itinerary proposal from a local expert within 48 hours, with no commitment."],
    es: ["Empieza a planificar tu viaje a Brasil", "Cuéntanos cómo te gusta viajar y recibe en 48 horas una primera propuesta de itinerario a medida por Brasil, sin compromiso."],
    pt: ["Comece a planejar sua viagem pelo Brasil", "Conte como você gosta de viajar e receba em até 48 horas uma primeira proposta de roteiro sob medida pelo Brasil, sem compromisso."],
    fr: ["Commencez à préparer votre voyage au Brésil", "Dites-nous comment vous aimez voyager et recevez sous 48 heures une première proposition d'itinéraire sur mesure, sans engagement."],
    it: ["Inizia a organizzare il tuo viaggio in Brasile", "Raccontaci come ami viaggiare e ricevi entro 48 ore una prima proposta di itinerario su misura in Brasile, senza impegno."],
  },
  quiz: {
    en: ["Find Your Brazil Trip: 60-Second Travel Quiz", "Answer a few quick questions about your style and pace and get matched with the Brazil destinations and journeys that fit you best."],
    es: ["Descubre tu viaje a Brasil en 60 segundos", "Responde unas preguntas rápidas sobre tu estilo y ritmo de viaje y descubre los destinos y viajes por Brasil que mejor encajan contigo."],
    pt: ["Descubra sua viagem pelo Brasil em 60 segundos", "Responda a algumas perguntas rápidas sobre seu estilo e ritmo de viagem e descubra os destinos e roteiros pelo Brasil que mais combinam com você."],
    fr: ["Trouvez votre voyage au Brésil en 60 secondes", "Répondez à quelques questions sur votre style et votre rythme, et découvrez les destinations et voyages au Brésil qui vous correspondent."],
    it: ["Trova il tuo viaggio in Brasile in 60 secondi", "Rispondi a poche domande sul tuo stile e ritmo di viaggio e scopri le destinazioni e i viaggi in Brasile più adatti a te."],
  },
  quizDiscovery: {
    en: ["Which Brazil Is Calling You? Destination Quiz", "A short, visual quiz that reveals which side of Brazil suits you — beaches, wildlife, culture or adventure — and where to start planning."],
    es: ["¿Qué Brasil te está llamando? Test de destinos", "Un test visual y rápido que revela qué Brasil encaja contigo — playas, naturaleza, cultura o aventura — y por dónde empezar a planificar."],
    pt: ["Qual Brasil está chamando você? Quiz de destinos", "Um quiz rápido e visual que mostra qual Brasil combina com você — praias, natureza, cultura ou aventura — e por onde começar a planejar."],
    fr: ["Quel Brésil vous appelle ? Quiz des destinations", "Un quiz court et visuel qui révèle le Brésil qui vous ressemble — plages, faune, culture ou aventure — et par où commencer."],
    it: ["Quale Brasile ti sta chiamando? Quiz delle destinazioni", "Un quiz breve e visivo che rivela il Brasile più adatto a te — spiagge, natura, cultura o avventura — e da dove iniziare."],
  },
  talk: {
    en: ["Talk to a Local Brazil Travel Expert", "Book a free call with a local Brazil travel expert — a real person, not a call center — to shape your private, tailor-made trip."],
    es: ["Habla con una experta local en viajes a Brasil", "Reserva una llamada gratuita con una experta local — una persona real, no un call center — para diseñar tu viaje privado y a medida por Brasil."],
    pt: ["Fale com uma especialista local em viagens pelo Brasil", "Agende uma conversa gratuita com uma especialista local — uma pessoa de verdade, não uma central de atendimento — para criar sua viagem sob medida."],
    fr: ["Parlez à une experte locale du Brésil", "Réservez un appel gratuit avec une experte locale — une vraie personne, pas un centre d'appels — pour construire votre voyage sur mesure."],
    it: ["Parla con un'esperta locale del Brasile", "Prenota una chiamata gratuita con un'esperta locale — una persona vera, non un call center — per costruire il tuo viaggio su misura."],
  },
  journeys: {
    en: ["Brazil Journeys by Travel Style", "Explore Brazil Off Script journeys by travel style: iconic Brazil done differently, wild nature and wildlife, and barefoot-luxury beaches and lagoons."],
    es: ["Viajes por Brasil según tu estilo", "Explora los viajes de Brazil Off Script según tu estilo: el Brasil icónico vivido de otra forma, naturaleza y fauna, y playas y lagunas de lujo descalzo."],
    pt: ["Viagens pelo Brasil por estilo", "Explore as viagens da Brazil Off Script por estilo: o Brasil icônico vivido de outro jeito, natureza e vida selvagem, e praias e lagoas paradisíacas."],
    fr: ["Voyages au Brésil par style", "Explorez les voyages Brazil Off Script par style : le Brésil iconique autrement, nature et faune sauvage, plages et lagunes paradisiaques."],
    it: ["Viaggi in Brasile per stile", "Esplora i viaggi Brazil Off Script per stile: il Brasile iconico vissuto diversamente, natura e fauna selvatica, spiagge e lagune da sogno."],
  },
  tours: {
    en: ["Brazil Tours & Private Itineraries", "Browse private, fully customizable Brazil itineraries: Rio, Bahia, the Amazon, Pantanal & Bonito, Iguaçu Falls, Jalapão, Fernando de Noronha, Lençóis Maranhenses and more."],
    es: ["Viajes e itinerarios privados por Brasil", "Descubre itinerarios privados y totalmente personalizables por Brasil: Río, Bahía, la Amazonía, Pantanal y Bonito, Iguazú, Jalapão, Noronha, Lençóis Maranhenses y más."],
    pt: ["Roteiros privativos pelo Brasil", "Conheça roteiros privativos e totalmente personalizáveis pelo Brasil: Rio, Bahia, Amazônia, Pantanal e Bonito, Foz do Iguaçu, Jalapão, Noronha, Lençóis Maranhenses e mais."],
    fr: ["Circuits et itinéraires privés au Brésil", "Découvrez des itinéraires privés et entièrement personnalisables au Brésil : Rio, Bahia, l'Amazonie, le Pantanal et Bonito, Iguaçu, Jalapão, Noronha, Lençóis Maranhenses et plus."],
    it: ["Tour e itinerari privati in Brasile", "Scopri itinerari privati e completamente personalizzabili in Brasile: Rio, Bahia, Amazzonia, Pantanal e Bonito, Iguazú, Jalapão, Noronha, Lençóis Maranhenses e altro."],
  },
};

export function pageMeta(key, locale = "en") {
  const [title, description] = pick(PAGE_SEO[key], locale);
  const short = clipDescription(description);
  return { title, description: short, ...socialMeta(title, short) };
}

// ---- Structured data ----

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${ORIGIN}/#organization`,
  name: SITE.name,
  url: ORIGIN,
  logo: `${ORIGIN}/logo.png`,
  image: `${ORIGIN}/logo.png`,
  slogan: "Real Brazil, curated for you",
  description: "Brazil Off Script is a Brazilian travel agency that designs private, tailor-made trips across Brazil for international travelers, plus corporate events and team offsites.",
  founder: {
    "@type": "Person",
    "@id": `${ORIGIN}/about#marina`,
    name: "Marina Vargas",
    jobTitle: "Founder",
    description: "Economist and former fintech product manager who founded Brazil Off Script to plan private trips across Brazil.",
    url: `${ORIGIN}/about#marina`,
    image: `${ORIGIN}/marina-vargas.jpg`,
    sameAs: ["https://www.instagram.com/marina.offscript/"],
  },
  email: SITE.supportEmail,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", addressRegion: "Espírito Santo", addressCountry: "BR" },
  areaServed: { "@type": "Country", name: "Brazil" },
  knowsLanguage: ["en", "es", "pt", "fr", "it"],
  sameAs: [
    "https://www.instagram.com/offscriptbrazil/",
    "https://x.com/Braziloffscript",
    "https://www.tiktok.com/@braziloffscript",
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${ORIGIN}/#website`,
  name: SITE.name,
  url: ORIGIN,
  publisher: { "@id": `${ORIGIN}/#organization` },
  inLanguage: ["en", "es", "pt-BR", "fr", "it"],
};

export function faqLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function tripLd(tour, path, locale = "en") {
  const ld = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.intro || tour.blurb,
    url: ORIGIN + path,
    inLanguage: LANG[locale] || "en",
    touristType: tour.tags || undefined,
    provider: { "@id": `${ORIGIN}/#organization` },
    itinerary: tour.regions?.length ? {
      "@type": "ItemList",
      itemListElement: tour.regions.map((r, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: r } })),
    } : undefined,
  };
  if (tour.img) ld.image = tour.img.startsWith("http") ? tour.img : ORIGIN + tour.img;
  return ld;
}

// items: [[name, path], ...] — paths relative to the site root.
export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + path })),
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
