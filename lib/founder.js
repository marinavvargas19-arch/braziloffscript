// Founder copy in every language: the "Meet Marina" section on /about and the
// short bio at the end of each blog post. Written with Marina (Dec 2026).

export const FOUNDER_ANCHOR = "marina";
// Marina's own author page (linked from every blog post byline).
export const AUTHOR_PATH = "/about/marina";
export const FOUNDER_PHOTO = "/marina-vargas.jpg";
export const FOUNDER_AVATAR = "/marina-vargas-avatar.jpg";
export const FOUNDER_INSTAGRAM = "https://www.instagram.com/marina.offscript/";
export const AGENCY_INSTAGRAM = "https://www.instagram.com/offscriptbrazil/";

// Marina's own travel photos shown under the founder text (add more here).
const LENCOIS = { en: "Lençóis Maranhenses", es: "Lençóis Maranhenses", pt: "Lençóis Maranhenses", fr: "Lençóis Maranhenses", it: "Lençóis Maranhenses" };
const TRIPS = [
  { src: "/marina/lencois-lagoon.jpg", place: LENCOIS },
  { src: "/marina/rio-selaron.jpg", place: { en: "Selarón Steps, Rio de Janeiro", es: "Escalera Selarón, Río de Janeiro", pt: "Escadaria Selarón, Rio de Janeiro", fr: "Escalier Selarón, Rio de Janeiro", it: "Scalinata Selarón, Rio de Janeiro" } },
  { src: "/marina/lencois-dunes-sunset.jpg", place: LENCOIS },
  { src: "/marina/salvador-itapua.jpg", place: { en: "Itapuã Lighthouse, Salvador", es: "Faro de Itapuã, Salvador", pt: "Farol de Itapuã, Salvador", fr: "Phare d'Itapuã, Salvador", it: "Faro di Itapuã, Salvador" } },
  { src: "/marina/lencois-floating.jpg", place: LENCOIS },
  { src: "/marina/vila-velha.jpg", place: { en: "Vila Velha, Espírito Santo", es: "Vila Velha, Espírito Santo", pt: "Vila Velha, Espírito Santo", fr: "Vila Velha, Espírito Santo", it: "Vila Velha, Espírito Santo" } },
];

export function founderTrips(locale = "en") {
  return TRIPS.map(t => ({ src: t.src, place: t.place[locale] || t.place.en }));
}

