import type { Langue } from "@/lib/langue";
import { offreLocation, prixLocation } from "@/lib/location";

export type LigneInclus = { title: string; text: string };

/** Ce que comprend chaque prestation, de la démonstration au suivi. */
export const etapesInclus: { title: string; items: LigneInclus[] }[] = [
  {
    title: "Avant de commencer",
    items: [
      {
        title: "Une démonstration gratuite",
        text: "Une première version à vos couleurs, à ouvrir sur votre téléphone, sans engagement.",
      },
      {
        title: "Un vrai échange sur votre activité",
        text: "On regarde ensemble ce dont vous avez besoin, par WhatsApp, téléphone, visio ou sur place.",
      },
      {
        title: "Un devis clair",
        text: "Ce qui est inclus, ce qui ne l’est pas, le prix et le délai : tout est écrit avant de démarrer.",
      },
    ],
  },
  {
    title: "Pendant la création",
    items: [
      {
        title: "Un résultat à votre image",
        text: "Vos couleurs, vos photos et votre façon de parler à vos clients, pas un modèle recopié.",
      },
      {
        title: "Pensé pour le téléphone",
        text: "Votre site s’affiche et s’utilise bien sur téléphone, sur tablette et sur ordinateur.",
      },
      {
        title: "Un espace pour tout gérer vous-même",
        text: "Il est inclus sur chaque site, plus ou moins complet selon le projet. Vous modifiez vos contenus sans toucher au code.",
      },
      {
        title: "Les bases pour Google et les IA",
        text: "Titres, descriptions et structure du site sont soignés pour que Google et les assistants IA comprennent votre activité.",
      },
      {
        title: "Deux séries de corrections",
        text: "Vous regroupez vos remarques, je les applique. Deux séries sont prévues dans le prix.",
      },
    ],
  },
  {
    title: "À la mise en ligne",
    items: [
      {
        title: "Des tests avant de publier",
        text: "Je vérifie les pages, les liens et les formulaires, sur téléphone et sur ordinateur.",
      },
      {
        title: "La mise en ligne",
        text: "Je publie le site à votre adresse et je vérifie que tout fonctionne.",
      },
      {
        title: "Une prise en main",
        text: "Je vous montre comment utiliser votre espace, sur ce que vous ferez vraiment au quotidien.",
      },
      {
        title: "Vos accès",
        text: "Vous recevez vos accès et un récapitulatif simple de ce qui a été mis en place.",
      },
    ],
  },
  {
    title: "Après la mise en ligne",
    items: [
      {
        title: "Les bugs sont corrigés",
        text: "Si un problème vient du site que j’ai livré, je le corrige, sans limite de durée, tant que personne d’autre n’y a touché.",
      },
      {
        title: "Le même interlocuteur",
        text: "Vous écrivez directement à la personne qui a créé votre site, ici en Guadeloupe.",
      },
    ],
  },
];

/** Ce qui n'est pas inclus, toujours annoncé dans le devis. */
export const horsInclus: LigneInclus[] = [
  {
    title: "Nom de domaine, hébergement et services externes",
    text: "E-mail, SMS, paiement en ligne : facturés au prix réel du fournisseur, sans marge. En location, l’hébergement et le nom de domaine sont compris.",
  },
  {
    title: "Les nouvelles fonctions",
    text: "Une évolution ou une refonte après la mise en ligne a son propre prix, que vous acceptez avant.",
  },
  {
    title: "Vos textes et vos photos",
    text: "Vous me les confiez, et le calendrier démarre quand je les ai.",
  },
  {
    title: "Photos, vidéos et réseaux sociaux",
    text: "Je ne les propose pas : je me consacre aux sites, aux applications et aux outils.",
  },
];

/** Échéancier habituel d'un devis. */
export const echeances = [
  { part: 40, title: "À la commande", text: "Une fois le devis signé." },
  { part: 40, title: "À la validation", text: "Quand vous avez validé le fonctionnement." },
  { part: 20, title: "À la mise en ligne", text: "Quand votre site est publié." },
];

