import type { FaqItem } from "@/components/site/FaqSection";
import type { Langue } from "@/lib/langue";
import {
  prestationPour,
  questionDelai,
  questionDomaine,
  questionModifier,
  questionPaiement,
  questionVisibilite,
} from "@/lib/prestation";
import { pageHead } from "@/lib/seo";

export type LandingReference = {
  name: string;
  kind: string;
  url: string;
  domain: string;
  image: string;
};

/** Bloc de texte de fond, pour les pages qui visent une recherche précise. */
export type LandingDetail = {
  title: string;
  paragraphs: string[];
  link?: { label: string; href: string };
};

export type LandingPage = {
  path: string;
  source: string;
  title: string;
  description: string;
  /** Nom de la page dans le fil d'Ariane. */
  nom: string;
  /** Service décrit par la page, pour Google et les IA. */
  service: string;
  /** Zones visées, si la page ne couvre pas toutes les zones du studio. */
  zones?: string[];
  eyebrow: string;
  headline: string;
  accent: string;
  intro: string;
  pointsTitle: string;
  points: { title: string; text: string }[];
  details?: LandingDetail[];
  reference: LandingReference;
  example?: { label: string; href: string };
  faq: FaqItem[];
};

const crystalBeach: LandingReference = {
  name: "Crystal Beach Courbaril",
  kind: "Un appartement de vacances à Saint-François, avec réservation directe.",
  url: "https://crystalbeachcourbaril.fr/",
  domain: "crystalbeachcourbaril.fr",
  image: "/realisations/crystal-beach",
};

const kafeCeramik: LandingReference = {
  name: "Kafé Céramik",
  kind: "Un café-atelier à Saint-François, avec réservation des ateliers en ligne.",
  url: "https://kafeceramik.fr/",
  domain: "kafeceramik.fr",
  image: "/realisations/kafe-ceramik",
};

const demoFaq: FaqItem = {
  question: "La démonstration est-elle vraiment gratuite ?",
  answer:
    "Oui, et elle ne vous engage à rien. Si vous ne souhaitez pas continuer, vous ne me devez rien.",
};

const priceFaq: FaqItem = {
  question: "Combien coûte un site ?",
  answer:
    "Un site vitrine commence à 550 €. Le prix dépend ensuite de ce qu’il doit faire. Après la démonstration, vous recevez un devis clair, avec ce qui est inclus et ce qui ne l’est pas.",
};

