import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CircleCheck,
  CreditCard,
  Globe2,
  Search,
  ShoppingBag,
} from "lucide-react";
import { FaqSection } from "@/components/site/FaqSection";
import { InclusApercu } from "@/components/site/Inclus";
import { reveal, rise } from "@/components/site/Motion";
import { RealisationCard } from "@/components/site/SitePreview";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { prestationPour } from "@/lib/prestation";
import { realisationsClientsPour } from "@/lib/realisations";
import { offreLocation } from "@/lib/location";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/sites-web")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/sites-web",
        title: "Site vitrine et site de réservation sur mesure, dès 550 €",
        description:
          "Site vitrine, réservation, paiement, catalogue : des sites internet conçus autour de votre activité, à partir de 550 €, avec un espace de gestion inclus.",
        nom: "Sites internet",
        service: { name: "Création de site internet", prixDepart: 550 },
        en: {
          title: "Custom showcase and booking websites, from €550",
          description:
            "Showcase, bookings, payments, catalogue: websites designed around your business, from €550, with a management area included.",
          nom: "Websites",
          service: { name: "Website design", prixDepart: 550 },
        },
      },
      langueDe(match.search),
    ),
  component: SitesWebPage,
});

const possibilities = {
  fr: [
    {
      icon: Globe2,
      title: "Site vitrine",
      text: "Présenter clairement votre activité, vos services, vos horaires, vos coordonnées et ce qui vous différencie.",
      accent: "#54d7c8",
    },
    {
      icon: CalendarDays,
      title: "Réservation",
      text: "Permettre à vos clients de choisir un créneau sans passer par une succession de messages.",
      accent: "#5b7cfa",
    },
    {
      icon: CreditCard,
      title: "Paiement & acompte",
      text: "Encaisser au bon moment et rendre le parcours plus simple pour vous comme pour vos clients.",
      accent: "#ff7c6c",
    },
    {
      icon: ShoppingBag,
      title: "Catalogue & commande",
      text: "Présenter vos produits ou prestations de façon structurée et guider rapidement vers la bonne offre.",
      accent: "#f2cb5d",
    },
  ],
  en: [
    {
      icon: Globe2,
      title: "Showcase website",
      text: "Clearly present your business, your services, your opening hours, your contact details and what makes you different.",
      accent: "#54d7c8",
    },
    {
      icon: CalendarDays,
      title: "Bookings",
      text: "Let your customers pick a time slot without a long back-and-forth of messages.",
      accent: "#5b7cfa",
    },
    {
      icon: CreditCard,
      title: "Payments & deposits",
      text: "Get paid at the right moment and make the journey simpler for you and for your customers.",
      accent: "#ff7c6c",
    },
    {
      icon: ShoppingBag,
      title: "Catalogue & orders",
      text: "Present your products or services in a structured way and guide people quickly to the right offer.",
      accent: "#f2cb5d",
    },
  ],
};

const demoModes = [
  {
    id: "vitrine",
    label: "Vitrine",
    title: "Présenter votre activité clairement",
    text: "Une première page qui explique en quelques secondes ce que vous faites, pour qui et comment vous contacter.",
    labelEn: "Showcase",
    titleEn: "Present your business clearly",
    textEn:
      "A first page that explains in a few seconds what you do, who for, and how to contact you.",
    icon: Globe2,
    accent: "#54d7c8",
  },
  {
    id: "reservation",
    label: "Réservation",
    title: "Laisser le client choisir son créneau",
    text: "Le visiteur consulte les disponibilités et avance sans attendre une réponse par message.",
    labelEn: "Bookings",
    titleEn: "Let customers pick their time slot",
    textEn:
      "Visitors check availability and move forward without waiting for a reply to a message.",
    icon: CalendarDays,
    accent: "#5b7cfa",
  },
  {
    id: "paiement",
    label: "Paiement",
    title: "Encaisser directement au bon moment",
    text: "Acompte, paiement complet ou validation : le parcours reste clair jusqu’à la confirmation.",
    labelEn: "Payment",
    titleEn: "Get paid directly at the right moment",
    textEn:
      "Deposit, full payment or approval: the journey stays clear all the way to confirmation.",
    icon: CreditCard,
    accent: "#ff7c6c",
  },
  {
    id: "catalogue",
    label: "Catalogue",
    title: "Aider le client à trouver la bonne offre",
    text: "Produits ou prestations sont rangés, filtrables et immédiatement compréhensibles.",
    labelEn: "Catalogue",
    titleEn: "Help customers find the right offer",
    textEn: "Products or services are organised, filterable and instantly understandable.",
    icon: ShoppingBag,
    accent: "#f2cb5d",
  },
] as const;