const COPY = {
  en: {
    eyebrow: "Who plans your trip",
    title: "Meet Marina",
    role: "Founder of Brazil Off Script",
    paragraphs: [
      "I'm Marina Vargas, an economist who spent years as a product manager at fintech companies. That's where I learned that two people can ask for the same thing and need something completely different. Noticing that difference was my job, and it turned out to be what I love most: seeing each person as who they are, not as one more client. It's exactly what I do when I plan your trip.",
      "I've always loved organizing things. Long before Brazil Off Script, I was the friend people messaged before a trip: which beach is worth the drive, where to stay, how many days are enough. I did it for free, just because I enjoyed it.",
      "So I made it my job.",
      "When I travel, I want to understand the place: its history, its culture, what people eat at home. I look for restaurants where the food tells you something about the region, and for places that are mostly visited by locals.",
      "I don't skip the famous sights. The main cities and the classic routes are part of the plan. But every trip also has a few things that go off script, and those are usually what people remember most. That's the idea behind the name.",
      "From product management I kept my way of working: first I get to know how you like to travel, then I design an itinerary that makes sense for you, with the best options and nothing you don't need. I also use technology in your favor: you get a complete, easy-to-follow itinerary, with curated lists of restaurants, experiences and tips for every stop. The rest is Brazil.",
    ],
    myInstagram: "My Instagram",
    agencyInstagram: "Brazil Off Script on Instagram",
    photoAlt: "Marina Vargas, founder of Brazil Off Script, in the mountains of Brazil",
  },
  es: {
    eyebrow: "Quién planifica tu viaje",
    title: "Conoce a Marina",
    role: "Fundadora de Brazil Off Script",
    paragraphs: [
      "Soy Marina Vargas, economista, y durante años trabajé como product manager en empresas fintech. Ahí aprendí que dos personas pueden pedir lo mismo y necesitar algo completamente distinto. Notar esa diferencia era mi trabajo, y resultó ser lo que más me gusta: ver a cada persona como es, no como un cliente más. Es exactamente lo que hago cuando planifico tu viaje.",
      "Siempre me ha encantado organizar. Mucho antes de Brazil Off Script, yo era la amiga a la que todos escribían antes de un viaje: qué playa vale la pena, dónde alojarse, cuántos días son suficientes. Lo hacía gratis, simplemente porque me gustaba.",
      "Así que lo convertí en mi trabajo.",
      "Cuando viajo, quiero entender el lugar: su historia, su cultura, lo que la gente come en casa. Busco restaurantes donde la comida te cuenta algo de la región y lugares frecuentados sobre todo por la gente local.",
      "No dejo fuera los lugares famosos: las ciudades principales y las rutas clásicas también forman parte del plan. Pero cada viaje tiene algunas cosas que se salen del guion, y normalmente son las que más se recuerdan. Esa es la idea detrás del nombre.",
      "De mis años como product manager me quedó una forma de trabajar: primero entiendo de verdad cómo te gusta viajar y después diseño un itinerario que tenga sentido para ti, con las mejores opciones y sin nada que sobre. Y uso la tecnología a tu favor: recibes un itinerario completo y fácil de seguir, con listas curadas de restaurantes, experiencias y consejos para cada parada. El resto lo pone Brasil.",
    ],
    myInstagram: "Mi Instagram",
    agencyInstagram: "Brazil Off Script en Instagram",
    photoAlt: "Marina Vargas, fundadora de Brazil Off Script, en las montañas de Brasil",
  },
  pt: {
    eyebrow: "Quem planeja a sua viagem",
    title: "Prazer, Marina",
    role: "Fundadora da Brazil Off Script",
    paragraphs: [
      "Eu sou a Marina Vargas, economista, e passei anos como product manager em empresas de fintech. Foi lá que aprendi que duas pessoas podem pedir a mesma coisa e precisar de algo completamente diferente. Perceber essa diferença era o meu trabalho, e acabou sendo o que eu mais gosto de fazer: enxergar cada pessoa como ela é, não como mais um cliente. É exatamente isso que eu faço quando planejo a sua viagem.",
      "Sempre adorei organizar as coisas. Muito antes da Brazil Off Script, eu era a amiga para quem todo mundo mandava mensagem antes de viajar: qual praia vale o caminho, onde ficar, quantos dias são suficientes. Eu fazia de graça, só porque gostava.",
      "Então transformei isso no meu trabalho.",
      "Quando eu viajo, quero entender o lugar: a história, a cultura, o que as pessoas comem em casa. Procuro restaurantes em que a comida conta alguma coisa sobre a região e lugares frequentados principalmente por quem mora ali.",
      "Os lugares famosos não ficam de fora: as principais cidades e as rotas clássicas fazem parte do plano. Mas toda viagem também tem algumas coisas fora do roteiro, e normalmente são essas que as pessoas mais lembram. É essa a ideia por trás do nome.",
      "Da época de product manager ficou o meu jeito de trabalhar: primeiro eu entendo de verdade o seu perfil de viagem, depois monto um roteiro que faça sentido para você, com as melhores opções e sem complicação. E uso a tecnologia a seu favor: você recebe um roteiro completo e fácil de seguir, com listas com curadoria de restaurantes, experiências e dicas para cada parada. O resto fica por conta do Brasil.",
    ],
    myInstagram: "Meu Instagram",
    agencyInstagram: "Brazil Off Script no Instagram",
    photoAlt: "Marina Vargas, fundadora da Brazil Off Script, nas montanhas do Brasil",
  },
  fr: {
    eyebrow: "Qui organise votre voyage",
    title: "Je suis Marina",
    role: "Fondatrice de Brazil Off Script",
    paragraphs: [
      "Je m'appelle Marina Vargas, je suis économiste et j'ai passé des années comme product manager dans des entreprises de la fintech. C'est là que j'ai appris que deux personnes peuvent demander la même chose et avoir besoin de quelque chose de complètement différent. Repérer cette différence, c'était mon travail, et c'est devenu ce que je préfère : voir chaque personne telle qu'elle est, et pas comme un client de plus. C'est exactement ce que je fais quand j'organise votre voyage.",
      "J'ai toujours adoré organiser. Bien avant Brazil Off Script, j'étais l'amie à qui tout le monde écrivait avant un voyage : quelle plage vaut le détour, où dormir, combien de jours prévoir. Je le faisais gratuitement, simplement parce que j'aimais ça.",
      "Alors j'en ai fait mon métier.",
      "Quand je voyage, j'ai envie de comprendre l'endroit : son histoire, sa culture, ce que les gens mangent chez eux. Je cherche des restaurants où la cuisine raconte quelque chose de la région, et des lieux fréquentés surtout par les habitants.",
      "Je ne fais pas l'impasse sur les sites célèbres : les grandes villes et les itinéraires classiques font partie du programme. Mais chaque voyage comporte aussi quelques moments hors du scénario, et ce sont souvent ceux dont on se souvient le plus. C'est l'idée derrière le nom.",
      "De mes années de product manager, j'ai gardé ma façon de travailler : d'abord, je prends le temps de comprendre comment vous aimez voyager, puis je conçois un itinéraire qui a du sens pour vous, avec les meilleures options et rien de superflu. Et j'utilise la technologie à votre avantage : vous recevez un itinéraire complet et facile à suivre, avec des listes sélectionnées de restaurants, d'expériences et de conseils pour chaque étape. Le reste, c'est le Brésil.",
    ],
    myInstagram: "Mon Instagram",
    agencyInstagram: "Brazil Off Script sur Instagram",
    photoAlt: "Marina Vargas, fondatrice de Brazil Off Script, dans les montagnes du Brésil",
  },
  it: {
    eyebrow: "Chi organizza il tuo viaggio",
    title: "Piacere, Marina",
    role: "Fondatrice di Brazil Off Script",
    paragraphs: [
      "Sono Marina Vargas, economista, e ho passato anni come product manager in aziende fintech. Lì ho imparato che due persone possono chiedere la stessa cosa e avere bisogno di qualcosa di completamente diverso. Cogliere quella differenza era il mio lavoro, e si è rivelato ciò che amo di più: vedere ogni persona per quello che è, non come un cliente in più. È esattamente quello che faccio quando organizzo il tuo viaggio.",
      "Ho sempre adorato organizzare. Molto prima di Brazil Off Script, ero l'amica a cui tutti scrivevano prima di partire: quale spiaggia vale il viaggio, dove dormire, quanti giorni bastano. Lo facevo gratis, solo perché mi piaceva.",
      "Così l'ho trasformato nel mio lavoro.",
      "Quando viaggio, voglio capire il posto: la sua storia, la sua cultura, cosa mangia la gente a casa. Cerco ristoranti in cui il cibo racconta qualcosa della regione e luoghi frequentati soprattutto dalla gente del posto.",
      "I luoghi famosi non restano fuori: le città principali e i percorsi classici fanno parte del programma. Ma ogni viaggio ha anche qualche momento fuori copione, ed è di solito quello che si ricorda di più. È questa l'idea dietro al nome.",
      "Dagli anni da product manager mi è rimasto il mio modo di lavorare: prima capisco davvero come ti piace viaggiare, poi creo un itinerario che abbia senso per te, con le opzioni migliori e niente di superfluo. E uso la tecnologia a tuo favore: ricevi un itinerario completo e facile da seguire, con liste selezionate di ristoranti, esperienze e consigli per ogni tappa. Il resto lo fa il Brasile.",
    ],
    myInstagram: "Il mio Instagram",
    agencyInstagram: "Brazil Off Script su Instagram",
    photoAlt: "Marina Vargas, fondatrice di Brazil Off Script, sulle montagne del Brasile",
  },
};

export function founderCopy(locale = "en") {
  return COPY[locale] || COPY.en;
}