export const landingPages = {
  guadeloupe: {
    path: "/creation-site-internet-guadeloupe",
    source: "seo-guadeloupe",
    title: "Création de site internet en Guadeloupe dès 550 €",
    description:
      "Démonstration gratuite à vos couleurs : voyez votre site avant de payer. Site vitrine, réservation, paiement, créé aux Abymes pour toute la Guadeloupe.",
    nom: "Site internet en Guadeloupe",
    service: "Création de site internet en Guadeloupe",
    zones: ["Guadeloupe"],
    eyebrow: "Création de site internet en Guadeloupe",
    headline: "Votre site internet,",
    accent: "créé en Guadeloupe.",
    intro:
      "Je suis basé aux Abymes, et je crée des sites pour les commerces, artisans, hébergements et professionnels de toute la Guadeloupe. Vous voyez une démonstration à vos couleurs avant de décider.",
    pointsTitle: "Ce qui change avec un studio sur place",
    points: [
      {
        title: "Un interlocuteur à côté de chez vous",
        text: "On peut se voir, s’appeler ou s’écrire sur WhatsApp. Et je reste joignable après la mise en ligne.",
      },
      {
        title: "Votre activité, pas un modèle",
        text: "Vos services, vos photos, vos horaires, votre façon de parler à vos clients.",
      },
      {
        title: "Pensé pour le téléphone",
        text: "Vos clients vous cherchent sur leur téléphone. Le site leur donne vite ce qu’ils veulent savoir.",
      },
      {
        title: "Réservation, acompte, commande",
        text: "Si votre activité en a besoin, le site peut prendre des réservations, encaisser un acompte ou recevoir des commandes.",
      },
    ],
    details: [
      {
        title: "Quel site pour votre activité ?",
        paragraphs: [
          "Un site vitrine suffit souvent pour présenter votre activité et être contacté. Si vous recevez des clients sur rendez-vous, des voyageurs ou des commandes, le site peut aussi prendre des réservations, encaisser un paiement ou un acompte, et présenter un catalogue.",
          "Il peut commencer simple, puis évoluer avec vous. Dans tous les cas, il est pensé pour le téléphone et il comprend un espace pour le gérer vous-même.",
        ],
        link: { label: "Voir les sites internet", href: "/sites-web" },
      },
      {
        title: "Combien coûte un site internet en Guadeloupe ?",
        paragraphs: [
          "Un site commence à 550 € pour le plus simple, avec son espace de gestion. Le prix dépend ensuite de ce qu’il doit faire : réservation, paiement, catalogue. Après la démonstration, vous recevez un devis clair, avec le prix et le délai.",
          "Le nom de domaine, l’hébergement et les services externes sont à part : ils vous sont facturés à leur prix réel, sans marge, et ils sont annoncés dans le devis. Le paiement se fait habituellement en trois fois : 40 % à la commande, 40 % à la validation et 20 % à la mise en ligne.",
        ],
        link: { label: "Voir ce qui est inclus", href: "/ce-qui-est-inclus" },
      },
      {
        title: "Partout en Guadeloupe, depuis Les Abymes",
        paragraphs: [
          "Je suis basé aux Abymes, à côté de Pointe-à-Pitre, et je travaille avec toute la Guadeloupe, de Baie-Mahault à Basse-Terre, en passant par Le Gosier, Sainte-Anne, Saint-François ou Le Moule. On peut se voir sur place, ou tout faire sur WhatsApp, par téléphone ou en visio.",
          "Mes sites sont déjà en ligne : Kafé Céramik et Crystal Beach Courbaril à Saint-François, ou encore un cabinet médical.",
        ],
        link: { label: "Voir mes réalisations", href: "/realisations" },
      },
    ],
    reference: kafeCeramik,
    faq: [
      {
        question: "Travaillez-vous dans toute la Guadeloupe ?",
        answer:
          "Oui. Je suis aux Abymes et je travaille avec toute la Guadeloupe, sur place ou à distance.",
      },
      demoFaq,
      priceFaq,
      questionModifier,
      questionPaiement,
      questionDomaine,
      questionDelai,
      questionVisibilite,
    ],
  },
  martinique: {
    path: "/creation-site-internet-martinique",
    source: "seo-martinique",
    title: "Création de site internet en Martinique dès 550 €",
    description:
      "Un site internet pour votre activité en Martinique, créé à distance depuis la Guadeloupe. Démonstration gratuite à vos couleurs, sans engagement.",
    nom: "Site internet en Martinique",
    service: "Création de site internet en Martinique",
    zones: ["Martinique"],
    eyebrow: "Création de site internet en Martinique",
    headline: "Un site à votre image,",
    accent: "pour votre activité en Martinique.",
    intro:
      "Je suis basé en Guadeloupe et je travaille à distance avec les entreprises des Antilles. Même fuseau horaire, échanges par WhatsApp ou en visio, et une démonstration à vos couleurs avant toute décision.",
    pointsTitle: "Comment on travaille à distance",
    points: [
      {
        title: "Même heure, mêmes habitudes",
        text: "Vous m’écrivez pendant votre journée, je vous réponds pendant la mienne.",
      },
      {
        title: "Vous voyez avant de décider",
        text: "La démonstration s’ouvre sur votre téléphone. Vous pouvez la montrer autour de vous.",
      },
      {
        title: "Un seul interlocuteur",
        text: "Du premier échange au suivi après la mise en ligne, vous parlez toujours à la même personne.",
      },
      {
        title: "Votre site évolue avec vous",
        text: "Il peut commencer simple, puis accueillir réservation, paiement ou catalogue.",
      },
    ],
    reference: crystalBeach,
    faq: [
      {
        question: "Peut-on travailler sans se voir ?",
        answer:
          "Oui. Tout se fait facilement par WhatsApp, téléphone ou visio, et vous suivez chaque étape en ligne.",
      },
      demoFaq,
      priceFaq,
    ],
  },
  restaurant: {
    path: "/site-internet-restaurant",
    source: "seo-restaurant",
    title: "Site internet pour restaurant et traiteur, démo gratuite",
    description:
      "Votre carte, vos horaires, vos réservations ou commandes en direct, sur un site à votre image. Démo gratuite pour votre restaurant ou votre activité de traiteur.",
    nom: "Restaurants et traiteurs",
    service: "Site internet pour restaurant et traiteur",
    eyebrow: "Restaurants, traiteurs, pâtisseries",
    headline: "Un site qui donne faim,",
    accent: "et envie de réserver.",
    intro:
      "Vos clients veulent voir votre carte, vos horaires et comment vous joindre, sans chercher. Je crée un site à l’image de votre cuisine et de votre lieu, et je vous le montre avant que vous décidiez.",
    pointsTitle: "Ce que votre site peut faire",
    points: [
      {
        title: "Votre carte, toujours lisible",
        text: "Sur téléphone, sans PDF à télécharger ni photo floue d’un menu.",
      },
      {
        title: "Réservations ou commandes en direct",
        text: "Vos clients réservent ou commandent chez vous, selon ce qui convient à votre organisation.",
      },
      {
        title: "Vos horaires et votre adresse en un geste",
        text: "Un bouton pour appeler, un bouton pour venir.",
      },
      {
        title: "Vos menus de fêtes et de groupes",
        text: "Une page pour vos menus de Noël, vos buffets et vos événements, avec les demandes au même endroit.",
      },
    ],
    reference: kafeCeramik,
    faq: [
      {
        question: "J’ai déjà Facebook et Instagram, pourquoi un site ?",
        answer:
          "Vos réseaux restent utiles. Le site réunit tout au même endroit, et il aide à vous trouver quand on cherche un restaurant sur Google.",
      },
      {
        question: "Pourrai-je modifier ma carte ?",
        answer:
          "Oui si vous le souhaitez : c’est prévu au devis. Sinon, vous m’envoyez vos changements et je m’en occupe.",
      },
      demoFaq,
      priceFaq,
    ],
  },
  artisan: {
    path: "/site-internet-artisan",
    source: "seo-artisan",
    title: "Site internet pour artisan, demandes de devis, démo gratuite",
    description:
      "Électriciens, climatisation, rénovation, jardins : un site pour montrer vos réalisations et recevoir des demandes de devis. Démo gratuite, sans engagement.",
    nom: "Artisans",
    service: "Site internet pour artisan",
    eyebrow: "Artisans et entreprises de services",
    headline: "Vos chantiers parlent pour vous.",
    accent: "Votre site aussi.",
    intro:
      "Quand on cherche un artisan, on regarde qui il est, ce qu’il a déjà fait et comment le joindre. Je crée un site simple qui répond à ces trois questions, et je vous le montre avant que vous décidiez.",
    pointsTitle: "Ce que votre site peut faire",
    points: [
      {
        title: "Vos services et votre secteur",
        text: "Ce que vous faites, où vous intervenez, clairement écrit pour vos clients et pour Google.",
      },
      {
        title: "Vos réalisations en photos",
        text: "Une galerie de vos chantiers, ajoutés au fil du temps.",
      },
      {
        title: "Une demande de devis simple",
        text: "Un formulaire court qui vous donne les bonnes informations avant de rappeler.",
      },
      {
        title: "Un bouton pour vous appeler",
        text: "Sur téléphone, votre client vous joint en un geste, même depuis un chantier.",
      },
    ],
    reference: crystalBeach,
    faq: [
      {
        question: "Je n’ai pas le temps de m’en occuper.",
        answer:
          "C’est prévu : je prépare tout à partir de ce qui existe déjà, et je vous demande seulement de valider.",
      },
      {
        question: "Je n’ai pas beaucoup de photos.",
        answer:
          "Quelques photos prises au téléphone suffisent pour commencer. On pourra en ajouter ensuite.",
      },
      demoFaq,
      priceFaq,
    ],
  },
  locationSaisonniere: {
    path: "/site-internet-location-saisonniere",
    source: "seo-location",
    title: "Site de réservation pour gîte et location, démo gratuite",
    description:
      "Un site à votre nom pour votre gîte ou votre location saisonnière, avec réservation directe, en plus d’Airbnb et de Booking. Démonstration gratuite.",
    nom: "Gîtes et locations",
    service: "Site de réservation directe pour gîte et location saisonnière",
    eyebrow: "Gîtes, locations, chambres d’hôtes",
    headline: "Votre location mérite",
    accent: "son propre site.",
    intro:
      "Un site à votre nom présente votre lieu comme vous le voyez, et permet de réserver en direct, en plus de vos annonces. Je vous prépare une démonstration avant toute décision.",
    pointsTitle: "Ce que votre site peut faire",
    points: [
      {
        title: "Réservation directe",
        text: "Vos voyageurs réservent chez vous, sans passer par une plateforme pour chaque séjour.",
      },
      {
        title: "Vos photos, votre histoire",
        text: "Le lieu, les environs, vos conseils : ce qu’une annonce ne permet pas de raconter.",
      },
      {
        title: "Acompte en ligne",
        text: "Le site peut encaisser un acompte, sur votre propre compte, selon les règles que vous fixez.",
      },
      {
        title: "Un lien à donner à vos anciens voyageurs",
        text: "Ceux qui ont aimé votre lieu peuvent revenir directement chez vous.",
      },
    ],
    reference: crystalBeach,
    faq: [
      {
        question: "Dois-je quitter Airbnb ou Booking ?",
        answer:
          "Non. Votre site vient en plus de vos annonces. Vous gardez vos plateformes et vous ajoutez un canal à vous.",
      },
      {
        question: "Comment éviter les doubles réservations ?",
        answer:
          "Le calendrier du site se règle selon votre organisation. On regarde ensemble ce qu’il faut relier à vos plateformes actuelles.",
      },
      demoFaq,
      priceFaq,
    ],
  },
  beaute: {
    path: "/site-internet-salon-institut",
    source: "seo-beaute",
    title: "Site pour salon de coiffure et institut, démo gratuite",
    description:
      "Vos prestations, vos tarifs, vos réalisations et vos rendez-vous en ligne, sur un site à votre image. Démonstration gratuite pour votre salon ou votre institut.",
    nom: "Salons et instituts",
    service: "Site internet pour salon de coiffure et institut",
    eyebrow: "Coiffure, onglerie, institut, bien-être",
    headline: "Votre talent se voit.",
    accent: "Votre site doit le montrer.",
    intro:
      "Vos clientes vous découvrent sur Instagram, puis cherchent vos prestations, vos prix et comment prendre rendez-vous. Je crée un site qui répond à tout cela, et je vous le montre avant que vous décidiez.",
    pointsTitle: "Ce que votre site peut faire",
    points: [
      {
        title: "Vos prestations et vos tarifs",
        text: "Clairs et à jour, pour répondre aux questions avant même qu’on vous les pose.",
      },
      {
        title: "Rendez-vous en ligne",
        text: "Vos clientes choisissent un créneau à toute heure, même quand vous travaillez.",
      },
      {
        title: "Vos plus belles réalisations",
        text: "Une galerie à votre image, à côté de votre compte Instagram.",
      },
      {
        title: "Bons cadeaux",
        text: "Une page pour vendre vos bons cadeaux, pratique pour les fêtes.",
      },
    ],
    reference: kafeCeramik,
    faq: [
      {
        question: "J’ai déjà un compte Instagram qui marche bien.",
        answer:
          "Tant mieux, il reste votre vitrine. Le site aide les gens à passer à l’action : voir les prix, réserver, vous trouver sur Google.",
      },
      {
        question: "Puis-je garder mon outil de rendez-vous actuel ?",
        answer: "Oui, on peut le relier au site s’il vous convient.",
      },
      demoFaq,
      priceFaq,
    ],
  },
  antillais: {
    path: "/site-internet-commerce-antillais",
    source: "seo-antillais",
    title: "Site pour commerce antillais en métropole, démo gratuite",
    description:
      "Restaurant créole, traiteur antillais, épicerie, salon, association : un site créé depuis la Guadeloupe, qui garde le goût des Antilles. Démonstration gratuite.",
    nom: "Commerces antillais en métropole",
    service: "Site internet pour commerce antillais en métropole",
    zones: ["France"],
    eyebrow: "Commerces antillais en métropole",
    headline: "Un site qui a le goût des Antilles,",
    accent: "où que vous soyez.",
    intro:
      "Restaurant créole, traiteur, épicerie, salon, association : vous faites vivre les Antilles en métropole. Je vis en Guadeloupe, je connais cet univers, et je crée votre site à distance.",
    pointsTitle: "Pourquoi travailler avec un studio de Guadeloupe",
    points: [
      {
        title: "Pas besoin de tout expliquer",
        text: "Vos plats, vos produits, vos clients : on se comprend vite, et le site le montre.",
      },
      {
        title: "Tout se fait à distance",
        text: "WhatsApp, téléphone ou visio, à l’heure qui vous arrange.",
      },
      {
        title: "Vos commandes et vos événements",
        text: "Menus, traiteur, réservations, boutique : le site s’adapte à votre activité.",
      },
      {
        title: "Vous voyez avant de décider",
        text: "Je vous prépare une démonstration à vos couleurs, sans engagement.",
      },
    ],
    reference: kafeCeramik,
    faq: [
      {
        question: "Vous êtes en Guadeloupe, comment ça se passe ?",
        answer:
          "Très simplement : on échange par WhatsApp ou en visio. La métropole a quelques heures d’avance, et je m’organise pour vous répondre sur vos horaires.",
      },
      demoFaq,
      priceFaq,
    ],
  },
  noel: {
    path: "/site-commandes-noel",
    source: "seo-noel",
    title: "Site de commandes de Noël pour traiteur et pâtissier",
    description:
      "Traiteurs, pâtissiers, restaurateurs, fleuristes : une page à votre image pour vos menus de fêtes et vos commandes de Noël. Démonstration gratuite.",
    nom: "Commandes de Noël",
    service: "Site de commandes de Noël pour traiteur et pâtissier",
    eyebrow: "Traiteurs, pâtissiers, restaurateurs, fleuristes",
    headline: "Vos commandes de Noël,",
    accent: "au même endroit.",
    intro:
      "Une page à votre image où vos clients voient vos menus de fêtes et passent commande, sans dizaines de messages à suivre. Je vous prépare une démonstration avant toute décision.",
    pointsTitle: "Ce que votre page peut faire",
    points: [
      {
        title: "Vos menus et vos coffrets",
        text: "Photos, prix, quantités et ce qui est inclus, clairement présentés sur téléphone.",
      },
      {
        title: "Les commandes au même endroit",
        text: "Chaque demande arrive complète : nom, téléphone, plats, date de retrait ou de livraison.",
      },
      {
        title: "Vos dates limites",
        text: "Vos clients voient jusqu’à quand commander et quand récupérer leur commande.",
      },
      {
        title: "Un acompte si vous le souhaitez",
        text: "La page peut encaisser un acompte sur votre propre compte, selon vos règles.",
      },
    ],
    reference: kafeCeramik,
    example: { label: "Voir un exemple de page de commandes", href: "/exemple-commandes-noel" },
    faq: [
      {
        question: "Est-ce que ce sera prêt à temps ?",
        answer:
          "Plus on démarre tôt, plus vos clients ont le temps de commander. On fixe la date ensemble avant de signer le devis.",
      },
      {
        question: "Et après les fêtes ?",
        answer:
          "La page peut devenir un vrai site à votre image, ou resservir pour vos prochains événements.",
      },
      demoFaq,
      priceFaq,
    ],
  },
} satisfies Record<string, LandingPage>;