type DemoMode = (typeof demoModes)[number];

function SitesWebPage() {
  const langue = useLangue();
  const t = useT();
  const p = prestationPour(langue);
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="max-w-3xl">
            <h1 className="gws-rise font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.05em]">
              {t(
                "Un site internet à votre image, et qui sert vraiment à quelque chose.",
                "A website that looks like you, and that is actually useful.",
              )}
            </h1>
            <p
              {...rise(1)}
              className="gws-rise mt-5 max-w-2xl text-base leading-relaxed text-white/68 sm:text-[17px]"
            >
              {t(
                "Il peut rester très simple ou faire beaucoup plus. L’objectif reste le même : que vos visiteurs comprennent vite votre offre et passent à l’action.",
                "It can stay very simple or do much more. The goal stays the same: your visitors quickly understand your offer and take action.",
              )}
            </p>
            <p {...rise(2)} className="gws-rise mt-4 text-sm font-bold text-white/85">
              {t(
                "Sites à partir de 550 €, espace de gestion inclus, ou en",
                "Websites from €550, management area included, or",
              )}{" "}
              <Link to="/location-site-internet" className="underline underline-offset-4">
                {t(
                  `location à ${offreLocation.parMois} € par mois`,
                  `rented for €${offreLocation.parMois} a month`,
                )}
              </Link>
              {t(". Démonstration gratuite, sans engagement.", ". Free demo, no commitment.")}
            </p>
            <div {...rise(3)} className="gws-rise mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/demo-gratuite"
                className="gws-button-primary inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-black"
                data-cta="sites-web-demo"
              >
                {t("Recevoir ma démo gratuite", "Get my free demo")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#possibilites"
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/[0.05]"
              >
                {t("Voir les possibilités", "See what’s possible")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="possibilites" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div {...reveal()} className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t(
                "Le bon site n’a pas besoin de toutes les fonctions",
                "The right website doesn’t need every feature",
              )}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/62 sm:text-base">
              {t(
                "On garde ce qui aide vraiment vos clients. Vous pouvez commencer simple, puis ajouter de la réservation, un paiement ou un espace client quand votre activité en a besoin.",
                "We keep what really helps your customers. You can start simple, then add bookings, payments or a client area when your business needs it.",
              )}
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {possibilities[langue].map((item, index) => (
              <article
                key={item.title}
                {...reveal(index)}
                className="rounded-3xl border border-white/10 bg-[#13211e] p-6"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl text-[#0d1715]"
                  style={{ backgroundColor: item.accent }}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InteractiveWebsiteDemo />

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            {...reveal()}
            className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
          >
            {t("Des sites déjà en ligne", "Websites already live")}
          </h2>
          <div className="mt-9 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {realisationsClientsPour(langue).map((item, index) => (
              <RealisationCard
                key={item.slug}
                item={item}
                index={index}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            ))}
          </div>
        </div>
      </section>

      <InclusApercu />

      <FaqSection
        items={[
          p.questionPrix,
          p.questionModifier,
          p.questionPaiement,
          p.questionDomaine,
          p.questionDelai,
          p.questionVisibilite,
        ]}
        title={t("Vos questions sur votre site", "Your questions about your website")}
      />

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div
          {...reveal("zoom")}
          className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-[2rem] bg-[#54d7c8] p-7 text-[#101a18] sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t(
              "Vous avez déjà un site, ou vous partez de zéro ?",
              "Do you already have a website, or are you starting from scratch?",
            )}
          </h2>
          <Link
            to="/demo-gratuite"
            className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0d1715] px-7 text-sm font-extrabold text-white"
            data-cta="sites-web-final"
          >
            {t("Recevoir ma démo gratuite", "Get my free demo")}{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function InteractiveWebsiteDemo() {
  const t = useT();
  const [activeId, setActiveId] = useState<DemoMode["id"]>("vitrine");
  const active = demoModes.find((mode) => mode.id === activeId) ?? demoModes[0];

  return (
    <section className="border-y border-white/10 bg-[#101d1a] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-start">
          <div {...reveal()} className="lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t(
                "Le site change selon ce que vous voulez lui faire faire",
                "The website changes depending on what you want it to do",
              )}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/62 sm:text-base">
              {t(
                "Cliquez sur un besoin pour voir un exemple simplifié.",
                "Click on a need to see a simplified example.",
              )}
            </p>

            <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {demoModes.map((mode) => {
                const selected = active.id === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveId(mode.id)}
                    aria-pressed={selected}
                    className={`grid grid-cols-[42px_1fr_auto] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${selected ? "border-white/25 bg-white/[0.08]" : "border-white/8 bg-white/[0.025] hover:border-white/18"}`}
                  >
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl text-[#101a18]"
                      style={{ backgroundColor: mode.accent }}
                    >
                      <mode.icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-black">
                        {t(mode.label, mode.labelEn)}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-white/60">
                        {t(mode.title, mode.titleEn)}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition ${selected ? "translate-x-0 text-white" : "-translate-x-1 text-white/20"}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-[2rem] border border-white/12 bg-[#0d1715] shadow-[0_28px_80px_rgba(0,0,0,.28)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff7c6c]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f2cb5d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#54d7c8]" />
                </div>
                <div className="rounded-full bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold text-white/60">
                  {t("votreentreprise.fr", "yourbusiness.com")}
                </div>
                <span className="w-12" />
              </div>

              <div className="bg-[#edf1eb] p-4 text-[#101a18] sm:p-7">
                <div className="mb-5 flex flex-col gap-3 border-b border-[#d4ddd8] pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#697671]">
                      {t("Exemple · ", "Example · ")}
                      {t(active.label, active.labelEn)}
                    </div>
                    <h3 className="mt-2 text-2xl font-black tracking-[-0.035em] sm:text-3xl">
                      {t(active.title, active.titleEn)}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#61706b]">
                      {t(active.text, active.textEn)}
                    </p>
                  </div>
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: active.accent }}
                  />
                </div>

                <DemoScreen mode={active} />
              </div>
            </div>

            <p className="mt-4 text-center text-xs font-semibold text-white/50">
              {t(
                "Exemple illustratif : le résultat final est adapté à votre activité et à votre image.",
                "Illustrative example: the final result is adapted to your business and your image.",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoScreen({ mode }: { mode: DemoMode }) {
  const t = useT();
  if (mode.id === "reservation") {
    return (
      <div className="grid gap-4 md:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-black">{t("Choisissez une date", "Choose a date")}</div>
            <CalendarDays className="h-5 w-5 text-[#5b7cfa]" />
          </div>
          <div className="mt-5 grid grid-cols-7 gap-2 text-center text-[10px] font-bold">
            {Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                className={`grid aspect-square place-items-center rounded-lg ${i === 16 ? "bg-[#5b7cfa] text-white" : "bg-[#eef1ef] text-[#6c7773]"}`}
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-[#101a18] p-5 text-white">
          <div className="text-xs font-black uppercase tracking-wider text-white/60">
            {t("Créneaux disponibles", "Available slots")}
          </div>
          <div className="mt-4 space-y-2">
            {["09:30", "11:00", "14:30", "16:00"].map((time, index) => (
              <div
                key={time}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold ${index === 2 ? "bg-[#5b7cfa]" : "bg-white/[0.06] text-white/65"}`}
              >
                {time}
                {index === 2 && <Check className="h-4 w-4" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (mode.id === "paiement") {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center justify-between border-b border-[#e0e6e2] pb-5">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-[#74817c]">
              {t("Votre réservation", "Your booking")}
            </div>
            <div className="mt-1 text-xl font-black">
              {t("Atelier découverte", "Discovery workshop")}
            </div>
          </div>
          <CircleCheck className="h-6 w-6 text-[#54a998]" />
        </div>
        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between text-[#697671]">
            <span>{t("2 personnes", "2 people")}</span>
            <span>{t("60,00 €", "€60.00")}</span>
          </div>
          <div className="flex justify-between text-[#697671]">
            <span>{t("Acompte demandé", "Deposit required")}</span>
            <span>{t("20,00 €", "€20.00")}</span>
          </div>
          <div className="flex justify-between border-t border-[#e0e6e2] pt-4 text-lg font-black">
            <span>{t("À régler maintenant", "To pay now")}</span>
            <span className="text-[#ef6f61]">{t("20,00 €", "€20.00")}</span>
          </div>
        </div>
        <div className="mt-6 flex min-h-12 items-center justify-center rounded-xl bg-[#ff7c6c] text-sm font-black">
          {t("Payer l’acompte", "Pay the deposit")}
        </div>
      </div>
    );
  }

  if (mode.id === "catalogue") {
    return (
      <div>
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm text-[#77817d] shadow-sm">
          <Search className="h-4 w-4" />
          {t("Rechercher un produit ou une prestation", "Search for a product or a service")}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            ["Option 01", "#54d7c8"],
            ["Option 02", "#ff7c6c"],
            ["Option 03", "#5b7cfa"],
            ["Option 04", "#f2cb5d"],
            ["Option 05", "#54d7c8"],
            ["Option 06", "#ff7c6c"],
          ].map(([label, color]) => (
            <div key={label} className="rounded-2xl bg-white p-3 shadow-sm">
              <div
                className="aspect-[4/3] rounded-xl"
                style={{ background: `linear-gradient(145deg, ${color}55, ${color})` }}
              />
              <div className="mt-3 text-sm font-black">{label}</div>
              <div className="mt-1 h-1.5 w-2/3 rounded-full bg-[#101a18]/10" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#e2e7e4] px-5 py-4">
        <div className="text-sm font-black">{t("Votre entreprise", "Your business")}</div>
        <div className="hidden gap-4 text-[11px] font-bold text-[#71807b] sm:flex">
          <span>{t("Services", "Services")}</span>
          <span>{t("À propos", "About")}</span>
          <span>{t("Contact", "Contact")}</span>
        </div>
      </div>
      <div className="grid gap-6 p-5 sm:grid-cols-[1.1fr_.9fr] sm:p-7">
        <div>
          <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#238e82]">
            {t("Votre promesse principale", "Your main promise")}
          </div>
          <div className="mt-3 max-w-md text-3xl font-black leading-[0.98] tracking-[-0.04em]">
            {t(
              "Expliquez immédiatement pourquoi vos clients doivent vous choisir.",
              "Explain right away why customers should choose you.",
            )}
          </div>
          <div className="mt-4 max-w-sm text-sm leading-relaxed text-[#65716d]">
            {t(
              "Une phrase claire, quelques preuves utiles et une action évidente.",
              "One clear sentence, a few useful proofs and an obvious next step.",
            )}
          </div>
          <div className="mt-5 inline-flex rounded-full bg-[#101a18] px-5 py-3 text-xs font-black text-white">
            {t("Nous contacter", "Contact us")}
          </div>
        </div>
        <div className="min-h-48 rounded-2xl bg-[linear-gradient(145deg,#d9f4ef,#54d7c8)] p-5">
          <div className="ml-auto h-10 w-24 rounded-full bg-white/55" />
          <div className="mt-14 h-3 w-4/5 rounded-full bg-white/70" />
          <div className="mt-3 h-3 w-2/3 rounded-full bg-white/55" />
          <div className="mt-8 h-12 rounded-xl bg-[#101a18]/90" />
        </div>
      </div>
    </div>
  );
}
