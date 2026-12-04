import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { PriseDeRendezVous } from "@/components/site/PriseDeRendezVous";
import { WhatsAppIcon } from "@/components/site/WhatsApp";
import { rise } from "@/components/site/Motion";
import { contactInfo, whatsappLink } from "@/lib/contact-info";
import type { Langue } from "@/lib/rendez-vous";
import { pageHead } from "@/lib/seo";

type Recherche = { lang?: "en"; src?: string };

export const Route = createFileRoute("/rendez-vous")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): Recherche => ({
    ...(search.lang === "en" ? { lang: "en" as const } : {}),
    ...(typeof search.src === "string" && search.src ? { src: search.src.slice(0, 40) } : {}),
  }),
  head: ({ match }) => {
    const enAnglais = match.search.lang === "en";
    const tete = pageHead({
      path: "/rendez-vous",
      title: enAnglais
        ? "Book a call — Gwada Web Studio"
        : "Prendre rendez-vous — Gwada Web Studio",
      description: enAnglais
        ? "Book a free call with Gwada Web Studio, on Zoom or by phone. Times shown in your own time zone."
        : "Réservez un appel ou une visio Zoom gratuite avec Gwada Web Studio pour parler de votre site, de votre application ou d’un devis. Créneaux libres en direct.",
      nom: enAnglais ? undefined : "Rendez-vous",
    });
    // La version anglaise reste hors de Google : la page de référence est la version française.
    return enAnglais
      ? { ...tete, meta: [...tete.meta, { name: "robots", content: "noindex, follow" }] }
      : tete;
  },
  component: RendezVousPage,
});

const textes = {
  fr: {
    surtitre: "Rendez-vous",
    titre: "Parlons de votre projet.",
    intro:
      "Un échange gratuit et sans engagement pour parler de votre site, de votre démo ou d’un devis. En visio Zoom ou par téléphone, au moment qui vous arrange.",
    questionTitre: "Juste une question ?",
    questionTexte: "Pas besoin de rendez-vous : écrivez-moi, je vous réponds rapidement.",
    whatsapp: "Bonjour, j’ai une question : ",
    email: "E-mail",
    autreLangue: "English",
  },
  en: {
    surtitre: "Book a call",
    titre: "Let’s talk about your project.",
    intro:
      "A free call, no strings attached, about your website, your demo or a quote. On Zoom or by phone, whenever suits you. Times are shown in your own time zone.",
    questionTitre: "Just a quick question?",
    questionTexte: "No need to book: message me and I’ll get back to you quickly.",
    whatsapp: "Hello, I have a question: ",
    email: "Email",
    autreLangue: "Français",
  },
} as const;

function RendezVousPage() {
  const { lang, src } = Route.useSearch();
  const langue: Langue = lang === "en" ? "en" : "fr";
  const t = textes[langue];

  return (
    <div lang={langue} className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden px-5 pb-16 pt-9 sm:px-8 sm:pb-20 sm:pt-14 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-[30rem] bg-[radial-gradient(circle_at_25%_100%,rgba(84,215,200,.12),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-8 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-12">
          <div className="min-w-0 lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-3">
              <p className="gws-rise text-sm font-bold text-[#54d7c8]">{t.surtitre}</p>
              <Link
                to="/rendez-vous"
                search={
                  langue === "en" ? (src ? { src } : {}) : { lang: "en", ...(src ? { src } : {}) }
                }
                hrefLang={langue === "en" ? "fr" : "en"}
                className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold text-white/65 transition hover:border-white/35 hover:text-white"
                data-testid="rdv-langue"
              >
                {t.autreLangue}
              </Link>
            </div>
            <h1
              {...rise(1)}
              className="gws-rise mt-3 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.045em]"
            >
              {t.titre}
            </h1>
            <p
              {...rise(2)}
              className="gws-rise mt-4 max-w-xl text-[15px] leading-relaxed text-white/65"
            >
              {t.intro}
            </p>

            <div
              {...rise(3)}
              className="gws-rise mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className="text-sm font-extrabold">{t.questionTitre}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-white/60">{t.questionTexte}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={whatsappLink(t.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#54d7c8] px-4 text-xs font-black text-[#0d1715] transition hover:bg-[#f7f7ef]"
                  data-cta="rdv-question-whatsapp"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-white/80 transition hover:border-white/35 hover:text-white"
                  data-cta="rdv-question-email"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" /> {t.email}
                </a>
              </div>
            </div>
          </div>

          <PriseDeRendezVous langue={langue} />
        </div>
      </section>
    </div>
  );
}