export function landingHead(page: LandingPage, langue: Langue = "fr") {
  const en = landingPour(page, "en");
  return pageHead(
    {
      path: page.path,
      title: page.title,
      description: page.description,
      nom: page.nom,
      service: { name: page.service, zones: page.zones, prixDepart: 550 },
      en: {
        title: en.title,
        description: en.description,
        nom: en.nom,
        service: { name: en.service, zones: en.zones, prixDepart: 550 },
      },
    },
    langue,
  );
}

/* ---------------------------------- English ---------------------------------- */

const enFaq = prestationPour("en");

const crystalBeachEn: LandingReference = {
  ...crystalBeach,
  kind: "A holiday apartment in Saint-François, with direct booking.",
};

const kafeCeramikEn: LandingReference = {
  ...kafeCeramik,
  kind: "A café and pottery workshop in Saint-François, with online workshop booking.",
};

const demoFaqEn: FaqItem = {
  question: "Is the demo really free?",
  answer:
    "Yes, and it doesn’t commit you to anything. If you don’t want to go further, you owe me nothing.",
};

const priceFaqEn: FaqItem = {
  question: "How much does a website cost?",
  answer:
    "A showcase website starts at €550. The price then depends on what it needs to do. After the demo, you receive a clear quote, with what is included and what is not.",
};

