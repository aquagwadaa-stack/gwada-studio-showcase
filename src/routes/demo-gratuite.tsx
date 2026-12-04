import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, CircleCheck, X } from "lucide-react";
import { DemoRequestForm } from "@/components/site/DemoRequestForm";
import { FaqSection } from "@/components/site/FaqSection";
import { reveal, rise } from "@/components/site/Motion";
import { RealisationCard } from "@/components/site/SitePreview";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { realisationsClientsPour } from "@/lib/realisations";
import { pageHead } from "@/lib/seo";

const title = "Démo gratuite de votre site internet — Gwada Web Studio";
const description =
  "Voyez votre site avant de payer. Je prépare gratuitement une démonstration à vos couleurs, sans engagement, en Guadeloupe, en Martinique et partout en France.";

export const Route = createFileRoute("/demo-gratuite")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/demo-gratuite",
        title,
        description,
        nom: "Démo gratuite",
        en: {
          title: "Free demo of your website — Gwada Web Studio",
          description:
            "See your website before you pay. I prepare a free demo in your colours, with no commitment, in Guadeloupe, Martinique and across France.",
          nom: "Free demo",
        },
      },
      langueDe(match.search),
    ),
  component: DemoPage,
});

const steps = {
  fr: [
    {
      title: "Vous me présentez votre commerce",
      text: "Le nom, votre activité, un lien si vous en avez un. Deux minutes suffisent.",
    },
    {
      title: "Je prépare votre démonstration",
      text: "Une première version à vos couleurs, avec votre activité, à ouvrir sur votre téléphone.",
    },
    {
      title: "Vous décidez",
      text: "Elle vous plaît : je vous envoie un devis clair. Elle ne vous plaît pas : on en reste là.",
    },
  ],
  en: [
    {
      title: "You tell me about your business",
      text: "The name, what you do, and a link if you have one. Two minutes is enough.",
    },
    {
      title: "I prepare your demo",
      text: "A first version in your colours, featuring your business, ready to open on your phone.",
    },
    {
      title: "You decide",
      text: "You like it: I send you a clear quote. You don’t: we leave it there.",
    },
  ],
};

const included = {
  fr: [
    "Une première version à vos couleurs",
    "Votre activité et vos services mis en avant",
    "Un lien à ouvrir sur votre téléphone",
    "Un échange direct avec moi",
  ],
  en: [
    "A first version in your colours",
    "Your business and services front and centre",
    "A link to open on your phone",
    "A direct conversation with me",
  ],
};

const excluded = {
  fr: [
    "Aucun paiement demandé",
    "Aucun engagement de votre part",
    "Pas le site final : tout peut encore être modifié",
  ],
  en: [
    "No payment asked",
    "No commitment on your side",
    "Not the final website: everything can still change",
  ],
};

const faq = {
  fr: [
    {
      question: "La démonstration est-elle vraiment gratuite ?",
      answer:
        "Oui. Elle ne vous engage à rien. Si vous ne souhaitez pas continuer, vous ne me devez rien.",
    },
    {
      question: "Que se passe-t-il si elle me plaît ?",
      answer:
        "Je vous envoie un devis clair, avec ce qui est inclus et ce qui ne l’est pas. Les sites commencent à 550 €, et on ne démarre qu’une fois le devis signé.",
    },
    {
      question: "Je n’ai que Facebook ou Instagram, est-ce que ça marche ?",
      answer:
        "Oui, c’est même un très bon point de départ. Je m’appuie sur ce que vous publiez déjà, et votre page continue d’exister à côté du site.",
    },
    {
      question: "Vous travaillez aussi en dehors de la Guadeloupe ?",
      answer:
        "Oui. Je suis basé aux Abymes et je travaille à distance avec la Martinique et toute la France, par WhatsApp, téléphone ou visio.",
    },
    {
      question: "Et si j’ai déjà un site ?",
      answer:
        "Je peux préparer une démonstration d’une version plus moderne, pour que vous puissiez comparer avant de décider.",
    },
  ],
  en: [
    {
      question: "Is the demo really free?",
      answer:
        "Yes. It doesn’t commit you to anything. If you don’t want to go further, you owe me nothing.",
    },
    {
      question: "What happens if I like it?",
      answer:
        "I send you a clear quote, with what is included and what is not. Websites start at €550, and we only start once the quote is signed.",
    },
    {
      question: "I only have Facebook or Instagram, does that work?",
      answer:
        "Yes, it’s actually a great starting point. I build on what you already post, and your page keeps existing alongside the website.",
    },
    {
      question: "Do you also work outside Guadeloupe?",
      answer:
        "Yes. I’m based in Les Abymes and I work remotely with Martinique and all of France, on WhatsApp, by phone or by video call.",
    },
    {
      question: "What if I already have a website?",
      answer: "I can prepare a demo of a more modern version, so you can compare before deciding.",
    },
  ],
};

