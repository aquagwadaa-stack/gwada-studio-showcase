import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Minus } from "lucide-react";
import { FaqSection } from "@/components/site/FaqSection";
import { reveal, rise } from "@/components/site/Motion";
import { WhatsAppIcon } from "@/components/site/WhatsApp";
import { whatsappLink } from "@/lib/contact-info";
import { cheminPublic, langueDe, useLangue, useT } from "@/lib/langue";
import { offreLocation } from "@/lib/location";
import { pageHead } from "@/lib/seo";

const title = `Location de site internet : ${offreLocation.signature} € puis ${offreLocation.parMois} €/mois — Gwada Web Studio`;
const description = `Votre site sur mesure sans tout payer d’un coup : ${offreLocation.signature} € à la signature, puis ${offreLocation.parMois} € par mois. Hébergement, nom de domaine à votre nom et entretien compris. Démonstration gratuite.`;

const titleEn = `Website rental: €${offreLocation.signature} then €${offreLocation.parMois}/month — Gwada Web Studio`;
const descriptionEn = `Your custom website without paying it all at once: €${offreLocation.signature} on signing, then €${offreLocation.parMois} a month. Hosting, a domain name in your name and maintenance included. Free demo.`;

/** Prix mensuel et frais de signature, lisibles par Google. */
const offreLocationStructuree = {
  "@type": "Offer",
  url: "https://gwadawebstudio.fr/location-site-internet",
  priceCurrency: "EUR",
  priceSpecification: [
    {
      "@type": "UnitPriceSpecification",
      price: offreLocation.parMois,
      priceCurrency: "EUR",
      unitCode: "MON",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
    {
      "@type": "UnitPriceSpecification",
      price: offreLocation.signature,
      priceCurrency: "EUR",
      priceType: "https://schema.org/MinimumAdvertisedPrice",
      name: "À la signature",
    },
  ],
};

export const Route = createFileRoute("/location-site-internet")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/location-site-internet",
        title,
        description,
        nom: "Location de site internet",
        donnees: [
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Location de site internet sur mesure",
            description,
            url: "https://gwadawebstudio.fr/location-site-internet",
            provider: { "@id": "https://gwadawebstudio.fr/#studio" },
            areaServed: ["Guadeloupe", "Martinique", "France"],
            offers: offreLocationStructuree,
          },
        ],
        en: {
          title: titleEn,
          description: descriptionEn,
          nom: "Website rental",
          donnees: [
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Custom website rental",
              description: descriptionEn,
              url: "https://gwadawebstudio.fr/en/location-site-internet",
              provider: { "@id": "https://gwadawebstudio.fr/#studio" },
              areaServed: ["Guadeloupe", "Martinique", "France"],
              offers: {
                ...offreLocationStructuree,
                url: "https://gwadawebstudio.fr/en/location-site-internet",
                priceSpecification: [
                  offreLocationStructuree.priceSpecification[0],
                  { ...offreLocationStructuree.priceSpecification[1], name: "On signing" },
                ],
              },
            },
          ],
        },
      },
      langueDe(match.search),
    ),
  component: LocationPage,
});

const chiffres = {
  fr: [
    { label: "À la signature", value: `${offreLocation.signature} €` },
    { label: "Puis chaque mois", value: `${offreLocation.parMois} €` },
    { label: "Engagement", value: "Aucun" },
  ],
  en: [
    { label: "On signing", value: `€${offreLocation.signature}` },
    { label: "Then every month", value: `€${offreLocation.parMois}` },
    { label: "Commitment", value: "None" },
  ],
};

