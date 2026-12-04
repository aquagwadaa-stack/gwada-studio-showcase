import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Mail,
  Palette,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Star,
  Wifi,
} from "lucide-react";
import { FaqSection } from "@/components/site/FaqSection";
import { reveal, rise } from "@/components/site/Motion";
import { contactInfo } from "@/lib/contact-info";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { pageHead, SITE_URL } from "@/lib/seo";

function produitStructure(langue: "fr" | "en") {
  const en = langue === "en";
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: en ? "NFC card for Google reviews" : "Carte NFC pour avis Google",
    description: en
      ? "NFC card with a QR code that opens your business’s Google review page directly. Setup included, 1-year warranty, no subscription."
      : "Carte NFC avec QR code qui ouvre directement la page d’avis Google de votre établissement. Configuration incluse, garantie 1 an, sans abonnement.",
    image: `${SITE_URL}/carte-nfc-google-avis.webp`,
    brand: { "@type": "Brand", name: "Gwada Web Studio" },
    offers: {
      "@type": "AggregateOffer",
      url: en ? `${SITE_URL}/en/cartes-nfc` : `${SITE_URL}/cartes-nfc`,
      priceCurrency: "EUR",
      lowPrice: "29.90",
      highPrice: "39.90",
      offerCount: 2,
    },
  };
}

export const Route = createFileRoute("/cartes-nfc")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/cartes-nfc",
        title: "Carte NFC pour avis Google dès 29,90 €, sans abonnement",
        description:
          "Cartes NFC + QR pour faciliter les avis Google : version standard à 29,90 € ou personnalisée à 39,90 €. Configuration incluse, garantie 1 an, sans abonnement.",
        nom: "Cartes d’avis Google",
        donnees: [produitStructure("fr")],
        en: {
          title: "NFC card for Google reviews from €29.90, no subscription",
          description:
            "NFC + QR cards that make Google reviews easy: standard version at €29.90 or custom at €39.90. Setup included, 1-year warranty, no subscription.",
          nom: "Google review cards",
          donnees: [produitStructure("en")],
        },
      },
      langueDe(match.search),
    ),
  component: CartesNfcPage,
});

const offers = [
  {
    name: "Standard",
    price: "29,90 €",
    accent: "#54d7c8",
    description: "Le modèle Gwada Web Studio, configuré pour votre fiche Google.",
    tag: "Prête à l’emploi",
    features: [
      "Carte NFC + QR code",
      "Lien direct vers vos avis Google",
      "Programmation et configuration incluses",
      "Garantie 1 an",
      "Aucun abonnement",
    ],
    en: {
      name: "Standard",
      price: "€29.90",
      description: "The Gwada Web Studio design, set up for your Google Business Profile.",
      tag: "Ready to use",
      cta: "Contact me about the standard card",
      features: [
        "NFC card + QR code",
        "Direct link to your Google reviews",
        "Programming and setup included",
        "1-year warranty",
        "No subscription",
      ],
    },
  },
  {
    name: "Personnalisée",
    price: "39,90 €",
    accent: "#ff7c6c",
    description: "Le même fonctionnement avec un visuel adapté à votre entreprise.",
    tag: "Design à votre image",
    features: [
      "Tout ce qui est inclus dans la version Standard",
      "Logo de votre entreprise",
      "Couleurs adaptées à votre identité",
      "Garantie 1 an",
      "Aucun abonnement",
    ],
    en: {
      name: "Custom",
      price: "€39.90",
      description: "The same way it works, with a design adapted to your business.",
      tag: "Designed in your image",
      cta: "Contact me about the custom card",
      features: [
        "Everything included in the Standard version",
        "Your business logo",
        "Colours adapted to your brand",
        "1-year warranty",
        "No subscription",
      ],
    },
  },
] as const;

const questionsEn = [
  {
    question: "How does an NFC card for Google reviews work?",
    answer:
      "Your customer holds their phone near the card, or scans the QR code, and your Google review page opens directly. They no longer have to search for your business or find a link.",
  },
  {
    question: "How much does a Google review card cost?",
    answer:
      "The Standard version costs €29.90. The Custom version, with your logo and colours, costs €39.90. It’s a one-off payment, with no subscription.",
  },
  {
    question: "Is the card already set up?",
    answer:
      "Yes. Programming and setup are included: the card is set up for your Google Business Profile before use.",
  },
  {
    question: "What if my customer’s phone doesn’t detect the card?",
    answer: "The QR code is still there as an alternative: they just scan it.",
  },
  {
    question: "Is there a warranty?",
    answer: "Yes. Both versions come with a 1-year warranty.",
  },
];

