import type { Langue } from "@/lib/langue";

export type Service = {
  to:
    | "/sites-web"
    | "/outils-metier"
    | "/automatisation-ia"
    | "/referencement-google-ia"
    | "/cartes-nfc";
  label: string;
  short: string;
  price: string;
  text: string;
  points: readonly string[];
  link: string;
  accent: string;
};

export const services: readonly Service[] = [
  {
    to: "/sites-web",
    label: "Sites internet",
    short: "Vitrine, réservation, paiement, catalogue",
    price: "À partir de 550 €",
    text: "Un site à votre image pour présenter votre activité et recevoir des réservations, des paiements ou des commandes.",
    points: [
      "Site vitrine",
      "Réservation en ligne",
      "Paiement et acompte",
      "Catalogue et commandes",
    ],
    link: "Voir les sites internet",
    accent: "#54d7c8",
  },
  {
    to: "/outils-metier",
    label: "Applications et outils",
    short: "Sur mesure, pour votre façon de travailler",
    price: "Sur devis",
    text: "Une application ou un outil fait pour votre façon de travailler, quand un logiciel tout prêt ne suffit pas.",
    points: [
      "Application web",
      "Espace client",
      "Gestion et tableaux de bord",
      "Formulaires sur mesure",
    ],
    link: "Voir les applications",
    accent: "#a3a8ff",
  },
  {
    to: "/automatisation-ia",
    label: "Automatisation et IA",
    short: "Moins de tâches répétitives, plus de temps",
    price: "Sur devis",
    text: "Ce qui se répète se fait tout seul, et l’IA intervient là où elle vous fait vraiment gagner du temps.",
    points: [
      "Réponses et relances automatiques",
      "Tri des demandes",
      "Assistant IA sur votre site",
      "Documents préparés",
    ],
    link: "Voir l’automatisation et l’IA",
    accent: "#f2cb5d",
  },
  {
    to: "/referencement-google-ia",
    label: "Référencement Google et IA",
    short: "SEO et AEO, pour être trouvé et compris",
    price: "Bases incluses dans chaque site",
    text: "Votre site est préparé pour Google et pour les IA comme ChatGPT, afin qu’ils comprennent ce que vous faites et où vous êtes.",
    points: [
      "SEO pour Google",
      "AEO pour les IA",
      "Fiche Google cohérente",
      "Suivi des recherches",
    ],
    link: "Voir le référencement",
    accent: "#8fe3a5",
  },
  {
    to: "/cartes-nfc",
    label: "Cartes d’avis Google",
    short: "Vos clients arrivent directement sur votre page d’avis",
    price: "À partir de 29,90 €",
    text: "Vos clients approchent leur téléphone de la carte et arrivent directement sur votre page d’avis.",
    points: ["Carte NFC et QR code", "Configuration incluse", "Sans abonnement", "Garantie 1 an"],
    link: "Voir les cartes",
    accent: "#ffae96",
  },
];

const servicesEn: readonly Service[] = [
  {
    to: "/sites-web",
    label: "Websites",
    short: "Showcase, bookings, payments, catalogue",
    price: "From €550",
    text: "A website that looks like you, to present your business and take bookings, payments or orders.",
    points: ["Showcase website", "Online booking", "Payments and deposits", "Catalogue and orders"],
    link: "See websites",
    accent: "#54d7c8",
  },
  {
    to: "/outils-metier",
    label: "Apps and tools",
    short: "Custom-built, for the way you work",
    price: "On quote",
    text: "An app or a tool built for the way you work, when off-the-shelf software is not enough.",
    points: ["Web app", "Client area", "Management and dashboards", "Custom forms"],
    link: "See apps",
    accent: "#a3a8ff",
  },
  {
    to: "/automatisation-ia",
    label: "Automation and AI",
    short: "Fewer repetitive tasks, more time",
    price: "On quote",
    text: "What repeats itself runs on its own, and AI steps in where it really saves you time.",
    points: [
      "Automatic replies and follow-ups",
      "Request sorting",
      "AI assistant on your website",
      "Documents prepared for you",
    ],
    link: "See automation and AI",
    accent: "#f2cb5d",
  },
  {
    to: "/referencement-google-ia",
    label: "Google and AI search",
    short: "SEO and AEO, to be found and understood",
    price: "Basics included in every website",
    text: "Your website is prepared for Google and for AI assistants like ChatGPT, so they understand what you do and where you are.",
    points: [
      "SEO for Google",
      "AEO for AI assistants",
      "Consistent Google Business Profile",
      "Search tracking",
    ],
    link: "See search optimisation",
    accent: "#8fe3a5",
  },
  {
    to: "/cartes-nfc",
    label: "Google review cards",
    short: "Your customers land straight on your review page",
    price: "From €29.90",
    text: "Your customers hold their phone near the card and land straight on your review page.",
    points: ["NFC card and QR code", "Setup included", "No subscription", "1-year warranty"],
    link: "See the cards",
    accent: "#ffae96",
  },
];

export function servicesPour(langue: Langue) {
  return langue === "en" ? servicesEn : services;
}
