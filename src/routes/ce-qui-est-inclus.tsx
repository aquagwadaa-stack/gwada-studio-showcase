import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Minus } from "lucide-react";
import { FaqSection } from "@/components/site/FaqSection";
import { reveal, rise } from "@/components/site/Motion";
import { langueDe, useLangue, useT, type Langue } from "@/lib/langue";
import { prestationPour } from "@/lib/prestation";
import { offreLocation } from "@/lib/location";
import { pageHead } from "@/lib/seo";

const title = "Ce qui est inclus dans une prestation — Gwada Web Studio";
const description =
  "Démonstration, devis clair, espace de gestion, mise en ligne, prise en main, suivi : tout ce que comprend une prestation, et ce qui se paie à part.";

export const Route = createFileRoute("/ce-qui-est-inclus")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/ce-qui-est-inclus",
        title,
        description,
        nom: "Ce qui est inclus",
        en: {
          title: "What a project includes — Gwada Web Studio",
          description:
            "Demo, clear quote, management area, launch, walkthrough, follow-up: everything a project includes, and what is paid separately.",
          nom: "What’s included",
        },
      },
      langueDe(match.search),
    ),
  component: InclusPage,
});

const tarifs = {
  fr: [
    { label: "Sites internet", value: "à partir de 550 €" },
    { label: "Applications et outils", value: "sur devis" },
    {
      label: "Location d’un site",
      value: `${offreLocation.signature} € puis ${offreLocation.parMois} €/mois`,
    },
    { label: "Cartes d’avis Google", value: "à partir de 29,90 €" },
  ],
  en: [
    { label: "Websites", value: "from €550" },
    { label: "Apps and tools", value: "on quote" },
    {
      label: "Website rental",
      value: `€${offreLocation.signature} then €${offreLocation.parMois}/month`,
    },
    { label: "Google review cards", value: "from €29.90" },
  ],
};

function questionsPour(langue: Langue) {
  const { questionPaiement, questionDomaine } = prestationPour(langue);
  if (langue === "en") {
    return [
      {
        question: "What does a €550 website include?",
        answer:
          "It’s the simplest website: it presents your business and already comes with its management area. The quote states exactly what is planned for you.",
      },
      questionPaiement,
      questionDomaine,
      {
        question: "What if I want to add something after launch?",
        answer:
          "That’s possible. A new feature has its own price, which I tell you before starting.",
      },
      {
        question: "How long does it take?",
        answer:
          "It depends on the project and on when you send me your texts and photos. The timeline is written in the quote.",
      },
    ];
  }
  return [
    {
      question: "Que comprend un site à 550 € ?",
      answer:
        "C’est le site le plus simple : il présente votre activité et comprend déjà son espace de gestion. Le devis précise exactement ce qui est prévu pour vous.",
    },
    questionPaiement,
    questionDomaine,
    {
      question: "Et si je veux ajouter quelque chose après la mise en ligne ?",
      answer:
        "C’est possible. Une nouvelle fonction a son propre prix, que je vous annonce avant de commencer.",
    },
    {
      question: "Combien de temps faut-il ?",
      answer:
        "Cela dépend du projet et du moment où vous me confiez vos textes et vos photos. Le délai est écrit dans le devis.",
    },
  ];
}

function InclusPage() {
  const langue = useLangue();
  const t = useT();
  const { etapesInclus, horsInclus, echeances } = prestationPour(langue);
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-[1280px]">
          <h1 className="gws-rise max-w-3xl font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.05em]">
            {t("Ce qui est inclus dans chaque prestation", "What every project includes")}
          </h1>
          <p
            {...rise(1)}
            className="gws-rise mt-4 max-w-2xl text-base leading-relaxed text-white/68 sm:text-[17px]"
          >
            {t(
              "Vous savez ce que vous avez pour votre argent avant de signer, de la démonstration jusqu’au suivi après la mise en ligne.",
              "You know what you get for your money before you sign, from the demo to the follow-up after launch.",
            )}
          </p>
          <dl
            {...rise(2)}
            className="gws-rise mt-8 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {tarifs[langue].map((tarif) => (
              <div
                key={tarif.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <dt className="text-[13px] font-semibold text-white/60">{tarif.label}</dt>
                <dd className="mt-0.5 text-base font-extrabold text-[#54d7c8]">{tarif.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#f5f3eb] px-5 py-14 text-[#152820] sm:px-8 sm:py-20 lg:px-12">
        <ol className="mx-auto grid max-w-[1280px] gap-10 lg:gap-12">
          {etapesInclus.map((etape, index) => (
            <li
              key={etape.title}
              {...reveal()}
              className="grid gap-5 border-t border-[#152820]/15 pt-6 lg:grid-cols-[280px_1fr] lg:gap-10"
            >
              <div className="flex items-center gap-3 lg:items-start">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1c6358] text-sm font-black text-white">
                  {index + 1}
                </span>
                <h2 className="font-display text-xl font-extrabold leading-snug tracking-[-0.03em] sm:text-2xl lg:pt-0.5">
                  {etape.title}
                </h2>
              </div>
              <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {etape.items.map((item, position) => (
                  <li key={item.title} {...reveal(position % 2)} className="flex gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#1c6358]"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-extrabold tracking-[-0.01em]">{item.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#4a5d56]">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div {...reveal()}>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t("Ce qui n’est pas inclus", "What is not included")}
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/62 sm:text-base">
              {t(
                "C’est dit clairement dans le devis, avant que vous décidiez.",
                "It’s stated clearly in the quote, before you decide.",
              )}
            </p>
          </div>
          <ul className="grid gap-5">
            {horsInclus.map((item, index) => (
              <li key={item.title} {...reveal(index)} className="flex gap-3">
                <Minus
                  className="mt-1 h-4 w-4 shrink-0 text-[#ffae96]"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-extrabold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-white/62">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#102019] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div {...reveal()}>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t("Comment se passe le paiement", "How payment works")}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/62 sm:text-base">
              {t(
                "Rien à payer pour la démonstration. On démarre une fois le devis signé, et le paiement se fait habituellement en trois fois.",
                "Nothing to pay for the demo. We start once the quote is signed, and payment is usually made in three instalments.",
              )}
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-[2fr_2fr_1fr] md:gap-1.5">
            {echeances.map((echeance, index) => (
              <div key={echeance.title} {...reveal(index)}>
                <div
                  className={`flex h-12 items-center rounded-lg px-4 font-display text-lg font-extrabold text-[#0d1715] ${index === 2 ? "bg-[#ffae96]" : index === 1 ? "bg-[#f2cb5d]" : "bg-[#54d7c8]"}`}
                >
                  {t(`${echeance.part} %`, `${echeance.part}%`)}
                </div>
                <h3 className="mt-3 text-base font-extrabold">{echeance.title}</h3>
                <p className="mt-0.5 pr-3 text-sm leading-relaxed text-white/60">{echeance.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={questionsPour(langue)} />

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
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
          <Link
            to="/demo-gratuite"
            className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#102b23] px-7 text-sm font-extrabold text-white transition hover:bg-[#18483a]"
            data-cta="inclus-demo"
          >
            {t("Recevoir ma démo gratuite", "Get my free demo")}{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