const questions = [
  {
    question: "Comment fonctionne une carte NFC pour les avis Google ?",
    answer:
      "Votre client approche son téléphone de la carte, ou scanne le QR code, et votre page d’avis Google s’ouvre directement. Il n’a plus à chercher votre établissement ni à retrouver un lien.",
  },
  {
    question: "Combien coûte une carte d’avis Google ?",
    answer:
      "La version Standard coûte 29,90 €. La version Personnalisée, avec votre logo et vos couleurs, coûte 39,90 €. C’est un paiement unique, sans abonnement.",
  },
  {
    question: "La carte est-elle déjà configurée ?",
    answer:
      "Oui. La programmation et la configuration sont incluses : la carte est configurée pour votre fiche Google avant utilisation.",
  },
  {
    question: "Et si le téléphone de mon client ne détecte pas la carte ?",
    answer: "Le QR code reste disponible en alternative : il suffit de le scanner.",
  },
  {
    question: "Y a-t-il une garantie ?",
    answer: "Oui. Les deux versions sont garanties 1 an.",
  },
];

function CartesNfcPage() {
  const langue = useLangue();
  const t = useT();
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden border-b border-white/10 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="gws-grid absolute inset-0 opacity-20" />

        <div className="relative mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.88fr_1.12fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-white/70">
              <Wifi className="h-3.5 w-3.5 text-[#54d7c8]" />
              {t("Cartes NFC pour avis Google", "NFC cards for Google reviews")}
            </div>

            <h1 className="gws-rise mt-6 font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.045em]">
              {t("Plus simple de demander un avis.", "Easier to ask for a review.")}
              <span className="block">
                {t("Plus simple d’en laisser un.", "Easier to leave one.")}
              </span>
            </h1>

            <p
              {...rise(1)}
              className="gws-rise mt-5 max-w-2xl text-base leading-relaxed text-white/68 sm:text-[17px]"
            >
              {t(
                "Une carte posée sur votre comptoir suffit : vos clients approchent leur téléphone ou scannent le QR code et arrivent directement sur votre page d’avis Google.",
                "A card on your counter is all it takes: your customers hold their phone near it or scan the QR code and land straight on your Google review page.",
              )}
            </p>

            <div {...rise(2)} className="gws-rise mt-7 flex flex-wrap gap-2">
              {[
                ["NFC + QR", Wifi],
                [t("Dès 29,90 €", "From €29.90"), Star],
                [t("Sans abonnement", "No subscription"), Check],
                [t("Garantie 1 an", "1-year warranty"), ShieldCheck],
              ].map(([label, Icon]) => {
                const BadgeIcon = Icon as typeof Wifi;
                return (
                  <span
                    key={label as string}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-4 py-2 text-xs font-black text-white/65"
                  >
                    <BadgeIcon className="h-3.5 w-3.5 text-[#54d7c8]" />
                    {label as string}
                  </span>
                );
              })}
            </div>

            <div {...rise(3)} className="gws-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#offres"
                className="gws-button-primary inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-sm font-black"
              >
                {t("Voir les deux versions", "See both versions")}{" "}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/[0.05]"
              >
                {t("Me contacter", "Contact me")}
              </Link>
            </div>
          </div>

          <ProductShowcase />
        </div>
      </section>

      <section
        id="offres"
        className="bg-[#f7f7ef] px-5 py-16 text-[#101a18] sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <div {...reveal()} className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
                {t(
                  "Même fonctionnement. Le design fait la différence.",
                  "Same way it works. The design makes the difference.",
                )}
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[#5f6b67] lg:justify-self-end lg:text-right sm:text-lg">
              {t(
                "La version Standard reprend le modèle Gwada Web Studio. La version Personnalisée conserve exactement le même fonctionnement, avec votre logo et vos couleurs.",
                "The Standard version uses the Gwada Web Studio design. The Custom version works exactly the same way, with your logo and colours.",
              )}
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {offers.map((offer, index) => (
              <article
                key={offer.name}
                {...reveal(index)}
                className={`relative flex flex-col overflow-hidden rounded-[2rem] border p-6 shadow-[0_18px_50px_rgba(27,46,40,.07)] sm:p-8 ${offer.name === "Personnalisée" ? "border-[#efb8b2] bg-[#fff9f7]" : "border-[#d2dad5] bg-white"}`}
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: offer.accent }}
                />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {offer.name === "Personnalisée" && (
                        <Palette className="h-4 w-4 text-[#ef6f61]" />
                      )}
                      <h3 className="text-2xl font-black">{t(offer.name, offer.en.name)}</h3>
                      <span
                        className="rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider"
                        style={{
                          backgroundColor: `${offer.accent}18`,
                          color: offer.name === "Personnalisée" ? "#b94f45" : "#167f74",
                        }}
                      >
                        {t(offer.tag, offer.en.tag)}
                      </span>
                    </div>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#64716c]">
                      {t(offer.description, offer.en.description)}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <div
                      className="text-4xl font-black tracking-[-0.05em]"
                      style={{ color: offer.name === "Personnalisée" ? "#ef6f61" : "#167f74" }}
                    >
                      {t(offer.price, offer.en.price)}
                    </div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#7b8783]">
                      {t("paiement unique", "one-off payment")}
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-3 border-t border-[#e1e6e3] pt-6">
                  {(langue === "en" ? offer.en.features : offer.features).map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 text-[15px] font-semibold text-[#3f4d48]"
                    >
                      <span
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                        style={{ backgroundColor: `${offer.accent}22`, color: offer.accent }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      {feature}
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#101a18] px-5 text-sm font-black text-white transition hover:-translate-y-0.5"
                >
                  {t(`Me contacter pour la ${offer.name.toLowerCase()}`, offer.en.cta)}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-[1.4rem] border border-[#d6ddd9] bg-white/65 px-5 py-4 text-sm text-[#5f6b67] sm:flex-row sm:items-center sm:justify-between">
            <span>
              <strong className="text-[#101a18]">
                {t("Dans les deux cas :", "In both cases:")}
              </strong>{" "}
              {t(
                "la carte est configurée pour votre fiche Google avant utilisation.",
                "the card is set up for your Google Business Profile before use.",
              )}
            </span>
            <span className="shrink-0 text-xs font-black uppercase tracking-wider text-[#167f74]">
              {t("Aucun abonnement", "No subscription")}
            </span>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div {...reveal()}>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t(
                "Retirer les étapes inutiles entre le client et votre page d’avis.",
                "Remove the needless steps between your customer and your review page.",
              )}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/62">
              {t(
                "Plus besoin de chercher votre établissement sur Google ou de retrouver un lien : l’accès à la page d’avis est déjà prêt sur la carte.",
                "No more searching for your business on Google or digging up a link: the way to your review page is ready on the card.",
              )}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              [
                Smartphone,
                t("Approchez", "Tap"),
                t("Le téléphone détecte la carte NFC.", "The phone detects the NFC card."),
              ],
              [
                QrCode,
                t("Ou scannez", "Or scan"),
                t(
                  "Le QR code reste disponible en alternative.",
                  "The QR code is there as an alternative.",
                ),
              ],
              [
                Star,
                t("Laissez l’avis", "Leave the review"),
                t("La page Google s’ouvre directement.", "The Google page opens directly."),
              ],
            ].map(([Icon, title, text], index) => {
              const StepIcon = Icon as typeof Smartphone;
              return (
                <article
                  key={title as string}
                  {...reveal(index)}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5"
                >
                  <StepIcon className="h-5 w-5 text-[#54d7c8]" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-black">{title as string}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{text as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection
        items={t(questions, questionsEn)}
        title={t("Vos questions sur les cartes", "Your questions about the cards")}
      />

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div
          {...reveal("zoom")}
          className="mx-auto grid max-w-[1280px] gap-8 rounded-[2rem] bg-[#54d7c8] p-7 text-[#101a18] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
        >
          <div>
            <h2 className="max-w-3xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t(
                "Vérifions ensemble votre fiche Google et la version qui vous convient.",
                "Let’s check your Google Business Profile together and pick the version that suits you.",
              )}
            </h2>

            <div className="mt-5 flex flex-col gap-3 text-sm font-bold sm:flex-row sm:gap-5">
              <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {contactInfo.email}
              </a>
              <a href={`tel:${contactInfo.phoneHref}`} className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {contactInfo.phone}
              </a>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#101a18] px-7 text-sm font-black text-white"
          >
            {t("Me contacter", "Contact me")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function ProductShowcase() {
  const t = useT();
  return (
    <figure className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
      <div className="absolute -left-4 top-12 h-32 w-32 rounded-full bg-[#54d7c8]/15 blur-3xl" />
      <div className="absolute -right-4 bottom-8 h-36 w-36 rounded-full bg-[#ff7c6c]/15 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-white p-2 shadow-[0_30px_80px_rgba(0,0,0,.28)] sm:p-3">
        <img
          src="/carte-nfc-google-avis.webp"
          alt={t(
            "Véritable visuel de la carte NFC Gwada Web Studio pour avis Google, avec zone réservée au QR code personnalisé",
            "Actual design of the Gwada Web Studio NFC card for Google reviews, with an area reserved for the personalised QR code",
          )}
          width={1582}
          height={994}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="block h-auto w-full rounded-[1.55rem]"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["01", t("Approchez", "Tap")],
          ["02", t("Google s’ouvre", "Google opens")],
          ["03", t("Laissez l’avis", "Leave the review")],
        ].map(([number, label]) => (
          <div
            key={number}
            className="rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3 text-center"
          >
            <div className="text-[9px] font-black uppercase tracking-wider text-[#54d7c8]">
              {number}
            </div>
            <div className="mt-1 text-[11px] font-black text-white/65 sm:text-xs">{label}</div>
          </div>
        ))}
      </div>

      <figcaption className="mt-3 text-center text-xs font-semibold text-white/60">
        {t(
          "Visuel de la carte standard · QR code personnalisé pour votre établissement",
          "Standard card design · QR code personalised for your business",
        )}
      </figcaption>
    </figure>
  );
}