const compris = {
  fr: [
    {
      title: "Votre site, fait sur mesure",
      text: "À votre image, avec son espace de gestion, exactement comme un site acheté. On commence par la démonstration gratuite.",
    },
    {
      title: "L’hébergement et la sécurité",
      text: "Votre site en ligne, rapide et sécurisé, avec ses sauvegardes.",
    },
    {
      title: "Votre nom de domaine, à votre nom",
      text: "L’adresse de votre site vous appartient. Je m’occupe de la renouveler.",
    },
    {
      title: "L’entretien",
      text: "Les mises à jour techniques et la correction des bugs, tant que la location dure.",
    },
    {
      title: "Vos modifications",
      text: "Textes, photos, prix, horaires : vous les changez vous-même dans votre espace, autant que vous voulez.",
    },
    {
      title: "Le même interlocuteur",
      text: "Vous m’écrivez directement, sur WhatsApp ou par e-mail, ici en Guadeloupe.",
    },
  ],
  en: [
    {
      title: "Your website, custom-built",
      text: "In your image, with its management area, exactly like a website you buy. We start with the free demo.",
    },
    {
      title: "Hosting and security",
      text: "Your website online, fast and secure, with its backups.",
    },
    {
      title: "Your domain name, in your name",
      text: "Your website’s address belongs to you. I take care of renewing it.",
    },
    {
      title: "Maintenance",
      text: "Technical updates and bug fixes, for as long as the rental lasts.",
    },
    {
      title: "Your changes",
      text: "Texts, photos, prices, opening hours: you change them yourself in your area, as often as you like.",
    },
    {
      title: "The same person to talk to",
      text: "You write to me directly, on WhatsApp or by email, here in Guadeloupe.",
    },
  ],
};

const nonCompris = {
  fr: [
    {
      title: "Les nouvelles fonctions",
      text: "Une fonction ajoutée après la mise en ligne a son propre prix, annoncé avant de commencer.",
    },
    {
      title: "Les services externes",
      text: "Commission du paiement en ligne, SMS : au prix réel du fournisseur.",
    },
    {
      title: "Les très grands projets",
      text: "Pour une application ou un outil important, la mensualité est indiquée sur devis.",
    },
  ],
  en: [
    {
      title: "New features",
      text: "A feature added after launch has its own price, stated before starting.",
    },
    {
      title: "External services",
      text: "Online payment fees, text messages: at the provider’s real price.",
    },
    {
      title: "Very large projects",
      text: "For a large app or tool, the monthly price is given on quote.",
    },
  ],
};

const garanties = {
  fr: [
    {
      title: "Vous gardez votre nom de domaine",
      text: "Il est à votre nom. Si vous partez, je vous donne ce qu’il faut pour le transférer.",
    },
    {
      title: "Vous gardez vos contenus",
      text: "Vos textes, vos photos et les données de vos clients vous sont remis.",
    },
    {
      title: "Pas de société de financement",
      text: `Vous signez avec moi, et seulement avec moi. Pas de contrat de 48 mois : vous arrêtez quand vous voulez, avec ${offreLocation.preavisMois} mois de préavis.`,
    },
    {
      title: "Et si Gwada Web Studio arrête son activité ?",
      text: "Je vous remets gratuitement votre site, ses données et la gestion de votre nom de domaine.",
    },
  ],
  en: [
    {
      title: "You keep your domain name",
      text: "It’s in your name. If you leave, I give you what you need to transfer it.",
    },
    {
      title: "You keep your content",
      text: "Your texts, your photos and your customers’ data are handed over to you.",
    },
    {
      title: "No finance company",
      text: `You sign with me, and only with me. No 48-month contract: you stop whenever you want, with ${offreLocation.preavisMois} month’s notice.`,
    },
    {
      title: "What if Gwada Web Studio stops trading?",
      text: "I hand over your website, its data and the management of your domain name, free of charge.",
    },
  ],
};

