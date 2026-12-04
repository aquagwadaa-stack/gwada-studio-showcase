import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Quote, Star } from "lucide-react";
import { FaqSection } from "@/components/site/FaqSection";
import { InclusApercu } from "@/components/site/Inclus";
import { reveal, rise } from "@/components/site/Motion";
import { BrowserFrame, RealisationCard } from "@/components/site/SitePreview";
import { langueDe, useLangue, useT, type Langue } from "@/lib/langue";
import { prestationPour } from "@/lib/prestation";
import { locationPour, offreLocation } from "@/lib/location";
import { realisationsPour } from "@/lib/realisations";
import { pageHead } from "@/lib/seo";
import { servicesPour } from "@/lib/services";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/",
        title: "Gwada Web Studio : sites internet et applications en Guadeloupe",
        description:
          "Sites internet, applications et outils sur mesure en Guadeloupe, en Martinique et en France. Voyez le résultat avant de payer : démo gratuite, sans engagement.",
        partage: {
          title: "Gwada Web Studio — Des sites et des applications que vous voyez avant de payer",
          description:
            "Sites internet, applications et outils sur mesure, créés en Guadeloupe. Démonstration gratuite à vos couleurs, sans engagement.",
        },
        en: {
          title: "Gwada Web Studio: websites and apps made in Guadeloupe",
          description:
            "Custom websites, apps and tools in Guadeloupe, Martinique and France. See the result before you pay: free demo, no commitment.",
          partage: {
            title: "Gwada Web Studio — Websites and apps you see before you pay",
            description:
              "Custom websites, apps and tools, made in Guadeloupe. A free demo in your colours, no commitment.",
          },
        },
      },
      langueDe(match.search),
    ),
  component: HomePage,
});

const metiers = [
  {
    to: "/site-internet-restaurant",
    label: "Restaurants et traiteurs",
    en: "Restaurants and caterers",
  },
  { to: "/site-internet-artisan", label: "Artisans", en: "Tradespeople" },
  { to: "/site-internet-location-saisonniere", label: "Gîtes et locations", en: "Holiday rentals" },
  { to: "/site-internet-salon-institut", label: "Salons et instituts", en: "Salons and spas" },
  {
    to: "/site-internet-commerce-antillais",
    label: "Commerces antillais en métropole",
    en: "Caribbean shops in mainland France",
  },
  { to: "/site-commandes-noel", label: "Commandes de Noël", en: "Christmas orders" },
] as const;

const etapes = {
  fr: [
    {
      title: "Vous me présentez votre activité",
      text: "Le nom, un lien si vous en avez un. Deux minutes suffisent.",
    },
    {
      title: "Je prépare votre démonstration",
      text: "Gratuite, à vos couleurs, à ouvrir sur votre téléphone.",
    },
    {
      title: "On cadre, je vous envoie le devis",
      text: "On précise ce qu’il vous faut. Si la démonstration vous plaît, vous recevez un devis clair.",
    },
    {
      title: "Je crée votre projet",
      text: "On démarre une fois le devis signé, et vous donnez votre avis en cours de route.",
    },
    {
      title: "Mise en ligne et prise en main",
      text: "Je teste, je publie, et je vous montre comment tout gérer.",
    },
    {
      title: "Je reste là",
      text: "Vous gardez le même interlocuteur après la mise en ligne.",
    },
  ],
  en: [
    {
      title: "You tell me about your business",
      text: "The name, and a link if you have one. Two minutes is enough.",
    },
    {
      title: "I prepare your demo",
      text: "Free, in your colours, ready to open on your phone.",
    },
    {
      title: "We scope it, I send you the quote",
      text: "We pin down what you need. If you like the demo, you get a clear quote.",
    },
    {
      title: "I build your project",
      text: "We start once the quote is signed, and you give your feedback along the way.",
    },
    {
      title: "Launch and walkthrough",
      text: "I test, I publish, and I show you how to manage everything.",
    },
    {
      title: "I stay with you",
      text: "You keep the same person to talk to after launch.",
    },
  ],
};

