import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  Bot,
  FileCheck,
  FolderSearch,
  ListChecks,
  MailCheck,
} from "lucide-react";
import { ApercuParcours } from "@/components/site/ApercuService";
import { FaqSection } from "@/components/site/FaqSection";
import { reveal, rise } from "@/components/site/Motion";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { pageHead } from "@/lib/seo";

const title = "Automatisation et IA pour les entreprises en Guadeloupe";
const description =
  "Réponses automatiques, relances, tri des demandes, documents, assistant IA sur votre site : je mets en place ce qui vous fait gagner du temps, sur devis.";

export const Route = createFileRoute("/automatisation-ia")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/automatisation-ia",
        title,
        description,
        nom: "Automatisation et IA",
        service: { name: "Automatisation et IA pour les entreprises" },
        en: {
          title: "Automation and AI for businesses in Guadeloupe",
          description:
            "Automatic replies, follow-ups, request sorting, documents, an AI assistant on your website: I set up what saves you time, on quote.",
          nom: "Automation and AI",
          service: { name: "Automation and AI for businesses" },
        },
      },
      langueDe(match.search),
    ),
  component: AutomatisationPage,
});

const exemplesEn = [
  {
    title: "Automatic replies",
    text: "A request comes in, and your customer immediately gets a clear confirmation.",
  },
  {
    title: "Follow-ups and reminders",
    text: "Upcoming appointments, unanswered quotes, deposits due: the reminder goes out at the right time.",
  },
  {
    title: "Request sorting",
    text: "Each request is categorised and reaches the right person, with the right information.",
  },
  {
    title: "Documents prepared for you",
    text: "Quotes, information sheets or reports fill themselves in from your data.",
  },
  {
    title: "AI assistant on your website",
    text: "It answers frequent questions from your information, and hands over to you when needed.",
  },
  {
    title: "Search across your documents",
    text: "An AI finds a piece of information in your files, without you having to reopen everything.",
  },
];

const exemples = [
  {
    icon: MailCheck,
    title: "Réponses automatiques",
    text: "Une demande arrive, et votre client reçoit tout de suite une confirmation claire.",
    accent: "#54d7c8",
  },
  {
    icon: BellRing,
    title: "Relances et rappels",
    text: "Rendez-vous à venir, devis sans réponse, acompte à régler : le rappel part au bon moment.",
    accent: "#f2cb5d",
  },
  {
    icon: ListChecks,
    title: "Tri des demandes",
    text: "Chaque demande est classée et arrive à la bonne personne, avec les bonnes informations.",
    accent: "#a3a8ff",
  },
  {
    icon: FileCheck,
    title: "Documents préparés",
    text: "Devis, fiches ou comptes rendus se remplissent à partir de vos données.",
    accent: "#ffae96",
  },
  {
    icon: Bot,
    title: "Assistant IA sur votre site",
    text: "Il répond aux questions fréquentes à partir de vos informations, et vous passe la main quand il le faut.",
    accent: "#54d7c8",
  },
  {
    icon: FolderSearch,
    title: "Recherche dans vos documents",
    text: "Une IA retrouve une information dans vos fichiers, sans que vous ayez à tout rouvrir.",
    accent: "#f2cb5d",
  },
];

const etapes = {
  fr: [
    {
      title: "On repère ce qui vous prend du temps",
      text: "Vous me dites ce que vous refaites chaque jour ou chaque semaine.",
    },
    {
      title: "Je commence par le plus utile",
      text: "Une première automatisation simple, sur la tâche qui vous fera gagner le plus de temps.",
    },
    {
      title: "Vous gardez la main",
      text: "Vous voyez ce qui se passe, vous validez, et on ajuste si besoin.",
    },
  ],
  en: [
    {
      title: "We spot what takes up your time",
      text: "You tell me what you redo every day or every week.",
    },
    {
      title: "I start with the most useful",
      text: "A first simple automation, on the task that will save you the most time.",
    },
    {
      title: "You stay in control",
      text: "You see what’s happening, you approve, and we adjust if needed.",
    },
  ],
};

const garanties = {
  fr: [
    {
      title: "Vos données",
      text: "Je collecte le strict nécessaire, et je vous dis quels services sont utilisés avant de les mettre en place.",
    },
    {
      title: "Une personne garde la main",
      text: "Une IA peut se tromper. Là où c’est important, une personne valide avant l’envoi.",
    },
    {
      title: "Pas de coût caché",
      text: "Les services externes sont facturés à leur prix réel, sans marge, et annoncés dans le devis.",
    },
  ],
  en: [
    {
      title: "Your data",
      text: "I collect only what’s strictly needed, and I tell you which services are used before setting them up.",
    },
    {
      title: "A person stays in control",
      text: "AI can make mistakes. Where it matters, a person approves before anything is sent.",
    },
    {
      title: "No hidden costs",
      text: "External services are billed at their real price, with no markup, and stated in the quote.",
    },
  ],
};

