// Per-destination facts shown on /destinations/<slug> in every language:
// best season, recommended days and an intro paragraph of its own.
// Seasons researched Dec 2026 (ICMBio, National Geographic and regional guides);
// reviewed and approved by Marina before publishing.

const SEASON = {
  rio:       { en: "Apr–Oct",           es: "Abr–Oct",           pt: "Abr–Out",           fr: "Avr–Oct",           it: "Apr–Ott" },
  bahia:     { en: "Sep–Mar",           es: "Sep–Mar",           pt: "Set–Mar",           fr: "Sep–Mar",           it: "Set–Mar" },
  amazon:    { en: "Year-round",        es: "Todo el año",       pt: "O ano todo",        fr: "Toute l'année",     it: "Tutto l'anno" },
  foz:       { en: "Apr–May · Sep–Oct", es: "Abr–May · Sep–Oct", pt: "Abr–Mai · Set–Out", fr: "Avr–Mai · Sep–Oct", it: "Apr–Mag · Set–Ott" },
  pantanal:  { en: "Jun–Oct",           es: "Jun–Oct",           pt: "Jun–Out",           fr: "Juin–Oct",          it: "Giu–Ott" },
  jalapao:   { en: "May–Sep",           es: "May–Sep",           pt: "Mai–Set",           fr: "Mai–Sep",           it: "Mag–Set" },
  noronha:   { en: "Aug–Feb",           es: "Ago–Feb",           pt: "Ago–Fev",           fr: "Août–Fév",          it: "Ago–Feb" },
  lencois:   { en: "Jun–Sep",           es: "Jun–Sep",           pt: "Jun–Set",           fr: "Juin–Sep",          it: "Giu–Set" },
  northeast: { en: "Sep–Mar",           es: "Sep–Mar",           pt: "Set–Mar",           fr: "Sep–Mar",           it: "Set–Mar" },
};

const DAYS = {
  rio: "5–7", bahia: "8–15", amazon: "4–7", foz: "2–4", pantanal: "7–10",
  jalapao: "5–7", noronha: "5–7", lencois: "4–7", northeast: "6–10",
};