function questionsPour(langue: Langue) {
  const p = prestationPour(langue);
  const { questionLocation } = locationPour(langue);
  const t = (fr: string, en: string) => (langue === "en" ? en : fr);
  return [
    p.questionPrix,
    {
      question: t("La démonstration est-elle vraiment gratuite ?", "Is the demo really free?"),
      answer: t(
        "Oui. Elle ne vous engage à rien. Si vous ne souhaitez pas continuer, vous ne me devez rien.",
        "Yes. It doesn’t commit you to anything. If you don’t want to go further, you owe me nothing.",
      ),
    },
    p.questionModifier,
    p.questionPaiement,
    questionLocation,
    p.questionDomaine,
    p.questionDelai,
    p.questionVisibilite,
    {
      question: t(
        "Vous travaillez en dehors de la Guadeloupe ?",
        "Do you work outside Guadeloupe?",
      ),
      answer: t(
        "Oui. Je suis basé aux Abymes et je travaille à distance avec la Martinique et toute la France, par WhatsApp, téléphone ou visio.",
        "Yes. I’m based in Les Abymes and I work remotely with Martinique and all of France, on WhatsApp, by phone or by video call.",
      ),
    },
  ];
}

/** Avis publiés tels quels en français ; la version anglaise est une traduction, signalée. */
const testimonials = [
  {
    name: "Kafe Ceramik",
    role: "Site de réservation · Saint-François",
    roleEn: "Booking website · Saint-François",
    initial: "K",
    text: "[…] Il nous a trouvé des solutions à chaque étape et le résultat est magnifique : le site correspond parfaitement à ce que nous souhaitions.\n\nLe vrai plus, c’est sa disponibilité. Il est sur place en Guadeloupe, peut intervenir rapidement dès qu’il y a un souci et, surtout, son accompagnement ne s’arrête pas une fois le site livré. Même pour le service après-vente, il reste hyper présent, réactif et efficace.\n\nNous sommes vraiment ravis de lui avoir fait confiance et nous recommandons Gwada Web Studio les yeux fermés. […]",
    textEn:
      "[…] He found us solutions at every step and the result is beautiful: the website is exactly what we wanted.\n\nThe real plus is his availability. He’s right here in Guadeloupe, can step in quickly whenever there’s an issue and, above all, his support doesn’t stop once the website is delivered. Even for after-sales service, he stays very present, responsive and efficient.\n\nWe’re really delighted we trusted him and we recommend Gwada Web Studio without hesitation. […]",
  },
  {
    name: "J.-J. A.",
    role: "Site professionnel · Cabinet médical",
    roleEn: "Professional website · Medical practice",
    initial: "J",
    text: "J’ai confié la création de mon site professionnel à Gwada Web Studio et le résultat est tout à fait conforme à ce que j’attendais. Les échanges ont été simples et efficaces, avec une bonne compréhension des besoins liés à mon activité. Je suis très satisfait du travail réalisé et du sérieux dont il a fait preuve.",
    textEn:
      "I entrusted Gwada Web Studio with building my professional website and the result is exactly what I expected. Our exchanges were simple and efficient, with a good understanding of what my practice needs. I’m very satisfied with the work and with how reliable he was.",
  },
  {
    name: "Appart Courbaril",
    role: "Site de location · crystalbeachcourbaril.fr",
    roleEn: "Rental website · crystalbeachcourbaril.fr",
    initial: "A",
    text: "J’ai fait appel à Gwada Web Studio pour la création du site internet de mon appartement, et je suis vraiment très contente du résultat ! Il a été à l’écoute de mes attentes, très professionnel et a su parfaitement s’adapter à mon activité et à ses spécificités. Le site correspond tout à fait à ce que je souhaitais, et je suis ravie du résultat. Un grand merci pour son travail et son sérieux, je recommande sans hésiter !",
    textEn:
      "I hired Gwada Web Studio to build the website for my apartment, and I’m really very happy with the result! He listened to what I wanted, was very professional and adapted perfectly to my business and its specifics. The website is exactly what I wanted, and I’m delighted with the result. Many thanks for his work and his reliability, I recommend him without hesitation!",
  },
] as const;