/** Version courte, reprise sur l'accueil et les pages de services. */
export const inclusEssentiel = [
  "Une démonstration gratuite, avant toute décision",
  "Un devis clair, avec le prix et le délai",
  "Un résultat à votre image, pensé pour le téléphone",
  "Un espace pour tout gérer vous-même",
  "Les bases pour Google et les IA",
  "Deux séries de corrections incluses",
  "La mise en ligne et une prise en main",
  "Le même interlocuteur, et les bugs corrigés après la mise en ligne",
];

/** Questions reprises mot pour mot sur l'accueil et les pages de services. */
export const questionPrix = {
  question: "Combien coûte un site ?",
  answer:
    "Un site commence à 550 € pour le plus simple, avec son espace de gestion. Le prix dépend ensuite de ce qu’il doit faire : réservation, paiement, catalogue. Après la démonstration, vous recevez un devis clair.",
};

export const questionModifier = {
  question: "Pourrai-je modifier mon site moi-même ?",
  answer:
    "Oui. Chaque site comprend un espace pour le gérer vous-même, plus ou moins complet selon le projet, et je vous montre comment l’utiliser.",
};

export const questionPaiement = {
  question: "Quand est-ce que je paie ?",
  answer: `Rien pour la démonstration. Une fois le devis signé, le paiement se fait habituellement en trois fois : 40 % à la commande, 40 % à la validation et 20 % à la mise en ligne. Vous pouvez aussi louer votre site : ${prixLocation}, avec l’hébergement, le nom de domaine et l’entretien compris.`,
};

export const questionDomaine = {
  question: "Le nom de domaine et l’hébergement sont-ils compris ?",
  answer: `Pour un site acheté, ce sont des services externes : ils vous sont facturés à leur prix réel, sans marge, et annoncés dans le devis. En location, ils sont compris dans les ${offreLocation.parMois} € par mois.`,
};

export const questionDelai = {
  question: "Combien de temps faut-il ?",
  answer:
    "Cela dépend du projet et du moment où vous me confiez vos textes et vos photos. Le délai est écrit dans le devis.",
};

export const questionVisibilite = {
  question: "Mon site sera-t-il visible sur Google et les IA ?",
  answer:
    "Chaque site comprend les bases pour Google et pour les IA comme ChatGPT. Personne ne peut garantir une place, mais votre site sera clair et facile à comprendre pour eux.",
};

/* ---------------------------------- English ---------------------------------- */

const etapesInclusEn: { title: string; items: LigneInclus[] }[] = [
  {
    title: "Before we start",
    items: [
      {
        title: "A free demo",
        text: "A first version in your colours, to open on your phone, with no commitment.",
      },
      {
        title: "A real conversation about your business",
        text: "We look together at what you need, on WhatsApp, by phone, by video call or in person.",
      },
      {
        title: "A clear quote",
        text: "What is included, what is not, the price and the timeline: everything is in writing before we start.",
      },
    ],
  },
  {
    title: "During the build",
    items: [
      {
        title: "A result that looks like you",
        text: "Your colours, your photos and the way you talk to your customers, not a copied template.",
      },
      {
        title: "Designed for phones",
        text: "Your website looks good and works well on phones, tablets and computers.",
      },
      {
        title: "An area to manage everything yourself",
        text: "It comes with every website, more or less complete depending on the project. You edit your content without touching the code.",
      },
      {
        title: "The basics for Google and AI",
        text: "Titles, descriptions and site structure are taken care of so that Google and AI assistants understand your business.",
      },
      {
        title: "Two rounds of changes",
        text: "You group your feedback and I apply it. Two rounds are included in the price.",
      },
    ],
  },
  {
    title: "At launch",
    items: [
      {
        title: "Testing before going live",
        text: "I check the pages, links and forms, on phones and on computers.",
      },
      {
        title: "Going live",
        text: "I publish the website at your address and check that everything works.",
      },
      {
        title: "A walkthrough",
        text: "I show you how to use your area, on what you will really do day to day.",
      },
      {
        title: "Your logins",
        text: "You receive your logins and a simple summary of what was set up.",
      },
    ],
  },
  {
    title: "After launch",
    items: [
      {
        title: "Bugs get fixed",
        text: "If a problem comes from the website I delivered, I fix it, with no time limit, as long as nobody else has changed it.",
      },
      {
        title: "The same person to talk to",
        text: "You write directly to the person who built your website, here in Guadeloupe.",
      },
    ],
  },
];