function DemoPage() {
  const langue = useLangue();
  const t = useT();
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-[32rem] bg-[radial-gradient(circle_at_25%_100%,rgba(84,215,200,.13),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-start lg:gap-14">
          <div className="lg:pt-8">
            <p className="gws-rise text-sm font-bold text-[#54d7c8]">
              {t("Démonstration gratuite, sans engagement", "Free demo, no commitment")}
            </p>
            <h1
              {...rise(1)}
              className="gws-rise mt-3 font-display text-[clamp(2.4rem,4.8vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.045em]"
            >
              {t("Voyez votre site", "See your website")}{" "}
              <span className="block">{t("avant de payer.", "before you pay.")}</span>
            </h1>
            <p
              {...rise(2)}
              className="gws-rise mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
            >
              {t(
                "Je prépare gratuitement une démonstration à vos couleurs. Vous la regardez sur votre téléphone, et vous décidez ensuite. Si elle ne vous plaît pas, on en reste là.",
                "I prepare a free demo in your colours. You look at it on your phone, then you decide. If you don’t like it, we leave it there.",
              )}
            </p>
            <a
              href="#demande"
              className="gws-button-primary mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-black lg:hidden"
              data-cta="demo-aller-formulaire"
            >
              {t("Remplir ma demande en 30 secondes", "Fill in my request in 30 seconds")}{" "}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <ul
              {...rise(3)}
              className="gws-rise mt-7 grid gap-2.5 text-sm font-semibold text-white/72"
            >
              {[
                t("Aucun paiement demandé", "No payment asked"),
                t(
                  "Un seul interlocuteur, du début à la fin",
                  "One person to talk to, from start to finish",
                ),
                t(
                  "Sites à partir de 550 € si vous décidez de continuer",
                  "Websites from €550 if you decide to go ahead",
                ),
                t(
                  "Chaque site comprend un espace pour le gérer vous-même",
                  "Every website comes with an area to manage it yourself",
                ),
                t(
                  "Guadeloupe, Martinique et toute la France",
                  "Guadeloupe, Martinique and all of France",
                ),
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CircleCheck className="h-4 w-4 shrink-0 text-[#54d7c8]" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <DemoRequestForm />
        </div>
      </section>

      <section className="bg-[#f5f3eb] px-5 py-16 text-[#152820] sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            {...reveal()}
            className="max-w-3xl font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
          >
            {t(
              "Trois étapes, et c’est vous qui décidez.",
              "Three steps, and you’re the one who decides.",
            )}
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps[langue].map((step, index) => (
              <li key={step.title} {...reveal(index)} className="rounded-3xl bg-white p-6 sm:p-7">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#102b23] text-sm font-black text-white">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-lg font-black tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a5d56]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-4 md:grid-cols-2">
          <div
            {...reveal()}
            className="rounded-3xl border border-[#54d7c8]/25 bg-[#54d7c8]/[0.06] p-6 sm:p-8"
          >
            <h2 className="text-xl font-black tracking-[-0.02em]">
              {t("Ce que vous recevez", "What you get")}
            </h2>
            <ul className="mt-5 grid gap-3 text-sm text-white/72">
              {included[langue].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#54d7c8]" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            {...reveal(1)}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          >
            <h2 className="text-xl font-black tracking-[-0.02em]">
              {t("Ce que ce n’est pas", "What it is not")}
            </h2>
            <ul className="mt-5 grid gap-3 text-sm text-white/72">
              {excluded[langue].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-white/40" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#102019] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            {...reveal()}
            className="max-w-3xl font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
          >
            {t("Des sites déjà en ligne.", "Websites already live.")}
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
          <Link
            to="/realisations"
            className="mt-9 inline-flex items-center gap-2 text-sm font-extrabold text-[#54d7c8] transition hover:gap-3"
            data-cta="demo-realisations"
          >
            {t("Voir toutes mes réalisations", "See all my work")}{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FaqSection items={faq[langue]} />

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div
          {...reveal("zoom")}
          className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-[2rem] bg-[#54d7c8] p-7 text-[#0d271f] sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t(
              "Le plus simple, c’est de voir le résultat.",
              "The simplest thing is to see the result.",
            )}
          </h2>
          <a
            href="#demande"
            className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#102b23] px-7 text-sm font-extrabold text-white transition hover:bg-[#18483a]"
            data-cta="demo-final"
          >
            {t("Recevoir ma démo gratuite", "Get my free demo")} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