function HomePage() {
  const langue = useLangue();
  const t = useT();
  return (
    <div className="overflow-hidden bg-[#0d1715] text-[#f7f7ef]">
      <Hero />
      <Portfolio />
      <Reviews />
      <Services />
      <BandeLocation />
      <Process />
      <InclusApercu />
      <FaqSection
        items={questionsPour(langue)}
        title={t("Les questions qu’on me pose", "Questions I often get")}
      />
      <FinalCta />
    </div>
  );
}

function Hero() {
  const langue = useLangue();
  const t = useT();
  const realisations = realisationsPour(langue);
  const titreAccueil = t(
    "Des sites et des applications sur mesure, que vous voyez avant de payer.",
    "Custom websites and apps that you see before you pay.",
  );
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div className="gws-grid pointer-events-none absolute inset-0 -z-20 opacity-45" />
      <div className="gws-aurore pointer-events-none absolute right-[-14rem] top-[-6rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-[#54d7c8]/10 blur-[120px]" />

      <div className="mx-auto grid max-w-[1376px] items-center gap-12 px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1fr_1.02fr] lg:gap-10 lg:px-12 lg:pb-20 lg:pt-16">
        <div>
          <p className="gws-rise text-sm font-bold text-[#54d7c8]">
            {t("Création de sites internet en Guadeloupe", "Website design in Guadeloupe")}
          </p>
          <h1 className="mt-3 max-w-[640px] font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.042em]">
            {titreAccueil.split(" ").map((mot, index) => (
              <Fragment key={index}>
                <span className="gws-mot">
                  <span {...rise(index)}>{mot}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p
            {...rise(6)}
            className="gws-rise mt-5 max-w-[560px] text-base leading-relaxed text-white/68 sm:text-[17px]"
          >
            {t(
              "Je crée votre site internet, votre application ou votre outil de gestion, pour les entreprises de Guadeloupe, de Martinique et de France. Je vous prépare d’abord une démonstration gratuite à vos couleurs, sans engagement.",
              "I build your website, your app or your management tool, for businesses in Guadeloupe, Martinique and France. First, I prepare a free demo in your colours, with no commitment.",
            )}
          </p>
          <div {...rise(7)} className="gws-rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/demo-gratuite"
              className="gws-button-primary group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-black"
              data-cta="home-hero-demo"
            >
              {t("Recevoir ma démo gratuite", "Get my free demo")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#realisations"
              className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 text-sm font-bold text-white transition hover:border-white/45 hover:bg-white/[0.06]"
              data-cta="home-hero-projects"
            >
              {t("Voir mes réalisations", "See my work")}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
          <ul
            {...rise(8)}
            className="gws-rise mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold text-white/60"
          >
            {[
              t("Démo gratuite, sans engagement", "Free demo, no commitment"),
              t("Sites à partir de 550 €", "Websites from €550"),
              t(
                `Ou en location, ${offreLocation.parMois} €/mois`,
                `Or rent one, €${offreLocation.parMois}/month`,
              ),
              t("Basé aux Abymes", "Based in Les Abymes"),
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#54d7c8]" strokeWidth={3} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#realisations"
          data-fan
          className="relative mx-auto block aspect-[10/8] w-full max-w-[640px] lg:max-w-none"
          aria-label={t("Voir mes réalisations", "See my work")}
        >
          <div className="gws-plan gws-plan-gauche left-0 top-[7%] w-[64%]">
            <BrowserFrame
              image={realisations[1].image}
              alt={realisations[1].alt}
              address={realisations[1].address}
              sizes="(min-width: 1024px) 400px, 62vw"
              className="gws-fan-left"
            />
          </div>
          <div className="gws-plan gws-plan-droite right-0 top-0 w-[62%]">
            <BrowserFrame
              image={realisations[2].image}
              alt={realisations[2].alt}
              address={realisations[2].address}
              sizes="(min-width: 1024px) 400px, 62vw"
              className="gws-fan-right"
            />
          </div>
          <div className="gws-plan gws-plan-devant bottom-0 left-[12%] w-[76%]">
            <BrowserFrame
              image={realisations[0].image}
              alt={realisations[0].alt}
              address={realisations[0].address}
              sizes="(min-width: 1024px) 480px, 76vw"
              priority
              className="gws-fan-front"
            />
          </div>
        </a>
      </div>
    </section>
  );
}

function Services() {
  const langue = useLangue();
  const t = useT();
  return (
    <section id="services" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <h2
          {...reveal()}
          className="max-w-2xl font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
        >
          {t("Ce que je peux faire pour vous", "What I can do for you")}
        </h2>

        <div className="mt-9 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-6">
          {servicesPour(langue).map((service, index) => (
            <Link
              key={service.to}
              to={service.to}
              {...reveal(index < 3 ? index : index - 3)}
              data-spot
              className={`gws-spot group flex flex-col bg-[#13211e] p-6 sm:p-8 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
              data-cta={`home-service-${service.to.slice(1)}`}
            >
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.035em]">
                {service.label}
              </h3>
              <p className="mt-1 text-sm font-bold" style={{ color: service.accent }}>
                {service.price}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/62">{service.text}</p>
              <ul className="mb-7 mt-5 grid gap-2 text-sm font-semibold text-white/80">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <Check
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: service.accent }}
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-extrabold transition-all group-hover:gap-3">
                {service.link} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div
          {...reveal()}
          className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-5"
        >
          <p className="shrink-0 text-sm font-bold text-white/60">
            {t("Une page pour votre métier :", "A page for your trade:")}
          </p>
          <ul className="flex flex-wrap gap-2">
            {metiers.map((metier) => (
              <li key={metier.to}>
                <Link
                  to={metier.to}
                  className="inline-flex rounded-full border border-white/12 px-3.5 py-1.5 text-[13px] font-semibold text-white/72 transition hover:border-[#54d7c8]/50 hover:text-white"
                >
                  {t(metier.label, metier.en)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const langue = useLangue();
  const t = useT();
  return (
    <section id="realisations" className="bg-[#102019] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div
          {...reveal()}
          className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t("De vrais projets, en ligne", "Real projects, live online")}
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-white/62">
            {t(
              "Ce ne sont pas des maquettes : ce sont les vraies pages. Touchez une page ou cliquez dessus pour ouvrir le site.",
              "These aren’t mockups: they’re the real pages. Tap or click a page to open the website.",
            )}
          </p>
        </div>
        <div className="mt-9 grid gap-x-8 gap-y-11 md:grid-cols-2">
          {realisationsPour(langue).map((item, index) => (
            <RealisationCard key={item.slug} item={item} index={index % 2} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BandeLocation() {
  const t = useT();
  return (
    <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
      <div
        {...reveal()}
        className="mx-auto flex max-w-[1280px] flex-col gap-5 rounded-3xl border border-[#54d7c8]/40 bg-[#13211e] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
      >
        <div>
          <p className="text-sm font-bold text-[#54d7c8]">
            {t("Location de site internet", "Website rental")}
          </p>
          <h2 className="mt-1 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold leading-[1.12] tracking-[-0.035em]">
            {t(
              "Pas envie de tout payer d’un coup ? Louez votre site.",
              "Don’t want to pay it all at once? Rent your website.",
            )}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/68">
            {t(
              `Le même site sur mesure, pour ${offreLocation.signature} € à la signature, puis ${offreLocation.parMois} € par mois. Hébergement, nom de domaine et entretien compris.`,
              `The same custom website, for €${offreLocation.signature} on signing, then €${offreLocation.parMois} a month. Hosting, domain name and maintenance included.`,
            )}
          </p>
        </div>
        <Link
          to="/location-site-internet"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-bold text-white transition hover:border-white/45 hover:bg-white/[0.06]"
          data-cta="home-location"
        >
          {t("Voir la location", "See the rental offer")}{" "}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function Process() {
  const langue = useLangue();
  const t = useT();
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div {...reveal()}>
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t("Comment ça se passe", "How it works")}
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/62 sm:text-base">
            {t(
              "Pas besoin de connaître le web ni d’avoir un cahier des charges. On commence par une démonstration.",
              "No need to know anything about the web or to have a written brief. We start with a demo.",
            )}
          </p>
        </div>
        <ol className="mt-9 grid gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
          {etapes[langue].map((etape, index) => (
            <li key={etape.title} {...reveal(index % 3)} className="flex gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#54d7c8] text-sm font-black text-[#0d1715]">
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-extrabold leading-snug tracking-[-0.025em]">
                  {etape.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{etape.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Reviews() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const langue = useLangue();
  const t = useT();
  return (
    <section className="bg-[#f5f3eb] px-5 py-16 text-[#152820] sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div {...reveal()} className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t("Ce que disent mes clients", "What my clients say")}
            </h2>
            {langue === "en" && (
              <p className="mt-2 text-xs font-semibold text-[#55665f]">
                Reviews translated from French.
              </p>
            )}
          </div>
          <div
            className="flex items-center gap-1 text-[#c98f2e]"
            aria-label={t(
              `${testimonials.length} témoignages clients notés cinq étoiles`,
              `${testimonials.length} five-star client reviews`,
            )}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
            <span className="ml-2 text-xs font-bold text-[#55665f]">
              {t(
                `${testimonials.length} témoignages clients`,
                `${testimonials.length} client reviews`,
              )}
            </span>
          </div>
        </div>
        <div className="mt-9 grid items-start gap-4 lg:grid-cols-3">
          {testimonials.map((review, i) => {
            const isExpanded = expanded === i;
            return (
              <article
                key={review.name}
                {...reveal(i)}
                className="flex h-full flex-col rounded-3xl bg-white p-6 sm:p-7"
              >
                <Quote className="h-6 w-6 text-[#2a8f7c]" strokeWidth={1.75} aria-hidden="true" />
                <p
                  className={`mt-4 whitespace-pre-line text-[15px] leading-relaxed text-[#3f524a] ${isExpanded ? "" : "line-clamp-5"}`}
                >
                  “{t(review.text, review.textEn)}”
                </p>
                <button
                  onClick={() => setExpanded(isExpanded ? null : i)}
                  aria-expanded={isExpanded}
                  className="mt-2 w-fit text-xs font-extrabold text-[#1c6358] hover:underline"
                >
                  {isExpanded
                    ? t("Réduire l’avis", "Show less")
                    : t("Lire l’avis complet", "Read the full review")}
                </button>
                <div className="mt-auto pt-5">
                  <div className="text-sm font-extrabold">{review.name}</div>
                  <div className="mt-0.5 break-words text-xs text-[#55665f]">
                    {t(review.role, review.roleEn)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const t = useT();
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
      <div
        {...reveal("zoom")}
        className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-[2rem] bg-[#54d7c8] p-7 text-[#0d271f] sm:p-10 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t(
              "Le plus simple, c’est de voir le résultat.",
              "The simplest thing is to see the result.",
            )}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#1f5249] sm:text-base">
            {t(
              "Envoyez-moi le nom de votre entreprise. Je vous prépare gratuitement une démonstration à vos couleurs, et vous décidez ensuite.",
              "Send me your business name. I’ll prepare a free demo in your colours, and you decide afterwards.",
            )}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3">
          <Link
            to="/demo-gratuite"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#102b23] px-7 text-sm font-extrabold text-white transition hover:bg-[#18483a]"
            data-cta="home-final-demo"
          >
            {t("Recevoir ma démo gratuite", "Get my free demo")}{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="text-center text-sm font-bold text-[#17463d] underline decoration-1 underline-offset-4"
          >
            {t("Une question ? Écrivez-moi", "A question? Write to me")}
          </Link>
        </div>
      </div>
    </section>
  );
}
