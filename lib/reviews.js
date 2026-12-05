// Real client reviews, shown on the home page in every language.
const PEOPLE = {
  gustavo:  { name: "Gustavo Marinho",    img: "/reviews/gustavo-marinho.jpg" },
  bernardo: { name: "Bernardo Simonassi", img: "/reviews/bernardo-simonassi.jpg" },
  darlene:  { name: "Darlene Trabuco",    img: "/reviews/darlene-trabuco.jpg" },
  genilda:  { name: "Genilda Cerqueira",  img: "/reviews/genilda-cerqueira.jpg" },
};

const TEXT = {
  en: {
    eyebrow: "What clients say", title: "The trips that stay with you.",
    gustavo:  ["Marina made all the difference in my experience visiting Lençóis Maranhenses. She took the time to understand my schedule, preferences and what I wanted from the trip, creating a personalized itinerary that perfectly suited my needs. Her hotel and tour recommendations were excellent. Even with several activities planned, I never felt rushed and still had plenty of time to enjoy the hotel, discover the local cuisine and appreciate the incredible landscapes. I highly recommend her services to anyone looking for a personalized and exclusive travel experience with exceptional attention to detail.", "Lençóis Maranhenses · Google review"],
    bernardo: ["Marina made our offsite exceed every expectation: flawless organization, great events and zero headaches. All we had to do was show up and enjoy.", "CEO, Blind Pay · Corporate offsite"],
    darlene:  ["Marina planned everything with so much care: our flights, our stay and an itinerary full of restaurant tips, must-see sights and attractions. We enjoyed every bit of Gramado and the magic of Natal Luz. A wonderful trip that made my dream come true!", "Gramado, Brazil"],
    genilda:  ["Gramado's Natal Luz was a dream come true! The lights, the church, the whole city left me in awe. Marina planned our stay, the tours and every detail, from arrival to departure. So organized and caring, everything was perfect!", "Gramado, Brazil"],
  },
  es: {
    eyebrow: "Lo que dicen nuestros clientes", title: "Los viajes que se quedan contigo.",
    gustavo:  ["Marina marcó toda la diferencia en mi viaje a los Lençóis Maranhenses. Se tomó el tiempo de entender mi agenda, mis preferencias y lo que buscaba, y creó un itinerario personalizado que encajó perfectamente conmigo. Sus recomendaciones de hoteles y paseos fueron excelentes. Aun con varias actividades, nunca me sentí con prisa y tuve tiempo de sobra para disfrutar del hotel, la gastronomía local y los paisajes increíbles. Recomiendo mucho sus servicios a quien busque un viaje personalizado y exclusivo, con una atención al detalle excepcional.", "Lençóis Maranhenses · Reseña en Google"],
    bernardo: ["Marina hizo que nuestro offsite superara todas las expectativas: organización impecable, actividades increíbles y cero preocupaciones. Solo tuvimos que llegar y disfrutar.", "CEO, Blind Pay · Offsite corporativo"],
    darlene:  ["Marina planificó todo con muchísimo cuidado: los vuelos, el alojamiento y un itinerario lleno de restaurantes, lugares imperdibles y atracciones. Disfrutamos cada rincón de Gramado y la magia del Natal Luz. ¡Un viaje maravilloso que hizo realidad mi sueño!", "Gramado, Brasil"],
    genilda:  ["¡El Natal Luz de Gramado fue un sueño hecho realidad! Las luces, la iglesia, toda la ciudad me dejó maravillada. Marina organizó la estadía, los paseos y cada detalle, de la llegada a la salida. Muy organizada y atenta, ¡todo salió perfecto!", "Gramado, Brasil"],
  },
  pt: {
    eyebrow: "O que dizem nossos clientes", title: "Viagens que ficam com você.",
    gustavo:  ["A Marina fez toda a diferença na minha viagem aos Lençóis Maranhenses. Ela dedicou tempo para entender minha agenda, minhas preferências e o que eu queria da viagem, e montou um roteiro personalizado que encaixou perfeitamente. As indicações de hotel e passeios foram excelentes. Mesmo com várias atividades, nunca me senti com pressa e ainda tive bastante tempo para curtir o hotel, conhecer a culinária local e apreciar as paisagens incríveis. Recomendo muito o trabalho dela para quem busca uma viagem personalizada e exclusiva, com uma atenção aos detalhes fora do comum.", "Lençóis Maranhenses · Avaliação no Google"],
    bernardo: ["Marina conseguiu fazer o offsite superar todas as expectativas: organização impecável, eventos muito bons, sem nenhuma dor de cabeça. Foi só chegar e aproveitar!", "CEO, Blind Pay · Offsite corporativo"],
    darlene:  ["Marina, muito obrigada pela atenção e pelo carinho que recebemos de você. Desde a reserva dos voos, a escolha da hospedagem e o roteiro que elaborou com tanto carinho e atenção. Pensou em todos os detalhes, com indicação de restaurantes, principais pontos turísticos e atrações, para que pudéssemos aproveitar e curtir a beleza de Gramado e o encanto do Natal Luz. Que viagem maravilhosa, na qual realizei o meu sonho!", "Gramado, Brasil"],
    genilda:  ["Como falar de Gramado! Foi um sonho realizado. A cidade é linda, fiquei maravilhada com a iluminação, muito linda, e a igreja é belíssima. Fiquei feliz em viver esse sonho no Natal Luz de Gramado! A Marina Vargas organizou a hospedagem, os passeios, e a viagem foi muito organizada: toda a programação, da chegada até a volta, orientando todos os detalhes. Ela é muito organizada e atenciosa, foi perfeita. Parabéns pelo seu trabalho, Marina! Amei, obrigada, querida. 👏👏👏", "Gramado, Brasil"],
  },
  fr: {
    eyebrow: "Ce que disent nos clients", title: "Des voyages qui restent avec vous.",
    gustavo:  ["Marina a tout changé à mon voyage aux Lençóis Maranhenses. Elle a pris le temps de comprendre mon emploi du temps, mes préférences et mes envies, et a créé un itinéraire personnalisé parfaitement adapté. Ses recommandations d'hôtels et d'excursions étaient excellentes. Malgré plusieurs activités, je ne me suis jamais senti pressé et j'ai eu le temps de profiter de l'hôtel, de la cuisine locale et des paysages incroyables. Je recommande vivement ses services à tous ceux qui cherchent un voyage personnalisé et exclusif, avec une attention exceptionnelle aux détails.", "Lençóis Maranhenses · Avis Google"],
    bernardo: ["Marina a fait de notre offsite une réussite au-delà de nos attentes : organisation impeccable, activités formidables et zéro souci. Nous n'avions qu'à arriver et profiter.", "PDG, Blind Pay · Offsite d'entreprise"],
    darlene:  ["Marina a tout organisé avec beaucoup d'attention : les vols, l'hébergement et un itinéraire plein d'adresses de restaurants, de lieux incontournables et d'activités. Nous avons profité de chaque moment à Gramado et de la magie du Natal Luz. Un voyage merveilleux qui a réalisé mon rêve !", "Gramado, Brésil"],
    genilda:  ["Le Natal Luz de Gramado, c'était un rêve devenu réalité ! Les lumières, l'église, toute la ville m'a émerveillée. Marina a organisé le séjour, les visites et chaque détail, de l'arrivée au départ. Tellement organisée et attentionnée, tout était parfait !", "Gramado, Brésil"],
  },
  it: {
    eyebrow: "Cosa dicono i nostri clienti", title: "Viaggi che restano con te.",
    gustavo:  ["Marina ha fatto la differenza nel mio viaggio ai Lençóis Maranhenses. Si è presa il tempo di capire i miei impegni, le mie preferenze e cosa cercavo, creando un itinerario personalizzato perfetto per me. I suoi consigli su hotel ed escursioni sono stati eccellenti. Anche con diverse attività in programma non mi sono mai sentito di fretta e ho avuto tutto il tempo per godermi l'hotel, la cucina locale e i paesaggi incredibili. Consiglio vivamente i suoi servizi a chi cerca un viaggio personalizzato ed esclusivo, con un'attenzione ai dettagli eccezionale.", "Lençóis Maranhenses · Recensione Google"],
    bernardo: ["Marina ha reso il nostro offsite migliore di ogni aspettativa: organizzazione impeccabile, attività fantastiche e zero pensieri. Dovevamo solo arrivare e goderci tutto.", "CEO, Blind Pay · Offsite aziendale"],
    darlene:  ["Marina ha organizzato tutto con grande cura: i voli, il soggiorno e un itinerario pieno di consigli su ristoranti, luoghi imperdibili e attrazioni. Ci siamo goduti ogni angolo di Gramado e la magia del Natal Luz. Un viaggio meraviglioso che ha realizzato il mio sogno!", "Gramado, Brasile"],
    genilda:  ["Il Natal Luz di Gramado è stato un sogno che si avvera! Le luci, la chiesa, tutta la città mi ha lasciata a bocca aperta. Marina ha organizzato il soggiorno, le visite e ogni dettaglio, dall'arrivo alla partenza. Organizzatissima e premurosa, è stato tutto perfetto!", "Gramado, Brasile"],
  },
};

export function getReviews(locale = "en") {
  const t = TEXT[locale] || TEXT.en;
  return {
    eyebrow: t.eyebrow,
    title: t.title,
    items: Object.entries(PEOPLE).map(([key, p]) => ({ ...p, quote: t[key][0], where: t[key][1] })),
  };
}