const questions = {
  fr: [
    {
      question: "Est-ce réservé aux grandes entreprises ?",
      answer:
        "Non. Une petite automatisation peut déjà aider : une confirmation, une relance ou un tableau tenu à jour tout seul.",
    },
    {
      question: "Peut-on l’ajouter à mon site actuel ?",
      answer: "Souvent, oui. Je regarde votre site et je vous dis ce qui est possible.",
    },
    {
      question: "L’IA peut-elle se tromper ?",
      answer:
        "Oui. C’est pour cela qu’elle s’appuie sur vos informations, et qu’une personne garde la main sur ce qui est important.",
    },
    {
      question: "Et mes données ?",
      answer:
        "Je collecte le strict nécessaire, et je vous dis quels services sont utilisés avant de les mettre en place.",
    },
    {
      question: "Combien ça coûte ?",
      answer:
        "Cela dépend de ce qu’il faut mettre en place. Vous recevez un devis clair, avec les services externes à leur prix réel.",
    },
  ],
  en: [
    {
      question: "Is it only for large companies?",
      answer:
        "No. A small automation can already help: a confirmation, a follow-up or a spreadsheet that keeps itself up to date.",
    },
    {
      question: "Can it be added to my current website?",
      answer: "Often, yes. I look at your website and tell you what’s possible.",
    },
    {
      question: "Can AI make mistakes?",
      answer:
        "Yes. That’s why it relies on your information, and why a person stays in control of what matters.",
    },
    {
      question: "What about my data?",
      answer:
        "I collect only what’s strictly needed, and I tell you which services are used before setting them up.",
    },
    {
      question: "How much does it cost?",
      answer:
        "It depends on what needs to be set up. You receive a clear quote, with external services at their real price.",
    },
  ],
};

function AutomatisationPage() {
  const langue = useLangue();
  const t = useT();
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <div>
            <h1 className="gws-rise font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.045em]">
              {t(
                "Moins de tâches répétitives, plus de temps pour vos clients.",
                "Fewer repetitive tasks, more time for your customers.",
              )}
            </h1>
            <p
              className="gws-rise mt-5 max-w-2xl text-base leading-relaxed text-white/68 sm:text-[17px]"
              {...rise(1)}
            >
              {t(
                "Confirmations, relances, tri des demandes, documents à préparer : ce qui se répète peut souvent se faire tout seul. Et quand l’IA est vraiment utile, je l’ajoute là où elle vous fait gagner du temps.",
                "Confirmations, follow-ups, request sorting, documents to prepare: what repeats itself can often run on its own. And when AI is genuinely useful, I add it where it saves you time.",
              )}
            </p>
            <p className="gws-rise mt-4 text-sm font-bold text-white/85" {...rise(2)}>
              {t(
                "Sur devis. Démonstration gratuite, sans engagement.",
                "On quote. Free demo, no commitment.",
              )}
            </p>
            <div className="gws-rise mt-7 flex flex-col gap-3 sm:flex-row" {...rise(3)}>
              <Link
                to="/contact"
                className="gws-button-primary inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-black"
                data-cta="automatisation-contact"
              >
                {t("Expliquer mon besoin", "Explain my need")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#exemples"
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/[0.05]"
              >
                {t("Voir des exemples", "See examples")}
              </a>
            </div>
          </div>
          <ApercuParcours />
        </div>
      </section>

      <section id="exemples" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            {...reveal()}
            className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
          >
            {t("Ce qu’on peut mettre en place", "What we can set up")}
          </h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exemples.map((item, index) => (
              <article
                key={item.title}
                {...reveal(index % 3)}
                className="rounded-3xl border border-white/10 bg-[#13211e] p-6"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl text-[#0d1715]"
                  style={{ backgroundColor: item.accent }}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.03em]">
                  {t(item.title, exemplesEn[index].title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {t(item.text, exemplesEn[index].text)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3eb] px-5 py-16 text-[#152820] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            {...reveal()}
            className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
          >
            {t("Comment je m’y prends", "How I go about it")}
          </h2>
          <ol className="mt-9 grid gap-x-8 gap-y-7 md:grid-cols-3">
            {etapes[langue].map((etape, index) => (
              <li key={etape.title} {...reveal(index)} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1c6358] text-sm font-black text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-extrabold leading-snug tracking-[-0.01em]">
                    {etape.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4a5d56]">{etape.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-4 md:grid-cols-3">
          {garanties[langue].map((item, index) => (
            <article
              key={item.title}
              {...reveal(index)}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="text-lg font-black tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/62">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <FaqSection
        items={questions[langue]}
        title={t("Vos questions sur l’automatisation", "Your questions about automation")}
      />

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div
          {...reveal("zoom")}
          className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-[2rem] bg-[#54d7c8] p-7 text-[#0d271f] sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="max-w-3xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t(
              "Dites-moi simplement ce qui vous fait perdre du temps aujourd’hui.",
              "Just tell me what wastes your time today.",
            )}
          </h2>
          <Link
            to="/contact"
            className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#102b23] px-7 text-sm font-extrabold text-white transition hover:bg-[#18483a]"
            data-cta="automatisation-final"
          >
            {t("Me contacter", "Contact me")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