const questions = {
  fr: [
    {
      question: "Pourquoi louer plutôt qu’acheter ?",
      answer: `Pour avoir un site complet sans sortir une grosse somme d’un coup. Vous payez ${offreLocation.signature} € à la signature, puis ${offreLocation.parMois} € par mois, et l’hébergement, le nom de domaine et l’entretien sont déjà compris.`,
    },
    {
      question: "Puis-je arrêter quand je veux ?",
      answer: `Oui, la location est sans engagement : vous arrêtez avec ${offreLocation.preavisMois} mois de préavis, et je vous remets vos contenus, vos données et votre nom de domaine. Vous pouvez aussi acheter votre site.`,
    },
    {
      question: "Puis-je acheter mon site plus tard ?",
      answer:
        "Oui, à tout moment. Je vous fais un devis, au prix du moment, et le site devient le vôtre une fois payé.",
    },
    {
      question: "Le chèque TIC peut-il payer la location ?",
      answer:
        "Non : le chèque TIC de la Région finance l’achat d’un site, pas une location. Si vous comptez sur cette aide, l’achat est la bonne formule.",
    },
    {
      question: "Quels sites peut-on louer ?",
      answer:
        "La plupart des sites : vitrine, réservation, commandes, paiement en ligne, avec leur espace de gestion. Pour une application ou un outil plus important, la mensualité est indiquée sur devis.",
    },
    {
      question: "Comment se passe le paiement ?",
      answer: `${offreLocation.signature} € à la signature, puis ${offreLocation.parMois} € chaque mois à la même date, y compris pendant la création, par prélèvement automatique ou virement permanent. Sans engagement. Vous recevez une facture tous les mois.`,
    },
    {
      question: "Combien de temps faut-il ?",
      answer:
        "En général 1 à 2 semaines après réception de vos textes et de vos photos. Pour un projet plus important, le délai est écrit dans le devis.",
    },
  ],
  en: [
    {
      question: "Why rent rather than buy?",
      answer: `To get a complete website without paying a large sum up front. You pay €${offreLocation.signature} on signing, then €${offreLocation.parMois} a month, and hosting, the domain name and maintenance are already included.`,
    },
    {
      question: "Can I stop whenever I want?",
      answer: `Yes, the rental has no commitment: you stop with ${offreLocation.preavisMois} month’s notice, and I hand over your content, your data and your domain name. You can also buy your website.`,
    },
    {
      question: "Can I buy my website later?",
      answer:
        "Yes, at any time. I give you a quote, at the current price, and the website becomes yours once paid.",
    },
    {
      question: "Can the TIC grant pay for the rental?",
      answer:
        "No: the Guadeloupe Region’s TIC grant (chèque TIC) funds buying a website, not renting one. If you’re counting on this grant, buying is the right option.",
    },
    {
      question: "Which websites can be rented?",
      answer:
        "Most websites: showcase, bookings, orders, online payment, with their management area. For a larger app or tool, the monthly price is given on quote.",
    },
    {
      question: "How does payment work?",
      answer: `€${offreLocation.signature} on signing, then €${offreLocation.parMois} every month on the same date, including during the build, by direct debit or standing order. No commitment. You receive an invoice every month.`,
    },
    {
      question: "How long does it take?",
      answer:
        "Usually 1 to 2 weeks after I receive your texts and photos. For a larger project, the timeline is written in the quote.",
    },
  ],
};

