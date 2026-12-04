import type { AnyRouteMatch } from "@tanstack/react-router";
import { cheminPublic, type Langue } from "@/lib/langue";

type BaliseMeta = NonNullable<AnyRouteMatch["meta"]>[number];

/** Adresse publique du site, sans barre finale. */
export const SITE_URL = "https://gwadawebstudio.fr";

/** Image affichée quand un lien du site est partagé (WhatsApp, Facebook…), 1200 × 630. */
export const IMAGE_PARTAGE = `${SITE_URL}/partage-gwada-web-studio.jpg`;

const ZONES = ["Guadeloupe", "Martinique", "France"];

export type ServiceSeo = {
  name: string;
  /** Zones visées par la page, si elle ne couvre pas toutes les zones du studio. */
  zones?: string[];
  prixDepart?: number;
};

type TextesPage = {
  title: string;
  description: string;
  /** Titre et description du lien partagé, s'ils diffèrent de ceux de Google. */
  partage?: { title: string; description: string };
  /** Nom de la page dans le fil d'Ariane. Sans nom, pas de fil d'Ariane. */
  nom?: string;
  service?: ServiceSeo;
  /** Autres données structurées propres à la page. */
  donnees?: Record<string, unknown>[];
};

export type PageSeo = TextesPage & {
  path: string;
  /** Version anglaise de la page, servie sous /en. */
  en?: TextesPage;
};

function filAriane(url: string, nom: string, langue: Langue) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: langue === "en" ? "Home" : "Accueil",
        item: `${SITE_URL}${cheminPublic("/", langue)}`,
      },
      { "@type": "ListItem", position: 2, name: nom, item: url },
    ],
  };
}

function donneesService(url: string, description: string, service: ServiceSeo) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description,
    url,
    provider: { "@id": `${SITE_URL}/#studio` },
    areaServed: service.zones ?? ZONES,
    ...(service.prixDepart
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: service.prixDepart,
              priceCurrency: "EUR",
            },
          },
        }
      : {}),
  };
}

/**
 * Titre, description, lien canonique, partage et données structurées d'une page,
 * dans la langue affichée. Une page qui a une version anglaise annonce ses deux langues
 * à Google (hreflang).
 */
export function pageHead(page: PageSeo, langue: Langue = "fr") {
  const anglais = langue === "en" && page.en ? page.en : null;
  const textes: TextesPage = anglais ?? page;
  const { title, description, partage, nom, service, donnees = [] } = textes;
  const langueAffichee: Langue = anglais ? "en" : "fr";
  const url = `${SITE_URL}${cheminPublic(page.path, langueAffichee)}`;
  const titrePartage = partage?.title ?? title;
  const descriptionPartage = partage?.description ?? description;
  const structurees = [
    ...(nom ? [filAriane(url, nom, langueAffichee)] : []),
    ...(service ? [donneesService(url, description, service)] : []),
    ...donnees,
  ];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: titrePartage },
      { property: "og:description", content: descriptionPartage },
      { property: "og:url", content: url },
      { property: "og:locale", content: langueAffichee === "en" ? "en_US" : "fr_FR" },
      { name: "twitter:title", content: titrePartage },
      { name: "twitter:description", content: descriptionPartage },
      // Le routeur écrit ces objets dans la page en JSON-LD, sans passer par une balise meta.
      ...structurees.map((objet) => ({ "script:ld+json": objet }) as unknown as BaliseMeta),
    ],
    links: [
      { rel: "canonical", href: url },
      ...(page.en
        ? [
            { rel: "alternate", hrefLang: "fr", href: `${SITE_URL}${page.path}` },
            {
              rel: "alternate",
              hrefLang: "en",
              href: `${SITE_URL}${cheminPublic(page.path, "en")}`,
            },
            { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${page.path}` },
          ]
        : []),
    ],
  };
}