/** Textes anglais de chaque page, servis sous /en (mêmes adresses, mêmes images). */
const landingPagesEn: Record<keyof typeof landingPages, LandingPage> = {
  guadeloupe: {
    ...landingPages.guadeloupe,
    title: "Website design in Guadeloupe from €550",
    description:
      "A free demo in your colours: see your website before you pay. Showcase, bookings, payments, built in Les Abymes for all of Guadeloupe.",
    nom: "Websites in Guadeloupe",
    service: "Website design in Guadeloupe",
    eyebrow: "Website design in Guadeloupe",
    headline: "Your website,",
    accent: "made in Guadeloupe.",
    intro:
      "I’m based in Les Abymes, and I build websites for shops, tradespeople, accommodation and professionals all over Guadeloupe. You see a demo in your colours before you decide.",
    pointsTitle: "What a local studio changes",
    points: [
      {
        title: "Someone right next door",
        text: "We can meet, call or write on WhatsApp. And I stay reachable after launch.",
      },
      {
        title: "Your business, not a template",
        text: "Your services, your photos, your opening hours, the way you talk to your customers.",
      },
      {
        title: "Designed for phones",
        text: "Your customers look you up on their phone. The website quickly gives them what they want to know.",
      },
      {
        title: "Bookings, deposits, orders",
        text: "If your business needs it, the website can take bookings, collect a deposit or receive orders.",
      },
    ],
    details: [
      {
        title: "Which website for your business?",
        paragraphs: [
          "A showcase website is often enough to present your business and get contacted. If you see clients by appointment, host travellers or take orders, the website can also take bookings, collect a payment or a deposit, and show a catalogue.",
          "It can start simple, then grow with you. Either way, it’s designed for phones and comes with an area to manage it yourself.",
        ],
        link: { label: "See websites", href: "/sites-web" },
      },
      {
        title: "How much does a website cost in Guadeloupe?",
        paragraphs: [
          "A website starts at €550 for the simplest one, with its management area. The price then depends on what it needs to do: bookings, payments, a catalogue. After the demo, you receive a clear quote, with the price and the timeline.",
          "The domain name, hosting and external services are separate: they are billed at their real price, with no markup, and stated in the quote. Payment is usually made in three instalments: 40% on order, 40% on approval and 20% at launch.",
        ],
        link: { label: "See what’s included", href: "/ce-qui-est-inclus" },
      },
      {
        title: "All over Guadeloupe, from Les Abymes",
        paragraphs: [
          "I’m based in Les Abymes, next to Pointe-à-Pitre, and I work with all of Guadeloupe, from Baie-Mahault to Basse-Terre, via Le Gosier, Sainte-Anne, Saint-François or Le Moule. We can meet in person, or do everything on WhatsApp, by phone or by video call.",
          "My websites are already live: Kafé Céramik and Crystal Beach Courbaril in Saint-François, and a medical practice.",
        ],
        link: { label: "See my work", href: "/realisations" },
      },
    ],
    reference: kafeCeramikEn,
    faq: [
      {
        question: "Do you work all over Guadeloupe?",
        answer: "Yes. I’m in Les Abymes and I work with all of Guadeloupe, in person or remotely.",
      },
      demoFaqEn,
      priceFaqEn,
      enFaq.questionModifier,
      enFaq.questionPaiement,
      enFaq.questionDomaine,
      enFaq.questionDelai,
      enFaq.questionVisibilite,
    ],
  },
  martinique: {
    ...landingPages.martinique,
    title: "Website design in Martinique from €550",
    description:
      "A website for your business in Martinique, built remotely from Guadeloupe. A free demo in your colours, with no commitment.",
    nom: "Websites in Martinique",
    service: "Website design in Martinique",
    eyebrow: "Website design in Martinique",
    headline: "A website that looks like you,",
    accent: "for your business in Martinique.",
    intro:
      "I’m based in Guadeloupe and I work remotely with businesses across the French Caribbean. Same time zone, exchanges on WhatsApp or by video call, and a demo in your colours before any decision.",
    pointsTitle: "How we work remotely",
    points: [
      {
        title: "Same time, same habits",
        text: "You write to me during your day, I reply during mine.",
      },
      {
        title: "You see before you decide",
        text: "The demo opens on your phone. You can show it to the people around you.",
      },
      {
        title: "One person to talk to",
        text: "From the first exchange to the follow-up after launch, you always talk to the same person.",
      },
      {
        title: "Your website grows with you",
        text: "It can start simple, then add bookings, payments or a catalogue.",
      },
    ],
    reference: crystalBeachEn,
    faq: [
      {
        question: "Can we work without meeting?",
        answer:
          "Yes. Everything is easy on WhatsApp, by phone or by video call, and you follow every step online.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
  restaurant: {
    ...landingPages.restaurant,
    title: "Website for restaurants and caterers, free demo",
    description:
      "Your menu, your opening hours, your bookings or orders taken directly, on a website that looks like you. A free demo for your restaurant or catering business.",
    nom: "Restaurants and caterers",
    service: "Website for restaurants and caterers",
    eyebrow: "Restaurants, caterers, pastry shops",
    headline: "A website that makes people hungry,",
    accent: "and keen to book.",
    intro:
      "Your customers want to see your menu, your opening hours and how to reach you, without searching. I build a website in the image of your food and your place, and I show it to you before you decide.",
    pointsTitle: "What your website can do",
    points: [
      {
        title: "Your menu, always readable",
        text: "On phones, with no PDF to download or blurry photo of a menu.",
      },
      {
        title: "Bookings or orders taken directly",
        text: "Your customers book or order with you, in the way that suits how you’re organised.",
      },
      {
        title: "Your opening hours and address in one tap",
        text: "One button to call, one button to get there.",
      },
      {
        title: "Your holiday and group menus",
        text: "A page for your Christmas menus, buffets and events, with requests in one place.",
      },
    ],
    reference: kafeCeramikEn,
    faq: [
      {
        question: "I already have Facebook and Instagram, why a website?",
        answer:
          "Your social pages stay useful. The website brings everything together in one place, and helps people find you when they search for a restaurant on Google.",
      },
      {
        question: "Will I be able to edit my menu?",
        answer:
          "Yes if you want: it’s planned in the quote. Otherwise, you send me your changes and I take care of them.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
  artisan: {
    ...landingPages.artisan,
    title: "Website for tradespeople, quote requests, free demo",
    description:
      "Electricians, air conditioning, renovation, gardening: a website to show your work and receive quote requests. Free demo, no commitment.",
    nom: "Tradespeople",
    service: "Website for tradespeople",
    eyebrow: "Tradespeople and service businesses",
    headline: "Your work speaks for you.",
    accent: "So should your website.",
    intro:
      "When people look for a tradesperson, they check who they are, what they’ve already done and how to reach them. I build a simple website that answers those three questions, and I show it to you before you decide.",
    pointsTitle: "What your website can do",
    points: [
      {
        title: "Your services and your area",
        text: "What you do and where you work, written clearly for your customers and for Google.",
      },
      {
        title: "Your work in photos",
        text: "A gallery of your jobs, added over time.",
      },
      {
        title: "A simple quote request",
        text: "A short form that gives you the right information before you call back.",
      },
      {
        title: "A button to call you",
        text: "On phones, your customer reaches you in one tap, even from a job site.",
      },
    ],
    reference: crystalBeachEn,
    faq: [
      {
        question: "I don’t have time to deal with it.",
        answer:
          "That’s planned for: I prepare everything from what already exists, and only ask you to approve.",
      },
      {
        question: "I don’t have many photos.",
        answer: "A few photos taken on your phone are enough to start. We can add more later.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
  locationSaisonniere: {
    ...landingPages.locationSaisonniere,
    title: "Booking website for holiday rentals, free demo",
    description:
      "A website in your name for your holiday rental or guest house, with direct booking, on top of Airbnb and Booking. Free demo.",
    nom: "Holiday rentals",
    service: "Direct booking website for holiday rentals",
    eyebrow: "Holiday rentals, guest houses, B&Bs",
    headline: "Your rental deserves",
    accent: "its own website.",
    intro:
      "A website in your name presents your place the way you see it, and lets guests book directly, on top of your listings. I prepare a demo for you before any decision.",
    pointsTitle: "What your website can do",
    points: [
      {
        title: "Direct booking",
        text: "Your guests book with you, without going through a platform for every stay.",
      },
      {
        title: "Your photos, your story",
        text: "The place, the surroundings, your tips: what a listing doesn’t let you tell.",
      },
      {
        title: "Online deposit",
        text: "The website can collect a deposit, into your own account, under the rules you set.",
      },
      {
        title: "A link for your past guests",
        text: "Those who loved your place can come back directly to you.",
      },
    ],
    reference: crystalBeachEn,
    faq: [
      {
        question: "Do I have to leave Airbnb or Booking?",
        answer:
          "No. Your website comes on top of your listings. You keep your platforms and add a channel of your own.",
      },
      {
        question: "How do I avoid double bookings?",
        answer:
          "The website’s calendar is set up to match how you’re organised. We look together at what needs connecting to your current platforms.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
  beaute: {
    ...landingPages.beaute,
    title: "Website for hair salons and beauty salons, free demo",
    description:
      "Your services, your prices, your work and online appointments, on a website that looks like you. A free demo for your salon.",
    nom: "Salons and spas",
    service: "Website for hair salons and beauty salons",
    eyebrow: "Hair, nails, beauty, wellness",
    headline: "Your talent shows.",
    accent: "Your website should show it.",
    intro:
      "Your clients discover you on Instagram, then look for your services, your prices and how to book an appointment. I build a website that answers all that, and I show it to you before you decide.",
    pointsTitle: "What your website can do",
    points: [
      {
        title: "Your services and your prices",
        text: "Clear and up to date, to answer questions before they’re even asked.",
      },
      {
        title: "Online appointments",
        text: "Your clients pick a time slot at any hour, even while you’re working.",
      },
      {
        title: "Your best work",
        text: "A gallery in your image, alongside your Instagram account.",
      },
      {
        title: "Gift vouchers",
        text: "A page to sell your gift vouchers, handy for the holidays.",
      },
    ],
    reference: kafeCeramikEn,
    faq: [
      {
        question: "I already have an Instagram account that works well.",
        answer:
          "Great, it remains your shop window. The website helps people take action: see the prices, book, find you on Google.",
      },
      {
        question: "Can I keep my current appointment tool?",
        answer: "Yes, we can connect it to the website if it works for you.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
  antillais: {
    ...landingPages.antillais,
    title: "Website for Caribbean shops in mainland France, free demo",
    description:
      "Creole restaurant, Caribbean caterer, grocery, salon, association: a website built from Guadeloupe that keeps the flavour of the Caribbean. Free demo.",
    nom: "Caribbean shops in mainland France",
    service: "Website for Caribbean businesses in mainland France",
    eyebrow: "Caribbean businesses in mainland France",
    headline: "A website with the flavour of the Caribbean,",
    accent: "wherever you are.",
    intro:
      "Creole restaurant, caterer, grocery, salon, association: you bring the Caribbean to life in mainland France. I live in Guadeloupe, I know this world, and I build your website remotely.",
    pointsTitle: "Why work with a studio in Guadeloupe",
    points: [
      {
        title: "No need to explain everything",
        text: "Your dishes, your products, your customers: we understand each other quickly, and the website shows it.",
      },
      {
        title: "Everything is done remotely",
        text: "WhatsApp, phone or video call, at a time that suits you.",
      },
      {
        title: "Your orders and your events",
        text: "Menus, catering, bookings, shop: the website adapts to your business.",
      },
      {
        title: "You see before you decide",
        text: "I prepare a demo in your colours, with no commitment.",
      },
    ],
    reference: kafeCeramikEn,
    faq: [
      {
        question: "You’re in Guadeloupe, how does it work?",
        answer:
          "Very simply: we talk on WhatsApp or by video call. Mainland France is a few hours ahead, and I organise myself to reply during your hours.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
  noel: {
    ...landingPages.noel,
    title: "Christmas order website for caterers and pastry chefs",
    description:
      "Caterers, pastry chefs, restaurants, florists: a page in your image for your holiday menus and Christmas orders. Free demo.",
    nom: "Christmas orders",
    service: "Christmas order website for caterers and pastry chefs",
    eyebrow: "Caterers, pastry chefs, restaurants, florists",
    headline: "Your Christmas orders,",
    accent: "all in one place.",
    intro:
      "A page in your image where your customers see your holiday menus and place their order, without dozens of messages to keep track of. I prepare a demo for you before any decision.",
    pointsTitle: "What your page can do",
    points: [
      {
        title: "Your menus and gift boxes",
        text: "Photos, prices, quantities and what’s included, clearly presented on phones.",
      },
      {
        title: "Orders in one place",
        text: "Each request arrives complete: name, phone, dishes, pick-up or delivery date.",
      },
      {
        title: "Your deadlines",
        text: "Your customers see until when they can order and when to pick up their order.",
      },
      {
        title: "A deposit if you want",
        text: "The page can collect a deposit into your own account, under your rules.",
      },
    ],
    reference: kafeCeramikEn,
    example: {
      label: "See an example order page (in French)",
      href: "/exemple-commandes-noel",
    },
    faq: [
      {
        question: "Will it be ready in time?",
        answer:
          "The earlier we start, the more time your customers have to order. We set the date together before signing the quote.",
      },
      {
        question: "And after the holidays?",
        answer:
          "The page can become a full website in your image, or be reused for your next events.",
      },
      demoFaqEn,
      priceFaqEn,
    ],
  },
};

/** La page dans la langue affichée. */
export function landingPour(page: LandingPage, langue: Langue): LandingPage {
  if (langue === "fr") return page;
  const cle = (Object.keys(landingPages) as (keyof typeof landingPages)[]).find(
    (nom) => landingPages[nom].path === page.path,
  );
  return cle ? landingPagesEn[cle] : page;
}