function LocationPage() {
  const langue = useLangue();
  const t = useT();
  const lienDemo = `${cheminPublic("/demo-gratuite", langue)}?src=location`;
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="gws-aurore pointer-events-none absolute right-[-14rem] top-[-6rem] h-[34rem] w-[34rem] rounded-full bg-[#54d7c8]/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="gws-rise text-sm font-bold text-[#54d7c8]">
            {t("Location de site internet", "Website rental")}
          </p>
          <h1
            {...rise(1)}
            className="gws-rise mt-3 max-w-3xl font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.05em]"
          >
            {t(
              "Votre site sur mesure, sans tout payer d’un coup.",
              "Your custom website, without paying it all at once.",
            )}
          </h1>
          <p
            {...rise(2)}
            className="gws-rise mt-4 max-w-2xl text-base leading-relaxed text-white/68 sm:text-[17px]"
          >
            {t(
              "Je crée votre site à votre image, comme pour un achat, et vous le louez au mois. L’hébergement, le nom de domaine et l’entretien sont compris.",
              "I build your website in your image, just as if you were buying it, and you rent it by the month. Hosting, the domain name and maintenance are included.",
            )}
          </p>
          <dl {...rise(3)} className="gws-rise mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {chiffres[langue].map((chiffre) => (
              <div
                key={chiffre.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <dt className="text-[13px] font-semibold text-white/60">{chiffre.label}</dt>
                <dd className="mt-0.5 font-display text-2xl font-extrabold text-[#54d7c8]">
                  {chiffre.value}
                </dd>
              </div>
            ))}
          </dl>
          <div {...rise(4)} className="gws-rise mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={lienDemo}
              className="gws-button-primary inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-black"
              data-cta="location-demo"
            >
              {t("Recevoir ma démo gratuite", "Get my free demo")}{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(
                t(
                  `Bonjour, la location de site à ${offreLocation.parMois} € par mois m’intéresse. Mon commerce : `,
                  `Hello, I’m interested in renting a website at €${offreLocation.parMois} a month. My business: `,
                ),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-sm font-bold text-white transition hover:border-white/45 hover:bg-white/[0.06]"
              data-cta="location-whatsapp"
            >
              <WhatsAppIcon /> {t("Une question sur WhatsApp", "A question on WhatsApp")}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3eb] px-5 py-14 text-[#152820] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div {...reveal()}>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t(
                `Ce que comprennent les ${offreLocation.parMois} €`,
                `What the €${offreLocation.parMois} covers`,
              )}
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#4a5d56] sm:text-base">
              {t(
                "Un seul prix par mois, sans surprise. Tout est écrit dans le devis avant de signer.",
                "A single monthly price, no surprises. Everything is in the quote before you sign.",
              )}
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {compris[langue].map((item, index) => (
              <li key={item.title} {...reveal(index % 2)} className="flex gap-3">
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
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <h2
            {...reveal()}
            className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
          >
            {t("Acheter ou louer ?", "Buy or rent?")}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article
              {...reveal()}
              className="rounded-3xl border border-white/12 bg-[#13211e] p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                {t("Acheter", "Buy")}
              </h3>
              <p className="mt-1 text-sm font-bold text-[#54d7c8]">
                {t("Sites à partir de 550 €", "Websites from €550")}
              </p>
              <ul className="mt-5 grid gap-2.5 text-[15px] leading-snug text-white/80">
                {[
                  t(
                    "Payé en trois fois : 40 % à la commande, 40 % à la validation, 20 % à la mise en ligne",
                    "Paid in three instalments: 40% on order, 40% on approval, 20% at launch",
                  ),
                  t("Le site est à vous une fois payé", "The website is yours once paid"),
                  t(
                    "Nom de domaine et hébergement à part, au prix réel du fournisseur",
                    "Domain name and hosting separate, at the provider’s real price",
                  ),
                  t(
                    "Finançable par le chèque TIC de la Région Guadeloupe, si vous y êtes éligible",
                    "Can be funded by the Guadeloupe Region’s TIC grant, if you are eligible",
                  ),
                ].map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#54d7c8]"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
            <article
              {...reveal(1)}
              className="rounded-3xl border border-[#54d7c8]/45 bg-[#13211e] p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                {t("Louer", "Rent")}
              </h3>
              <p className="mt-1 text-sm font-bold text-[#54d7c8]">
                {t(
                  `${offreLocation.signature} € à la signature, puis ${offreLocation.parMois} € par mois`,
                  `€${offreLocation.signature} on signing, then €${offreLocation.parMois} a month`,
                )}
              </p>
              <ul className="mt-5 grid gap-2.5 text-[15px] leading-snug text-white/80">
                {[
                  t("Pas de grosse somme à sortir au départ", "No large sum to pay up front"),
                  t(
                    "Hébergement, nom de domaine et entretien compris",
                    "Hosting, domain name and maintenance included",
                  ),
                  t(
                    `Sans engagement : vous arrêtez avec ${offreLocation.preavisMois} mois de préavis`,
                    `No commitment: you stop with ${offreLocation.preavisMois} month’s notice`,
                  ),
                  t(
                    "Le site reste à Gwada Web Studio ; vous pouvez l’acheter à tout moment, sur devis",
                    "The website remains Gwada Web Studio’s property; you can buy it at any time, on quote",
                  ),
                ].map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#54d7c8]"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {nonCompris[langue].map((item, index) => (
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
              {t("Une location claire, sans piège", "A clear rental, with no traps")}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/62 sm:text-base">
              {t(
                "Vous restez libre, et rien de ce qui vous appartient ne vous est retiré.",
                "You stay free, and nothing that belongs to you is taken away.",
              )}
            </p>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {garanties[langue].map((item, index) => (
              <li key={item.title} {...reveal(index % 2)} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#54d7c8] text-[#0d1715]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-white/62">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        items={questions[langue]}
        title={t("Vos questions sur la location", "Your questions about renting")}
      />

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div
          {...reveal("zoom")}
          className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-[2rem] bg-[#54d7c8] p-7 text-[#0d271f] sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t(
              "Voyez d’abord votre site. Vous choisirez ensuite : acheter ou louer.",
              "See your website first. Then you choose: buy or rent.",
            )}
          </h2>
          <a
            href={lienDemo}
            className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#102b23] px-7 text-sm font-extrabold text-white transition hover:bg-[#18483a]"
            data-cta="location-demo-bas"
          >
            {t("Recevoir ma démo gratuite", "Get my free demo")}{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
