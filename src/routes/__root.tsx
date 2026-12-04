import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  redirect,
  retainSearchParams,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site/Nav";
import { SiteFooter } from "../components/site/Footer";
import { contactInfo, socialLinks } from "../lib/contact-info";
import { offreLocation } from "../lib/location";
import { IMAGE_PARTAGE, SITE_URL } from "../lib/seo";
import { WhatsAppFloat } from "../components/site/WhatsApp";
import { scriptAnimations, useSiteMotion } from "../components/site/Motion";
import { GoogleAdsConsent } from "../components/site/GoogleAdsConsent";
import { hasAdvertisingTrackingLoaded, isAdvertisingExcludedPath } from "../lib/google-ads";
import { langueDe, useLangue, useT } from "../lib/langue";

function NotFoundComponent() {
  const t = useT();
  return (
    <div className="grid min-h-[70svh] place-items-center bg-[#0d1715] px-5 text-[#f7f7ef]">
      <div className="max-w-lg text-center">
        <div className="text-sm font-black uppercase tracking-[0.18em] text-[#54d7c8]">
          {t("Erreur 404", "Error 404")}
        </div>
        <h1 className="mt-4 font-display text-5xl font-black tracking-[-0.05em]">
          {t("Cette page n’existe plus.", "This page no longer exists.")}
        </h1>
        <p className="mt-4 text-white/65">
          {t(
            "L’adresse a peut-être changé. Vous cherchiez sans doute l’une de ces pages :",
            "The address may have changed. You were probably looking for one of these pages:",
          )}
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/realisations"
            className="inline-flex min-h-11 items-center rounded-full bg-[#54d7c8] px-6 text-sm font-black text-[#0d1715]"
          >
            {t("Mes réalisations", "My work")}
          </Link>
          <Link
            to="/demo-gratuite"
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-6 text-sm font-bold text-white"
          >
            {t("Démo gratuite", "Free demo")}
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-6 text-sm font-bold text-white"
          >
            {t("Accueil", "Home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const t = useT();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="grid min-h-[70svh] place-items-center bg-[#0d1715] px-5 text-[#f7f7ef]">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl font-black tracking-tight">
          {t("La page n’a pas chargé.", "The page did not load.")}
        </h1>
        <p className="mt-3 text-sm text-white/55">
          {t(
            "Un imprévu est survenu. Vous pouvez relancer la page.",
            "Something unexpected happened. You can reload the page.",
          )}
        </p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-full bg-[#54d7c8] px-6 py-3 text-sm font-black text-[#0d1715]"
        >
          {t("Réessayer", "Try again")}
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<Record<string, never>>()({
  staticData: { sitemap: false },
  // « lang=en » vient de l'adresse /en/… (voir src/lib/langue.ts) et suit chaque lien.
  validateSearch: (search: Record<string, unknown>): { lang?: "en" } =>
    search.lang === "en" ? { lang: "en" } : {},
  search: { middlewares: [retainSearchParams(["lang"])] },
  beforeLoad: ({ location, preload }) => {
    if (
      !preload &&
      isAdvertisingExcludedPath(location.pathname) &&
      hasAdvertisingTrackingLoaded()
    ) {
      // Unload Google's collectors before rendering an isolated page after SPA navigation.
      throw redirect({ href: location.href, reloadDocument: true });
    }
  },
  head: ({ match }) => {
    const en = langueDe(match.search) === "en";
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Gwada Web Studio" },
        {
          name: "description",
          content: en
            ? "Websites, apps, custom tools and Google review cards, made in Guadeloupe. Bookings, payments, catalogue and management area."
            : "Sites internet, applications, outils sur mesure et cartes d’avis Google, créés en Guadeloupe. Réservation, paiement, catalogue et espace de gestion.",
        },
        { name: "author", content: "Gwada Web Studio" },
        {
          name: "google-site-verification",
          content: "bVbSteteGtqk-AbcGeJ-rIW1xQJzeorw829bxNwjyCk",
        },
        {
          property: "og:title",
          content: "Gwada Web Studio",
        },
        {
          property: "og:description",
          content: en
            ? "Custom websites, apps and tools for businesses in Guadeloupe, Martinique and France."
            : "Sites internet, applications et outils sur mesure pour les entreprises de Guadeloupe, de Martinique et de France.",
        },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: contactInfo.brand },
        { property: "og:locale", content: en ? "en_US" : "fr_FR" },
        { property: "og:image", content: IMAGE_PARTAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        {
          property: "og:image:alt",
          content: en
            ? "Gwada Web Studio: see your website before you pay"
            : "Gwada Web Studio : voyez votre site avant de payer",
        },
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "Gwada Web Studio",
        },
        {
          name: "twitter:description",
          content: en
            ? "Custom websites, apps and tools for businesses in Guadeloupe, Martinique and France."
            : "Sites internet, applications et outils sur mesure pour les entreprises de Guadeloupe, de Martinique et de France.",
        },
        { name: "twitter:image", content: IMAGE_PARTAGE },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Manrope:wght@500;600;700;800&display=swap",
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function offre(name: string, chemin: string, prixDepart?: number) {
  return {
    "@type": "Offer",
    url: `https://gwadawebstudio.fr${chemin}`,
    itemOffered: { "@type": "Service", name },
    ...(prixDepart
      ? {
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: prixDepart,
            priceCurrency: "EUR",
          },
        }
      : {}),
  };
}

function RootShell({ children }: { children: ReactNode }) {
  const langue = useLangue();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://gwadawebstudio.fr/#studio",
        name: contactInfo.brand,
        description:
          langue === "en"
            ? "Custom websites, web apps, business tools, automations and Google review cards, made in Guadeloupe for businesses in Guadeloupe, Martinique and remotely across France."
            : "Création de sites internet, d’applications, d’outils sur mesure, d’automatisations et de cartes d’avis Google, en Guadeloupe, en Martinique et à distance dans toute la France.",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo-gws.png`,
        image: IMAGE_PARTAGE,
        email: contactInfo.email,
        telephone: contactInfo.phoneHref,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Les Abymes",
          addressRegion: "Guadeloupe",
          addressCountry: "GP",
        },
        // Mêmes horaires et même fiche que sur Google.
        hasMap: "https://www.google.com/maps?cid=2356035340124512315",
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "08:00",
          closes: "21:00",
        },
        priceRange: "À partir de 550 €",
        areaServed: ["Guadeloupe", "Martinique", "France"],
        sameAs: socialLinks.map((link) => link.href),
        knowsAbout: [
          "Création de site internet",
          "Application web",
          "Automatisation",
          "Intelligence artificielle",
          "Référencement naturel (SEO)",
          "Optimisation pour les moteurs de réponse (AEO)",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services de Gwada Web Studio",
          itemListElement: [
            offre("Création de site internet", "/sites-web", 550),
            {
              ...offre("Location de site internet sur mesure", "/location-site-internet"),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: offreLocation.parMois,
                priceCurrency: "EUR",
                unitCode: "MON",
              },
            },
            offre("Applications et outils sur mesure", "/outils-metier"),
            offre("Automatisation et IA", "/automatisation-ia"),
            offre("Référencement Google et IA (SEO, AEO)", "/referencement-google-ia"),
            offre("Cartes d’avis Google", "/cartes-nfc", 29.9),
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://gwadawebstudio.fr/#site",
        url: `${SITE_URL}/`,
        name: contactInfo.brand,
        inLanguage: ["fr", "en"],
        publisher: { "@id": "https://gwadawebstudio.fr/#studio" },
      },
    ],
  };

  return (
    <html lang={langue} id="top" className="gws-anim" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAnimations }} />
        <noscript>
          <style>{`.gws-anim [data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useSiteMotion();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isolated =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/a/") ||
    pathname.startsWith("/exemple-") ||
    pathname === "/coq" ||
    pathname === "/sos-trop-deau";

  if (isolated) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-[#0d1715]">
      <SiteNav />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
      <GoogleAdsConsent />
    </div>
  );
}