const INTRO = {
  rio: {
    en: "Most first-time visitors see Rio in a rush: Christ the Redeemer, Sugarloaf, one beach day. We plan it at a slower pace, with the big sights early in the morning before the crowds, then neighborhoods like Santa Teresa, a hike in Tijuca Forest and long lunches. A few extra days in Búzios or Arraial do Cabo add calm water and quieter beaches.",
    es: "La mayoría de quienes visitan Río por primera vez lo recorren con prisa: el Cristo Redentor, el Pan de Azúcar y un día de playa. Nosotros lo planificamos con más calma: los grandes iconos temprano, antes de las multitudes, y después barrios como Santa Teresa, una caminata por el bosque de Tijuca y almuerzos largos. Unos días más en Búzios o Arraial do Cabo suman aguas tranquilas y playas menos concurridas.",
    pt: "A maioria de quem visita o Rio pela primeira vez faz tudo correndo: Cristo Redentor, Pão de Açúcar e um dia de praia. A gente planeja com mais calma, com os pontos famosos logo cedo, antes das multidões, e depois bairros como Santa Teresa, uma trilha na Floresta da Tijuca e almoços sem pressa. Alguns dias a mais em Búzios ou Arraial do Cabo trazem mar calmo e praias mais tranquilas.",
    fr: "La plupart des voyageurs découvrent Rio en courant : le Christ Rédempteur, le Pain de Sucre, une journée de plage. Nous l'organisons à un rythme plus doux : les grands sites tôt le matin, avant la foule, puis des quartiers comme Santa Teresa, une randonnée dans la forêt de Tijuca et de longs déjeuners. Quelques jours de plus à Búzios ou Arraial do Cabo ajoutent une mer calme et des plages plus tranquilles.",
    it: "Chi visita Rio per la prima volta di solito la vede di corsa: il Cristo Redentore, il Pan di Zucchero, una giornata in spiaggia. Noi la organizziamo con più calma: i grandi luoghi al mattino presto, prima della folla, poi quartieri come Santa Teresa, un'escursione nella foresta di Tijuca e pranzi lunghi. Qualche giorno in più a Búzios o Arraial do Cabo aggiunge acque calme e spiagge più tranquille.",
  },
  bahia: {
    en: "Bahia is where Afro-Brazilian culture is strongest, and Salvador is the best place to feel it: capoeira, music in the streets of Pelourinho and food cooked with dendê oil. Further south, Trancoso and Caraíva move at the opposite pace, with small villages, wide beaches and no rush. Most trips combine both.",
    es: "Bahía es donde la cultura afrobrasileña es más fuerte, y Salvador es el mejor lugar para sentirla: capoeira, música en las calles del Pelourinho y comida preparada con aceite de dendê. Más al sur, Trancoso y Caraíva tienen el ritmo opuesto: pueblos pequeños, playas amplias y nada de prisa. La mayoría de los viajes combina los dos.",
    pt: "A Bahia é onde a cultura afro-brasileira é mais forte, e Salvador é o melhor lugar para sentir isso: capoeira, música nas ruas do Pelourinho e comida feita com azeite de dendê. Mais ao sul, Trancoso e Caraíva têm o ritmo oposto, com vilas pequenas, praias amplas e nenhuma pressa. A maioria das viagens junta os dois.",
    fr: "Bahia est l'endroit où la culture afro-brésilienne est la plus forte, et Salvador est le meilleur lieu pour la ressentir : la capoeira, la musique dans les rues du Pelourinho et une cuisine à l'huile de dendê. Plus au sud, Trancoso et Caraíva vivent au rythme inverse : petits villages, grandes plages et aucune hâte. La plupart des voyages combinent les deux.",
    it: "Bahia è il luogo in cui la cultura afro-brasiliana è più forte, e Salvador è il posto migliore per sentirla: la capoeira, la musica per le strade del Pelourinho e la cucina con l'olio di dendê. Più a sud, Trancoso e Caraíva hanno il ritmo opposto: piccoli villaggi, spiagge ampie e nessuna fretta. La maggior parte dei viaggi unisce le due cose.",
  },
  amazon: {
    en: "From Manaus, the trip goes up the Rio Negro to the Anavilhanas archipelago, where you stay in jungle lodges and get around by boat. The forest changes a lot through the year. In high water you canoe between flooded trees; in low water, white-sand river beaches and forest trails appear. Both are worth it. They're just different trips.",
    es: "Desde Manaos, el viaje sube por el río Negro hasta el archipiélago de Anavilhanas, donde te alojas en lodges de selva y te mueves en barco. La selva cambia mucho a lo largo del año. Con aguas altas, navegas en canoa entre árboles inundados; con aguas bajas aparecen playas de río de arena blanca y senderos en el bosque. Las dos épocas valen la pena: simplemente son viajes distintos.",
    pt: "De Manaus, a viagem sobe o Rio Negro até o arquipélago de Anavilhanas, onde você fica em hotéis de selva e se desloca de barco. A floresta muda muito ao longo do ano. Na cheia, você passeia de canoa entre árvores alagadas; na seca, aparecem praias de rio de areia branca e trilhas na mata. As duas épocas valem a pena. São só viagens diferentes.",
    fr: "Depuis Manaus, le voyage remonte le Rio Negro jusqu'à l'archipel d'Anavilhanas, où l'on séjourne dans des lodges en pleine jungle et où l'on se déplace en bateau. La forêt change beaucoup au fil de l'année. En hautes eaux, on navigue en canoë entre les arbres inondés ; en basses eaux apparaissent des plages fluviales de sable blanc et des sentiers en forêt. Les deux valent le voyage : ce sont simplement deux voyages différents.",
    it: "Da Manaus, il viaggio risale il Rio Negro fino all'arcipelago delle Anavilhanas, dove si dorme in lodge nella giungla e ci si sposta in barca. La foresta cambia molto durante l'anno. Con le acque alte si va in canoa tra gli alberi allagati; con le acque basse compaiono spiagge fluviali di sabbia bianca e sentieri nella foresta. Entrambe le stagioni valgono il viaggio: sono semplicemente viaggi diversi.",
  },
  foz: {
    en: "The falls have two sides, and it's worth seeing both. The Brazilian side gives you the wide panoramic view; the Argentine side has walkways that take you right above the water, including the Devil's Throat. Add a day for the forest around it: a boat ride close to the falls, the bird park or a quieter trail away from the main viewpoints.",
    es: "Las cataratas tienen dos lados y vale la pena ver los dos. El lado brasileño ofrece la vista panorámica; el lado argentino tiene pasarelas que te llevan justo encima del agua, incluida la Garganta del Diablo. Suma un día para la selva que las rodea: un paseo en barco cerca de las caídas, el parque de aves o un sendero más tranquilo, lejos de los miradores principales.",
    pt: "As cataratas têm dois lados, e vale a pena ver os dois. O lado brasileiro mostra a vista panorâmica; o lado argentino tem passarelas que levam você para cima da água, incluindo a Garganta do Diabo. Reserve mais um dia para a mata ao redor: um passeio de barco perto das quedas, o Parque das Aves ou uma trilha mais tranquila, longe dos mirantes principais.",
    fr: "Les chutes ont deux côtés, et il vaut la peine de voir les deux. Le côté brésilien offre la vue panoramique ; le côté argentin a des passerelles qui vous mènent juste au-dessus de l'eau, jusqu'à la Gorge du Diable. Ajoutez une journée pour la forêt alentour : une sortie en bateau près des chutes, le parc des oiseaux ou un sentier plus calme, loin des principaux belvédères.",
    it: "Le cascate hanno due lati, e vale la pena vederli entrambi. Il lato brasiliano offre la vista panoramica; quello argentino ha passerelle che portano proprio sopra l'acqua, fino alla Gola del Diavolo. Aggiungi un giorno per la foresta intorno: un giro in barca vicino alle cascate, il parco degli uccelli o un sentiero più tranquillo, lontano dai belvedere principali.",
  },
  pantanal: {
    en: "The Pantanal is one of the best places in the world to see wildlife in the open: jaguars, giant otters, caimans, macaws and hundreds of bird species. In the dry season animals gather around the remaining water, which makes them much easier to spot. Bonito, a few hours away, is a different experience, with snorkeling in crystal-clear rivers, caves and waterfalls.",
    es: "El Pantanal es uno de los mejores lugares del mundo para ver fauna a cielo abierto: jaguares, nutrias gigantes, yacarés, guacamayos y cientos de especies de aves. En la estación seca los animales se reúnen alrededor del agua que queda, y eso facilita mucho verlos. Bonito, a pocas horas, es otra experiencia: snorkel en ríos cristalinos, cuevas y cascadas.",
    pt: "O Pantanal é um dos melhores lugares do mundo para ver animais a céu aberto: onças-pintadas, ariranhas, jacarés, araras e centenas de espécies de aves. Na seca, os bichos se concentram perto da água que sobra, e fica bem mais fácil vê-los. Bonito, a poucas horas, é outra experiência, com flutuação em rios cristalinos, grutas e cachoeiras.",
    fr: "Le Pantanal est l'un des meilleurs endroits au monde pour observer la faune à découvert : jaguars, loutres géantes, caïmans, aras et des centaines d'espèces d'oiseaux. En saison sèche, les animaux se rassemblent autour des derniers points d'eau, ce qui les rend beaucoup plus faciles à voir. Bonito, à quelques heures, offre une autre expérience : snorkeling dans des rivières cristallines, grottes et cascades.",
    it: "Il Pantanal è uno dei posti migliori al mondo per vedere la fauna allo scoperto: giaguari, lontre giganti, caimani, ara e centinaia di specie di uccelli. Nella stagione secca gli animali si radunano intorno all'acqua rimasta, e diventa molto più facile vederli. Bonito, a poche ore, è un'esperienza diversa: snorkeling in fiumi cristallini, grotte e cascate.",
  },
  jalapao: {
    en: "Jalapão, in the state of Tocantins, is one of the least visited regions of Brazil. It has orange dunes, waterfalls and fervedouros, natural springs where the water pushes up so strongly that you float without trying. Roads are sand and dirt, so you travel by 4x4 with a local driver, ideally in the dry season.",
    es: "El Jalapão, en el estado de Tocantins, es una de las regiones menos visitadas de Brasil. Tiene dunas anaranjadas, cascadas y fervedouros, manantiales donde el agua brota con tanta fuerza que flotas sin esfuerzo. Los caminos son de arena y tierra, así que se recorre en 4x4 con un conductor local, idealmente en la estación seca.",
    pt: "O Jalapão, no Tocantins, é uma das regiões menos visitadas do Brasil. Tem dunas alaranjadas, cachoeiras e fervedouros, nascentes onde a água sobe com tanta força que você boia sem esforço. As estradas são de areia e terra, então a viagem é feita de 4x4 com motorista local, de preferência na seca.",
    fr: "Le Jalapão, dans l'État du Tocantins, est l'une des régions les moins visitées du Brésil. On y trouve des dunes orangées, des cascades et des fervedouros, des sources où l'eau jaillit si fort qu'on flotte sans effort. Les routes sont en sable et en terre : on voyage en 4x4 avec un chauffeur local, idéalement en saison sèche.",
    it: "Il Jalapão, nello stato del Tocantins, è una delle regioni meno visitate del Brasile. Ha dune arancioni, cascate e fervedouros, sorgenti in cui l'acqua spinge verso l'alto con tanta forza che si galleggia senza sforzo. Le strade sono di sabbia e terra, quindi si viaggia in 4x4 con un autista locale, idealmente nella stagione secca.",
  },
  noronha: {
    en: "Noronha is a protected marine park about 350 km off the coast, and access is controlled to keep it that way. It has some of Brazil's best beaches, like Baía do Sancho, spinner dolphins almost every morning, sea turtles and very clear water for snorkeling and diving. Flights and guesthouses are limited, so it pays to book early.",
    es: "Noronha es un parque marino protegido a unos 350 km de la costa, y el acceso está controlado para que siga así. Tiene algunas de las mejores playas de Brasil, como la Baía do Sancho, delfines casi todas las mañanas, tortugas marinas y un agua muy clara para hacer snorkel y buceo. Los vuelos y las posadas son limitados, así que conviene reservar con tiempo.",
    pt: "Noronha é um parque marinho protegido a cerca de 350 km da costa, e o acesso é controlado para continuar assim. Tem algumas das melhores praias do Brasil, como a Baía do Sancho, golfinhos quase todas as manhãs, tartarugas marinhas e água muito clara para snorkel e mergulho. Voos e pousadas são limitados, então vale reservar com antecedência.",
    fr: "Noronha est un parc marin protégé à environ 350 km de la côte, et l'accès y est contrôlé pour qu'il le reste. On y trouve certaines des plus belles plages du Brésil, comme la Baía do Sancho, des dauphins presque tous les matins, des tortues marines et une eau très claire pour le snorkeling et la plongée. Les vols et les pousadas sont limités : mieux vaut réserver tôt.",
    it: "Noronha è un parco marino protetto a circa 350 km dalla costa, e l'accesso è controllato perché resti tale. Ha alcune delle spiagge più belle del Brasile, come la Baía do Sancho, delfini quasi ogni mattina, tartarughe marine e acqua limpidissima per snorkeling e immersioni. Voli e pousadas sono limitati, quindi conviene prenotare presto.",
  },
  lencois: {
    en: "The Lençóis are white sand dunes that fill with rainwater lagoons for a few months each year, so timing is everything. Besides the classic tours from Barreirinhas, we like Atins and Santo Amaro, smaller villages close to quieter parts of the park, and the boat ride along the Preguiças River.",
    es: "Los Lençóis son dunas de arena blanca que se llenan de lagunas de agua de lluvia durante algunos meses al año, así que la fecha lo es todo. Además de los paseos clásicos desde Barreirinhas, nos gustan Atins y Santo Amaro, pueblos más pequeños cerca de zonas más tranquilas del parque, y el paseo en barco por el río Preguiças.",
    pt: "Os Lençóis são dunas de areia branca que se enchem de lagoas de água da chuva durante alguns meses do ano, então a época certa é tudo. Além dos passeios clássicos saindo de Barreirinhas, a gente gosta de Atins e Santo Amaro, vilas menores perto de partes mais tranquilas do parque, e do passeio de barco pelo Rio Preguiças.",
    fr: "Les Lençóis sont des dunes de sable blanc qui se remplissent de lagunes d'eau de pluie quelques mois par an : tout est donc question de saison. En plus des excursions classiques depuis Barreirinhas, nous aimons Atins et Santo Amaro, des villages plus petits proches de zones plus calmes du parc, et la balade en bateau sur le fleuve Preguiças.",
    it: "I Lençóis sono dune di sabbia bianca che si riempiono di lagune di acqua piovana per qualche mese all'anno, quindi il periodo è tutto. Oltre alle escursioni classiche da Barreirinhas, ci piacciono Atins e Santo Amaro, villaggi più piccoli vicini alle zone più tranquille del parco, e la gita in barca lungo il fiume Preguiças.",
  },
  northeast: {
    en: "The Alagoas coast has calm, warm water protected by coral reefs. At low tide, natural pools form on the reefs, and you can snorkel among fish in shallow water. Maceió is the base, and the Coral Coast to the north has small fishing villages and boutique guesthouses. It's a good place to slow down after a busier part of the trip.",
    es: "La costa de Alagoas tiene aguas cálidas y tranquilas, protegidas por arrecifes de coral. Con la marea baja se forman piscinas naturales sobre los arrecifes y puedes hacer snorkel entre peces en aguas poco profundas. Maceió es la base, y la Costa de los Corales, al norte, tiene pequeños pueblos de pescadores y posadas boutique. Es un buen lugar para bajar el ritmo después de una parte más intensa del viaje.",
    pt: "O litoral de Alagoas tem mar calmo e quente, protegido por recifes de coral. Na maré baixa, formam-se piscinas naturais sobre os recifes, e dá para fazer snorkel entre peixes em água rasa. Maceió é a base, e a Costa dos Corais, ao norte, tem pequenas vilas de pescadores e pousadas charmosas. É um bom lugar para desacelerar depois de uma parte mais agitada da viagem.",
    fr: "La côte de l'Alagoas offre une eau chaude et calme, protégée par des récifs coralliens. À marée basse, des piscines naturelles se forment sur les récifs et l'on peut faire du snorkeling parmi les poissons, en eau peu profonde. Maceió sert de base, et la Côte des Coraux, au nord, compte de petits villages de pêcheurs et des pousadas de charme. C'est un bon endroit pour ralentir après une partie plus intense du voyage.",
    it: "La costa dell'Alagoas ha acque calde e calme, protette dalle barriere coralline. Con la bassa marea si formano piscine naturali sulle barriere e si può fare snorkeling tra i pesci in acqua bassa. Maceió è la base, e la Costa dei Coralli, a nord, ha piccoli villaggi di pescatori e pousadas di charme. È un buon posto per rallentare dopo una parte più intensa del viaggio.",
  },
};

const TRIP_NOTE = {
  en: "Every trip is planned privately by Marina, working with local guides she trusts in each region.",
  es: "Cada viaje lo planifica Marina de forma privada, junto a guías locales de su confianza en cada región.",
  pt: "Cada viagem é planejada de forma privativa pela Marina, com guias locais de confiança em cada região.",
  fr: "Chaque voyage est organisé sur mesure par Marina, avec des guides locaux en qui elle a confiance dans chaque région.",
  it: "Ogni viaggio è organizzato privatamente da Marina, insieme a guide locali di cui si fida in ogni regione.",
};

const pick = (map, locale) => map?.[locale] ?? map?.en;

export function destinationFacts(slug, locale = "en") {
  return {
    season: pick(SEASON[slug], locale),
    days: DAYS[slug],
    intro: pick(INTRO[slug], locale),
    note: pick(TRIP_NOTE, locale),
  };
}
