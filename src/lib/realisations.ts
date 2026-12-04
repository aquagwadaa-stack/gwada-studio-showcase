import type { Langue } from "@/lib/langue";

export type PageLongue = { image: string; hauteur: number };

export type Realisation = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  features: string[];
  url: string;
  /** Texte affiché dans la barre d'adresse de l'aperçu. */
  address: string;
  /** Chemin de l'image, sans la largeur ni l'extension. */
  image: string;
  /** Capture plus haute de la vraie page, pour la faire défiler dans son cadre. */
  pageLongue?: PageLongue;
  alt: string;
  /** Projet du studio, et non d'un client. */
  own?: boolean;
  /** Extrait mot pour mot d'un témoignage publié sur l'accueil. */
  quote?: { text: string; author: string };
};

export const realisations: Realisation[] = [
  {
    slug: "kafe-ceramik",
    name: "Kafé Céramik",
    kind: "Café-atelier à Saint-François",
    summary:
      "Un site à l’image du lieu : on découvre la carte et les ateliers, puis on réserve sa venue en ligne.",
    features: ["Réservation en ligne", "Carte et ateliers", "Espace de gestion"],
    url: "https://kafeceramik.fr/",
    address: "kafeceramik.fr",
    image: "/realisations/kafe-ceramik",
    pageLongue: { image: "/realisations/kafe-ceramik-long", hauteur: 2507 },
    alt: "Page d’accueil du site Kafé Céramik",
    quote: {
      text: "Il nous a trouvé des solutions à chaque étape et le résultat est magnifique : le site correspond parfaitement à ce que nous souhaitions.",
      author: "Kafe Ceramik",
    },
  },
  {
    slug: "crystal-beach",
    name: "Crystal Beach Courbaril",
    kind: "Location de vacances à Saint-François",
    summary:
      "Un appartement présenté avec ses photos, ses alentours et un guide du séjour, avec les disponibilités et la réservation directe.",
    features: ["Réservation directe", "Disponibilités", "Guide du séjour"],
    url: "https://crystalbeachcourbaril.fr/",
    address: "crystalbeachcourbaril.fr",
    image: "/realisations/crystal-beach",
    pageLongue: { image: "/realisations/crystal-beach-long", hauteur: 2494 },
    alt: "Page d’accueil du site Crystal Beach Courbaril",
    quote: {
      text: "Le site correspond tout à fait à ce que je souhaitais, et je suis ravie du résultat.",
      author: "Appart Courbaril",
    },
  },
  {
    slug: "cabinet-medical",
    name: "Cabinet médical",
    kind: "Médecine générale à Saint-François",
    summary:
      "Un site clair pour les patients : rendez-vous, horaires, plan d’accès et informations pratiques au même endroit.",
    features: ["Prise de rendez-vous", "Horaires et accès", "Contenus modifiables"],
    url: "https://docaubry.fr/",
    address: "Site du cabinet",
    image: "/realisations/cabinet-medical",
    alt: "Partie rendez-vous de la page d’accueil du site du cabinet médical",
    quote: {
      text: "Les échanges ont été simples et efficaces, avec une bonne compréhension des besoins liés à mon activité.",
      author: "J.-J. A.",
    },
  },
];

export const realisationsClients = realisations.filter((item) => !item.own);

/** Version anglaise des textes de chaque réalisation (les avis sont traduits du français). */
const enAnglais: Record<
  string,
  Pick<Realisation, "kind" | "summary" | "features" | "alt"> & { quote?: string }
> = {
  "kafe-ceramik": {
    kind: "Café and pottery workshop in Saint-François",
    summary:
      "A website that feels like the place: visitors discover the menu and the workshops, then book their visit online.",
    features: ["Online booking", "Menu and workshops", "Management area"],
    alt: "Home page of the Kafé Céramik website",
    quote:
      "He found us solutions at every step and the result is beautiful: the website is exactly what we wanted.",
  },
  "crystal-beach": {
    kind: "Holiday rental in Saint-François",
    summary:
      "An apartment presented with its photos, its surroundings and a stay guide, with availability and direct booking.",
    features: ["Direct booking", "Availability", "Stay guide"],
    alt: "Home page of the Crystal Beach Courbaril website",
    quote: "The website is exactly what I wanted, and I’m delighted with the result.",
  },
  "cabinet-medical": {
    kind: "General practice in Saint-François",
    summary:
      "A clear website for patients: appointments, opening hours, directions and practical information in one place.",
    features: ["Appointment booking", "Opening hours and directions", "Editable content"],
    alt: "Appointment section of the medical practice website’s home page",
    quote:
      "Our exchanges were simple and efficient, with a good understanding of what my practice needs.",
  },
};

function traduireRealisation(item: Realisation): Realisation {
  const en = enAnglais[item.slug];
  if (!en) return item;
  return {
    ...item,
    name: item.slug === "cabinet-medical" ? "Medical practice" : item.name,
    address: item.slug === "cabinet-medical" ? "Practice website" : item.address,
    kind: en.kind,
    summary: en.summary,
    features: en.features,
    alt: en.alt,
    quote: item.quote && en.quote ? { ...item.quote, text: en.quote } : item.quote,
  };
}

export function realisationsPour(langue: Langue) {
  return langue === "en" ? realisations.map(traduireRealisation) : realisations;
}

export function realisationsClientsPour(langue: Langue) {
  return realisationsPour(langue).filter((item) => !item.own);
}