const horsInclusEn: LigneInclus[] = [
  {
    title: "Domain name, hosting and external services",
    text: "Email, text messages, online payment: billed at the provider’s real price, with no markup. With a rental, hosting and the domain name are included.",
  },
  {
    title: "New features",
    text: "A new feature or a redesign after launch has its own price, which you agree to beforehand.",
  },
  {
    title: "Your texts and photos",
    text: "You send them to me, and the timeline starts once I have them.",
  },
  {
    title: "Photos, videos and social media",
    text: "I don’t offer them: I focus on websites, apps and tools.",
  },
];

const echeancesEn = [
  { part: 40, title: "On order", text: "Once the quote is signed." },
  { part: 40, title: "On approval", text: "When you have approved how it works." },
  { part: 20, title: "At launch", text: "When your website is live." },
];

const inclusEssentielEn = [
  "A free demo, before any decision",
  "A clear quote, with the price and the timeline",
  "A result that looks like you, designed for phones",
  "An area to manage everything yourself",
  "The basics for Google and AI",
  "Two rounds of changes included",
  "Going live and a walkthrough",
  "The same person to talk to, and bugs fixed after launch",
];

const questionsEn = {
  questionPrix: {
    question: "How much does a website cost?",
    answer:
      "A website starts at €550 for the simplest one, with its management area. The price then depends on what it needs to do: bookings, payments, a catalogue. After the demo, you receive a clear quote.",
  },
  questionModifier: {
    question: "Will I be able to edit my website myself?",
    answer:
      "Yes. Every website comes with an area to manage it yourself, more or less complete depending on the project, and I show you how to use it.",
  },
  questionPaiement: {
    question: "When do I pay?",
    answer: `Nothing for the demo. Once the quote is signed, payment is usually made in three instalments: 40% on order, 40% on approval and 20% at launch. You can also rent your website: €${offreLocation.signature} on signing, then €${offreLocation.parMois} a month, with hosting, the domain name and maintenance included.`,
  },
  questionDomaine: {
    question: "Are the domain name and hosting included?",
    answer: `For a website you buy, they are external services: they are billed at their real price, with no markup, and stated in the quote. With a rental, they are included in the €${offreLocation.parMois} a month.`,
  },
  questionDelai: {
    question: "How long does it take?",
    answer:
      "It depends on the project and on when you send me your texts and photos. The timeline is written in the quote.",
  },
  questionVisibilite: {
    question: "Will my website show up on Google and AI assistants?",
    answer:
      "Every website includes the basics for Google and for AI assistants like ChatGPT. Nobody can guarantee a ranking, but your website will be clear and easy for them to understand.",
  },
};

/** Textes de prestation dans la langue affichée. */
export function prestationPour(langue: Langue) {
  if (langue === "en") {
    return {
      etapesInclus: etapesInclusEn,
      horsInclus: horsInclusEn,
      echeances: echeancesEn,
      inclusEssentiel: inclusEssentielEn,
      ...questionsEn,
    };
  }
  return {
    etapesInclus,
    horsInclus,
    echeances,
    inclusEssentiel,
    questionPrix,
    questionModifier,
    questionPaiement,
    questionDomaine,
    questionDelai,
    questionVisibilite,
  };
}
