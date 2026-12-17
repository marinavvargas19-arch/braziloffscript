import fs from 'node:fs';
import path from 'node:path';
import { languageAlternates, localePath } from '@/lib/i18n';

export const BLOG_ORIGIN = 'https://www.braziloffscript.com';
export const articles = [{
  slug: 'how-many-days-in-salvador-brazil',
  published: '2026-12-17T18:42:00-03:00',
  modified: '2026-12-17T18:42:00-03:00',
  author: 'Marina Vargas',
  cover: 'salvador',
  en: {
    title: "How Many Days in Salvador, Brazil? What to Do, Where to Stay and When to Go (2027)",
    description: "Plan three full days in Salvador, Brazil, or four with a boat trip to Ilha dos Frades. A local's guide to what to do, where to stay and when to go.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "¿Cuántos días en Salvador de Bahía? Qué hacer, dónde alojarse y cuándo ir (2027)",
    description: "Cuántos días en Salvador de Bahía: tres completos, o cuatro con el paseo en barco a Ilha dos Frades. Qué hacer, dónde alojarse y cuándo ir.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Quantos dias ficar em Salvador? O que fazer, onde ficar e quando ir (2027)",
    description: "Quantos dias ficar em Salvador: três dias inteiros, ou quatro com o passeio de barco à Ilha dos Frades. O que fazer, onde ficar e quando ir.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Combien de jours à Salvador de Bahia ? Que faire, où loger et quand partir (2027)",
    description: "Combien de jours à Salvador de Bahia : trois jours pleins, ou quatre avec la sortie en bateau à l’Ilha dos Frades. Que faire, où loger, quand partir.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Quanti giorni a Salvador de Bahia? Cosa fare, dove alloggiare e quando andare (2027)",
    description: "Quanti giorni a Salvador de Bahia: tre giorni pieni, o quattro con la gita in barca a Ilha dos Frades. Cosa fare, dove alloggiare e quando andare.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'womens-world-cup-2027-brazil-travel-guide',
  published: '2026-12-17T18:00:00-03:00',
  modified: '2026-12-17T18:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'maracana',
  en: {
    title: "Women's World Cup 2027 in Brazil: Host Cities, Fixtures and How to Plan Your Trip",
    description: "Women's World Cup 2027 in Brazil: host cities, key fixtures, tickets, visas and weather, plus what to see between matches, from a Brazilian local.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Mundial femenino 2027 en Brasil: sedes, partidos y cómo organizar tu viaje",
    description: "Mundial femenino 2027 en Brasil: sedes, partidos, entradas, visa y clima en cada ciudad, y qué ver entre partidos, según una brasileña.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Copa do Mundo Feminina 2027 no Brasil: cidades-sede, jogos e como montar a sua viagem",
    description: "Copa do Mundo Feminina 2027 no Brasil: cidades-sede, jogos, ingressos, clima em cada sede e o que conhecer entre uma partida e outra.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Coupe du monde féminine 2027 au Brésil : villes hôtes, matchs et comment organiser votre voyage",
    description: "Coupe du monde féminine 2027 au Brésil : villes hôtes, matchs, billets, visa et météo, et que voir entre deux matchs, par une Brésilienne.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Mondiali femminili 2027 in Brasile: città ospitanti, partite e come organizzare il viaggio",
    description: "Mondiali femminili 2027 in Brasile: città ospitanti, partite, biglietti, visto e clima, e cosa vedere tra una partita e l'altra.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'where-to-stay-in-rio-de-janeiro',
  published: '2026-12-15T19:00:00-03:00',
  modified: '2026-12-15T19:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'rioneighborhoods',
  en: {
    title: "Where to Stay in Rio de Janeiro: The Best Neighborhoods for Tourists (2027)",
    description: "Where to stay in Rio de Janeiro: a local's guide to Copacabana, Ipanema, Leblon, Botafogo and Santa Teresa, with metro stops and areas to skip.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Dónde alojarse en Río de Janeiro: los mejores barrios para turistas (2027)",
    description: "Dónde alojarse en Río de Janeiro: guía local de Copacabana, Ipanema, Leblon, Botafogo y Santa Teresa, con estaciones de metro y zonas a evitar.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Onde ficar no Rio de Janeiro: os melhores bairros para turistas (2027)",
    description: "Onde ficar no Rio de Janeiro: guia de quem é daqui para Copacabana, Ipanema, Leblon, Botafogo e Santa Teresa, com estações de metrô e o que evitar.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Où loger à Rio de Janeiro : les meilleurs quartiers pour les touristes (2027)",
    description: "Où loger à Rio de Janeiro : le guide d’une locale sur Copacabana, Ipanema, Leblon, Botafogo et Santa Teresa, avec métro et quartiers à éviter.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Dove alloggiare a Rio de Janeiro: i quartieri migliori per i turisti (2027)",
    description: "Dove alloggiare a Rio de Janeiro: la guida di una locale a Copacabana, Ipanema, Leblon, Botafogo e Santa Teresa, con metro e zone da evitare.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'brazil-travel-tips-first-time',
  published: '2026-12-10T22:30:00-03:00',
  modified: '2026-12-10T22:50:00-03:00',
  author: 'Marina Vargas',
  cover: 'rio',
  en: {
    title: "Brazil Travel Tips for First-Timers: 12 Things to Know Before You Go (2027)",
    description: "First time in Brazil? Visas, plugs and voltage, tipping, water, apps, renting a car and language: the practical tips I give every first-time traveler.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Consejos para viajar a Brasil por primera vez: 12 cosas que debes saber (2027)",
    description: "¿Primer viaje a Brasil? Visa, enchufes y voltaje, propina, agua, apps, alquiler de coche e idioma: los consejos prácticos que doy a cada viajero.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Dicas para viajar ao Brasil pela primeira vez: 12 coisas para saber antes de ir (2027)",
    description: "Primeira viagem ao Brasil? Visto, tomadas e voltagem, gorjeta, água, aplicativos, aluguel de carro e idioma: as dicas práticas que dou a todo viajante.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Conseils pour un premier voyage au Brésil : 12 choses à savoir avant de partir (2027)",
    description: "Premier voyage au Brésil ? Visa, prises et tension, pourboire, eau, applis, location de voiture et langue : les conseils pratiques que je donne à chacun.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Consigli per il primo viaggio in Brasile: 12 cose da sapere prima di partire (2027)",
    description: "Primo viaggio in Brasile? Visto, prese e tensione, mance, acqua, app, noleggio auto e lingua: i consigli pratici che do a ogni viaggiatore.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'trancoso-brazil-travel-guide',
  published: '2026-12-08T14:13:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'trancoso',
  en: {
    title: "Trancoso Brazil Travel Guide: Getting There, Beaches and When to Go (2027)",
    description: "Trancoso, Brazil travel guide: why go, how to get there from Porto Seguro, the best beaches, when to go (and when not to) and how many days.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Trancoso, Brasil: cómo llegar, playas y cuándo ir (guía 2027)",
    description: "Trancoso, Brasil: por qué ir, cómo llegar desde Porto Seguro, las mejores playas, cuándo ir (y cuándo evitarlo) y cuántos días quedarse.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Trancoso, Bahia: como chegar, praias e quando ir (guia 2027)",
    description: "Trancoso, Bahia: por que ir, como chegar de Porto Seguro, melhores praias, quando ir (e quando evitar) e quantos dias, num guia de viagem.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Trancoso, Brésil : guide de voyage pour y aller, ses plages et quand partir (2027)",
    description: "Trancoso, Brésil : pourquoi y aller, comment s'y rendre depuis Porto Seguro, les plus belles plages, quand partir (et quand éviter) et combien de jours.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Trancoso, Brasile: guida di viaggio per arrivarci, le spiagge e quando andare (2027)",
    description: "Trancoso, Brasile: perché andarci, come arrivare da Porto Seguro, le spiagge migliori, quando andare (e quando evitare) e quanti giorni restare.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'lencois-maranhenses-tour',
  published: '2026-12-08T13:22:00-03:00',
  modified: '2026-12-08T14:02:00-03:00',
  author: 'Marina Vargas',
  cover: 'sunset',
  en: {
    title: "Lençóis Maranhenses Tour: Which One to Book, and When (2027)",
    description: "Which Lençóis Maranhenses tour to book: Betânia, Lagoa Azul or Lagoa Bonita; Santo Amaro, Barreirinhas or Atins; 2026 prices, town fees and best months.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Tour por Lençóis Maranhenses: cuál elegir y cuándo ir (2027)",
    description: "Tour por Lençóis Maranhenses: Betânia, Lagoa Azul o Bonita; Santo Amaro, Barreirinhas o Atins; precios 2026, tasas y mejor época para ir.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Passeios nos Lençóis Maranhenses: qual escolher e quando ir (2027)",
    description: "Passeios nos Lençóis Maranhenses: Betânia, Lagoa Azul ou Bonita; Santo Amaro, Barreirinhas ou Atins; preços de 2026, taxas e melhor época.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Excursions aux Lençóis Maranhenses : laquelle choisir, et quand partir (2027)",
    description: "Quelle excursion choisir aux Lençóis Maranhenses : Betânia, Lagoa Azul ou Bonita ; Santo Amaro, Barreirinhas ou Atins ; prix 2026, taxes et saison.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Escursioni nei Lençóis Maranhenses: quale scegliere e quando andare (2027)",
    description: "Quale escursione scegliere nei Lençóis Maranhenses: Betânia, Lagoa Azul o Bonita; Santo Amaro, Barreirinhas o Atins; prezzi 2026, tasse e stagione.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'rio-or-sao-paulo-which-is-better-for-tourists',
  published: '2026-12-04T17:44:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'riosp',
  en: {
    title: "Rio or São Paulo: Which Is Better for Tourists? An Honest Comparison (2027)",
    description: "Rio or São Paulo? For most first-time visitors, Rio. Here's when São Paulo wins, how many days each deserves and how to combine both in one trip.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "¿Río o São Paulo? Cuál es mejor para turistas: una comparación honesta (2027)",
    description: "¿Río o São Paulo? Para un primer viaje, Río. Cuándo gana São Paulo, cuántos días pasar en cada una y cómo combinar ambas en un mismo viaje.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Rio ou São Paulo: qual é melhor para turistas? Uma comparação honesta (2027)",
    description: "Rio ou São Paulo? Para quem vem pela primeira vez, Rio. Veja quando São Paulo vence, quantos dias ficar em cada uma e como combinar as duas.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Rio ou São Paulo : laquelle choisir pour un voyage au Brésil ? Une comparaison honnête (2027)",
    description: "Rio ou São Paulo ? Pour un premier voyage, Rio. Quand São Paulo l'emporte, combien de jours prévoir dans chacune et comment combiner les deux.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Rio o San Paolo: quale scegliere per un viaggio in Brasile? Un confronto onesto (2027)",
    description: "Rio o San Paolo? Per un primo viaggio, Rio. Quando vince San Paolo, quanti giorni dedicare a ciascuna e come combinarle in un unico viaggio.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'best-time-to-visit-brazil',
  published: '2026-12-03T16:30:00-03:00',
  modified: '2026-12-17T18:02:00-03:00',
  author: 'Marina Vargas',
  cover: 'lagoon',
  en: {
    title: "Best Time to Visit Brazil in 2027: Month by Month and by Destination",
    description: "For most first trips, June to October. The best month for Rio, the Amazon, Pantanal, Lençóis, Noronha and Bahia, plus low season and 2027 dates.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Mejor época para viajar a Brasil en 2027: mes a mes y por destino",
    description: "Para un primer viaje, de junio a octubre. El mejor mes para cada destino de Brasil, la temporada baja y las fechas de 2027 que suben los precios.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Melhor época para viajar pelo Brasil em 2027: mês a mês e por destino",
    description: "Para uma primeira viagem, de junho a outubro. Veja o melhor mês para cada destino do Brasil, a baixa temporada e as datas de 2027 que pesam no preço.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Quand partir au Brésil en 2027 : mois par mois et par destination",
    description: "Pour un premier voyage, de juin à octobre. Le meilleur mois pour chaque destination du Brésil, la basse saison et les dates 2027 qui pèsent sur les prix.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Quando andare in Brasile nel 2027: mese per mese e per destinazione",
    description: "Per un primo viaggio, da giugno a ottobre. Il mese migliore per ogni meta del Brasile, la bassa stagione e le date del 2027 che alzano i prezzi.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'brazil-itinerary-2-weeks',
  published: '2026-12-02T21:13:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'jangada',
  en: {
    title: "Brazil Itinerary 2 Weeks or 10 Days: Routes That Go Off Script (2027)",
    description: "A Brazil itinerary for 2 weeks or 10 days: three 14-day routes, how to cut each to 10 days, real travel times and the best months for every route.",
    category: "Brazil Travel Guides",
  },
  es: {
    title: "Itinerario de 15 o 10 días por Brasil: rutas fuera de guion (2027)",
    description: "Itinerario de 15 o 10 días por Brasil: tres rutas de dos semanas, cómo acortar cada una a 10 días, tiempos reales y la mejor época de cada ruta.",
    category: "Guías de viaje a Brasil",
  },
  pt: {
    title: "Roteiro de 15 ou 10 dias no Brasil: caminhos fora do óbvio (2027)",
    description: "Roteiro de 15 ou 10 dias no Brasil: três caminhos de duas semanas, como encurtar cada um para 10 dias, tempos reais e a melhor época de cada um.",
    category: "Guias de viagem pelo Brasil",
  },
  fr: {
    title: "Itinéraire au Brésil en 2 semaines ou 10 jours : des circuits qui sortent du scénario (2027)",
    description: "Un itinéraire au Brésil en 2 semaines ou 10 jours : trois circuits de 14 jours, comment les raccourcir à 10, vrais temps de trajet et meilleurs mois.",
    category: "Guides de voyage au Brésil",
  },
  it: {
    title: "Itinerario in Brasile in 2 settimane o 10 giorni: percorsi fuori copione (2027)",
    description: "Itinerario in Brasile in 2 settimane o 10 giorni: tre percorsi di 14 giorni, come accorciarli a 10, tempi reali di viaggio e i mesi migliori.",
    category: "Guide di viaggio in Brasile",
  },
}, {
  slug: 'brazil-carnival-2027-dates-tickets',
  published: '2026-12-01T19:30:00-03:00',
  modified: '2026-12-15T09:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'carnivalbsb',
  en: {
    title: "Brazil Carnival 2027: Dates, Tickets and Where to Celebrate (Rio, Salvador, Olinda)",
    description: "Brazil Carnival 2027 runs Feb 6–9. Rio's parade order by night, Sambódromo tickets from R$250, and how to choose your city.",
    category: "Carnival & Festivals",
  },
  es: {
    title: "Carnaval de Brasil 2027: fechas, entradas y dónde vivirlo (Río, Salvador y Olinda)",
    description: "El Carnaval de Brasil 2027 es del 6 al 9 de febrero. Orden de desfiles del Sambódromo por noche, entradas desde R$ 250 y consejos.",
    category: "Carnaval y fiestas",
  },
  pt: {
    title: "Carnaval 2027: datas, ingressos da Sapucaí e onde curtir (Rio, Salvador e Olinda)",
    description: "O Carnaval 2027 vai de 6 a 9 de fevereiro. Ordem dos desfiles da Sapucaí por noite, ingressos a partir de R$ 250 e qual cidade escolher.",
    category: "Carnaval e festas",
  },
  fr: {
    title: "Carnaval du Brésil 2027 : dates, billets et où le vivre (Rio, Salvador, Olinda)",
    description: "Le carnaval du Brésil 2027 a lieu du 6 au 9 février. Ordre des défilés du Sambódromo par nuit, billets dès 250 reais et conseils.",
    category: "Carnaval et fêtes",
  },
  it: {
    title: "Carnevale in Brasile 2027: date, biglietti e dove viverlo (Rio, Salvador, Olinda)",
    description: "Il Carnevale in Brasile 2027 va dal 6 al 9 febbraio. Ordine delle sfilate del Sambódromo per notte, biglietti da 250 reais e consigli.",
    category: "Carnevale e feste",
  },
}, {
  slug: 'can-i-use-credit-card-in-brazil',
  published: '2026-12-01T19:20:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'cards',
  en: {
    title: "Can I Use My Credit Card in Brazil? Cards, Cash and Pix for Tourists (2027 Guide)",
    description: "Yes, Visa and Mastercard work almost everywhere in Brazil. Here's when you need cash, how Pix works for tourists, and the fees to avoid.",
    category: "Money & Payments",
  },
  es: {
    title: "¿Cómo pagar en Brasil siendo turista? Tarjeta, efectivo y Pix (guía 2027)",
    description: "Visa y Mastercard se aceptan en casi todo Brasil. Cuándo llevar efectivo, cómo pagar con Pix sin CPF y qué comisiones evitar.",
    category: "Dinero y pagos",
  },
  pt: {
    title: "Posso usar cartão estrangeiro no Brasil? Cartão, dinheiro e Pix para turistas em 2027",
    description: "Visa e Mastercard funcionam em quase todo o Brasil. Saiba quando levar dinheiro vivo, como turistas pagam com Pix e que taxas evitar.",
    category: "Dinheiro e pagamentos",
  },
  fr: {
    title: "Peut-on payer par carte au Brésil ? Carte, espèces et Pix pour les voyageurs (guide 2027)",
    description: "Visa et Mastercard sont acceptées presque partout au Brésil. Quand prévoir du liquide, comment payer avec le Pix et quels frais éviter.",
    category: "Argent et paiements",
  },
  it: {
    title: "Si può pagare con la carta in Brasile? Carta, contanti e Pix per chi viaggia (guida 2027)",
    description: "Visa e Mastercard sono accettate quasi ovunque in Brasile. Quando servono contanti, come pagare con il Pix e quali commissioni evitare.",
    category: "Soldi e pagamenti",
  },
}, {
  slug: 'do-i-need-a-visa-for-brazil',
  published: '2026-12-01T19:00:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'pelourinho',
  en: {
    title: "Do I Need a Visa for Brazil? The 2027 Entry Guide for Americans, Canadians, Australians and Europeans",
    description: "US, Canadian and Australian citizens need a Brazil e-visa (US$80.90). Europeans don't. Who needs what, how to apply and mistakes to avoid.",
    category: "Entry Requirements",
  },
  es: {
    title: "¿Necesito visa para viajar a Brasil? Requisitos de entrada 2027 para españoles, latinoamericanos y estadounidenses",
    description: "Españoles y la mayoría de sudamericanos no necesitan visa para Brasil. Estadounidenses sí: e-visa de US$80,90. Requisitos y cómo tramitarla.",
    category: "Visa y documentos",
  },
  pt: {
    title: "Preciso de visto para viajar ao Brasil? Regras de entrada em 2027 para portugueses, europeus, americanos e mais",
    description: "Portugueses e europeus não precisam de visto para o Brasil. Americanos, canadenses e australianos precisam de e-visa (US$ 80,90). Veja como tirar.",
    category: "Visto e documentos",
  },
  fr: {
    title: "Faut-il un visa pour le Brésil ? Ce qui change pour les voyageurs en 2027",
    description: "Les Français n’ont pas besoin de visa pour le Brésil (90 jours). Mais vos compagnons américains, canadiens ou australiens, oui : voici l’e-visa.",
    category: "Visa et formalités",
  },
  it: {
    title: "Serve il visto per il Brasile? Cosa cambia per chi viaggia nel 2027",
    description: "Gli italiani non hanno bisogno del visto per il Brasile (90 giorni). Ma chi viaggia con americani, canadesi o australiani deve sapere dell’e-visa.",
    category: "Visti e documenti",
  },
}, {
  slug: 'is-brazil-safe-for-tourists',
  published: '2026-11-27T20:00:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'bonde',
  en: {
    title: 'Is Brazil Safe for Tourists in 2027? An Honest Local Guide',
    description: 'Is Brazil safe for tourists? Yes, with city smarts. What the US, UK and Canada warn about, where the real risks are, and how to avoid them.',
    category: 'Travel Safety',
  },
  es: {
    title: '¿Es seguro viajar a Brasil en 2027? Guía honesta de una agencia local',
    description: '¿Es seguro viajar a Brasil? Sí, con precauciones de ciudad grande. Qué dicen los avisos oficiales y cómo evitar los riesgos reales.',
    category: 'Seguridad en el viaje',
  },
  pt: {
    title: 'O Brasil é seguro para turistas? O guia honesto de quem mora aqui (2027)',
    description: 'O Brasil é seguro para turistas? Sim, com cuidados de cidade grande. O que dizem os avisos oficiais e como evitar os riscos reais.',
    category: 'Segurança na viagem',
  },
  fr: {
    title: `Le Brésil est-il sûr pour les touristes en 2027 ? Le guide honnête d'une agence locale`,
    description: 'Le Brésil est-il sûr ? Oui, avec les réflexes des grandes villes. Ce que disent les avis officiels et comment éviter les vrais risques.',
    category: 'Sécurité en voyage',
  },
  it: {
    title: `Il Brasile è sicuro per i turisti nel 2027? La guida onesta di un'agenzia locale`,
    description: 'Il Brasile è sicuro per i turisti? Sì, con le attenzioni da grande città. Cosa dicono gli avvisi ufficiali e come evitare i rischi reali.',
    category: 'Sicurezza in viaggio',
  },
}, {
  slug: 'how-to-plan-a-trip-to-brazil',
  published: '2026-11-16T12:00:00-03:00',
  modified: '2026-12-10T23:00:00-03:00',
  author: 'Marina Vargas',
  cover: 'paraty',
  en: {
    title: "How to Plan a Trip to Brazil: A Local's Travel Guide",
    description: 'Planning a trip to Brazil? Discover where to go, when to visit, how long to stay and insider tips from a local Brazilian travel agency.',
    category: 'Brazil Travel Guides',
  },
  es: {
    title: 'Cómo planificar un viaje a Brasil: una guía local',
    description: '¿Planeas un viaje a Brasil? Descubre adónde ir, cuándo viajar, cuántos días quedarte y consejos de una agencia de viajes brasileña con conocimiento local.',
    category: 'Guías de viaje a Brasil',
  },
  pt: {
    title: 'Como planejar uma viagem ao Brasil: o guia de quem é daqui',
    description: 'Descubra onde ir, quando viajar, quantos dias reservar e como montar um roteiro pelo Brasil com dicas de quem vive aqui.',
    category: 'Guias de viagem pelo Brasil',
  },
  fr: {
    title: `Comment organiser un voyage au Brésil : le guide d'une agence locale`,
    description: 'Où aller, quand partir et combien de jours prévoir ? Découvrez les conseils d’une agence locale pour préparer votre voyage au Brésil.',
    category: 'Guides de voyage au Brésil',
  },
  it: {
    title: 'Come organizzare un viaggio in Brasile: la guida di chi ci vive',
    description: 'Scopri dove andare, quando partire e quanti giorni prevedere per il tuo viaggio in Brasile, con i consigli di un’agenzia locale.',
    category: 'Guide di viaggio in Brasile',
  },
}];

export function getArticle(slug, locale = 'en') {
  const entry = articles.find(article => article.slug === slug);
  if (!entry || !Object.hasOwn(entry, locale)) return null;
  const content = fs.readFileSync(path.join(process.cwd(), 'content/blog', `${slug}.${locale}.md`), 'utf8');
  return { ...entry, ...entry[locale], locale, content, readMinutes: Math.ceil(content.split(/\s+/).length / 210) };
}

export function blogPath(slug, locale = 'en') {
  return localePath(slug ? `/blog/${slug}` : '/blog', locale);
}
export function blogAlternates(slug, locale) {
  return { canonical: BLOG_ORIGIN + blogPath(slug, locale), languages: {
    ...languageAlternates(BLOG_ORIGIN + blogPath(slug)),
    'x-default': BLOG_ORIGIN + blogPath(slug),
  }};
}
