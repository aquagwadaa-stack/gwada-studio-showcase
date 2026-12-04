import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CircleCheck,
  Clock3,
  FileText,
  LayoutDashboard,
  PanelsTopLeft,
  Settings2,
  UserRound,
  UsersRound,
  Workflow,
} from "lucide-react";
import { InclusApercu } from "@/components/site/Inclus";
import { reveal, rise } from "@/components/site/Motion";
import { BrowserFrame } from "@/components/site/SitePreview";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { realisationsClientsPour } from "@/lib/realisations";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/outils-metier")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/outils-metier",
        title: "Applications web et outils sur mesure en Guadeloupe",
        description:
          "Applications web, espaces clients, gestion, tableaux de bord et automatisations, créés sur mesure pour votre activité, en Guadeloupe et à distance.",
        nom: "Applications et outils",
        service: { name: "Applications et outils sur mesure" },
        en: {
          title: "Custom web apps and business tools in Guadeloupe",
          description:
            "Web apps, client areas, management tools, dashboards and automations, custom-built for your business, in Guadeloupe and remotely.",
          nom: "Apps and tools",
          service: { name: "Custom apps and tools" },
        },
      },
      langueDe(match.search),
    ),
  component: OutilsMetierPage,
});

const toolsEn = [
  {
    title: "Admin area",
    text: "Edit your content, opening hours, requests or data from a clear interface, without touching the code.",
  },
  {
    title: "Smart forms",
    text: "Collect the right information from the start and avoid pointless back-and-forth or incomplete files.",
  },
  {
    title: "Client areas",
    text: "Bring documents, follow-ups, requests and useful actions together in an area your clients can access.",
  },
  {
    title: "Automations",
    text: "Make some repetitive tasks disappear: confirmations, notifications, filing or forwarding.",
  },
  {
    title: "Dashboards",
    text: "Quickly see what needs your attention: requests, bookings, clients, content or activity.",
  },
  {
    title: "Internal tools",
    text: "Build a tool specific to the way you work when generic software doesn’t fit your needs.",
  },
];

const tools = [
  {
    icon: LayoutDashboard,
    title: "Administration",
    text: "Modifier vos contenus, horaires, demandes ou données depuis une interface claire sans toucher au code.",
    accent: "#5b7cfa",
  },
  {
    icon: FileText,
    title: "Formulaires intelligents",
    text: "Collecter les bonnes informations dès le départ et éviter les échanges inutiles ou dossiers incomplets.",
    accent: "#54d7c8",
  },
  {
    icon: UserRound,
    title: "Espaces clients",
    text: "Regrouper documents, suivis, demandes et actions utiles dans un espace accessible à vos clients.",
    accent: "#ff7c6c",
  },
  {
    icon: Workflow,
    title: "Automatisations",
    text: "Faire disparaître une partie des tâches répétitives : confirmations, notifications, classement ou transmission.",
    accent: "#f2cb5d",
  },
  {
    icon: PanelsTopLeft,
    title: "Tableaux de bord",
    text: "Voir rapidement ce qui demande votre attention : demandes, réservations, clients, contenus ou activité.",
    accent: "#54d7c8",
  },
  {
    icon: Settings2,
    title: "Outils internes",
    text: "Créer un outil spécifique à votre façon de travailler lorsqu’un logiciel générique ne correspond pas à votre besoin.",
    accent: "#5b7cfa",
  },
] as const;

const demoModes = [
  {
    id: "admin",
    label: "Administration",
    icon: LayoutDashboard,
    accent: "#5b7cfa",
    title: "Voir l’essentiel sans fouiller partout",
    text: "Demandes, réservations ou contenus sont regroupés dans une interface pensée pour votre façon de travailler.",
    labelEn: "Admin area",
    titleEn: "See what matters without digging everywhere",
    textEn:
      "Requests, bookings or content are gathered in an interface designed for the way you work.",
  },
  {
    id: "automation",
    label: "Automatisation",
    icon: Workflow,
    accent: "#f2cb5d",
    title: "Une action déclenche automatiquement la suivante",
    text: "Un formulaire reçu peut envoyer une confirmation, créer une tâche et prévenir la bonne personne sans intervention manuelle.",
    labelEn: "Automation",
    titleEn: "One action automatically triggers the next",
    textEn:
      "A form received can send a confirmation, create a task and notify the right person, with no manual step.",
  },
  {
    id: "client",
    label: "Espace client",
    icon: UserRound,
    accent: "#ff7c6c",
    title: "Donner à chaque client un espace clair",
    text: "Documents, suivi, prochaines étapes et échanges utiles restent accessibles au même endroit.",
    labelEn: "Client area",
    titleEn: "Give every client a clear space",
    textEn: "Documents, progress, next steps and useful exchanges stay accessible in one place.",
  },
  {
    id: "form",
    label: "Formulaire",
    icon: FileText,
    accent: "#54d7c8",
    title: "Recevoir directement les bonnes informations",
    text: "Le formulaire s’adapte à votre activité pour éviter les dossiers incomplets et les allers-retours inutiles.",
    labelEn: "Form",
    titleEn: "Get the right information straight away",
    textEn:
      "The form adapts to your business to avoid incomplete files and pointless back-and-forth.",
  },
] as const;

type DemoMode = (typeof demoModes)[number];

function OutilsMetierPage() {
  const langue = useLangue();
  const t = useT();
  const exempleOutil = realisationsClientsPour(langue).find(
    (item) => item.slug === "kafe-ceramik",
  )!;
  return (
    <div className="bg-[#0d1715] text-[#f7f7ef]">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">
        <div className="gws-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="max-w-3xl">
            <h1 className="gws-rise font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.05em]">
              {t(
                "Une application ou un outil, fait pour votre façon de travailler.",
                "An app or a tool, built for the way you work.",
              )}
            </h1>
            <p
              {...rise(1)}
              className="gws-rise mt-5 max-w-2xl text-base leading-relaxed text-white/68 sm:text-[17px]"
            >
              {t(
                "Quand un logiciel tout prêt ne suffit pas, je crée ce qu’il vous faut : une application, un espace client, la gestion de vos demandes ou des tâches qui se font toutes seules.",
                "When off-the-shelf software isn’t enough, I build what you need: an app, a client area, request management or tasks that run on their own.",
              )}
            </p>
            <p {...rise(2)} className="gws-rise mt-4 text-sm font-bold text-white/85">
              {t(
                "Sur devis. Démonstration gratuite, sans engagement.",
                "On quote. Free demo, no commitment.",
              )}
            </p>
            <div {...rise(3)} className="gws-rise mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="gws-button-primary inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-black"
                data-cta="outils-contact"
              >
                {t("Expliquer mon besoin", "Explain my need")}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#outils"
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/[0.05]"
              >
                {t("Voir les possibilités", "See what’s possible")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="outils" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div {...reveal()} className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t("Ce qu’on peut construire ensemble", "What we can build together")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/62 sm:text-base">
              {t(
                "L’outil peut être très simple, puis évoluer seulement si votre activité en a besoin.",
                "The tool can be very simple, then grow only if your business needs it.",
              )}
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((item, index) => (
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
                  {t(item.title, toolsEn[index].title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {t(item.text, toolsEn[index].text)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InteractiveToolDemo />

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <a
            {...reveal("zoom")}
            href={exempleOutil.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl"
            aria-label={t(
              `Ouvrir ${exempleOutil.name} dans un nouvel onglet`,
              `Open ${exempleOutil.name} in a new tab`,
            )}
            data-cta="outils-kafe-ceramik"
          >
            <BrowserFrame
              image={exempleOutil.image}
              pageLongue={exempleOutil.pageLongue}
              alt={exempleOutil.alt}
              address={exempleOutil.address}
              sizes="(min-width: 1024px) 700px, 100vw"
            />
          </a>
          <div {...reveal(1)}>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t("Un exemple en ligne : ", "A live example: ")}
              {exempleOutil.name}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/68 sm:text-base">
              {t(
                "Les clients réservent leur venue en ligne. L’équipe dispose d’un espace de gestion adapté au fonctionnement du café-atelier.",
                "Customers book their visit online. The team has a management area tailored to how the café-workshop runs.",
              )}
            </p>
            <ul className="mt-4 grid gap-1.5 text-sm font-semibold text-white/82">
              {exempleOutil.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5">
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[#54d7c8]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={exempleOutil.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-bold transition hover:border-white/45 hover:bg-white/[0.06]"
              data-cta="outils-kafe-ceramik-lien"
            >
              {t("Voir le site", "See the website")}{" "}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <InclusApercu />

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div
          {...reveal("zoom")}
          className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-[2rem] bg-[#54d7c8] p-7 text-[#101a18] sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="max-w-3xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            {t(
              "Dites-moi simplement ce qui vous fait perdre du temps aujourd’hui.",
              "Just tell me what wastes your time today.",
            )}
          </h2>
          <Link
            to="/contact"
            className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0d1715] px-7 text-sm font-extrabold text-white"
            data-cta="outils-final"
          >
            {t("Me contacter", "Contact me")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function InteractiveToolDemo() {
  const t = useT();
  const [activeId, setActiveId] = useState<DemoMode["id"]>("admin");
  const active = demoModes.find((mode) => mode.id === activeId) ?? demoModes[0];

  return (
    <section className="border-y border-[#d8dfdb] bg-[#f7f7ef] px-5 py-16 text-[#101a18] sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-start">
          <div {...reveal()} className="lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              {t("À quoi ça ressemble concrètement ?", "What does it look like in practice?")}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#5f6b67] sm:text-base">
              {t(
                "Choisissez un exemple pour voir comment une fonction peut s’intégrer à votre quotidien.",
                "Pick an example to see how a feature can fit into your daily routine.",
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
                    className={`grid grid-cols-[42px_1fr_auto] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${selected ? "border-[#bac5eb] bg-white shadow-[0_10px_30px_rgba(34,53,87,.08)]" : "border-[#d6ddd9] bg-white/45 hover:border-[#b9c4be]"}`}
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
                      <span className="mt-0.5 block text-[11px] text-[#6b7773]">
                        {t(mode.title, mode.titleEn)}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition ${selected ? "text-[#101a18]" : "-translate-x-1 text-[#9aa49f]"}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-[2rem] border border-[#d5ddd8] bg-white shadow-[0_28px_70px_rgba(27,46,40,.12)]">
              <div className="flex items-center justify-between border-b border-[#e0e6e2] px-5 py-4">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#7b8682]">
                    {t("Espace interne", "Internal area")}
                  </div>
                  <div className="mt-1 text-sm font-black">
                    {t("Votre entreprise", "Your business")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#eef1ef]">
                    <Bell className="h-3.5 w-3.5 text-[#5d6965]" />
                  </span>
                  <span className="h-8 w-8 rounded-full bg-[#5b7cfa]" />
                </div>
              </div>

              <div className="bg-[#eef2ef] p-4 sm:p-6">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#76827d]">
                      {t("Exemple · ", "Example · ")}
                      {t(active.label, active.labelEn)}
                    </div>
                    <h3 className="mt-2 text-2xl font-black tracking-[-0.035em]">
                      {t(active.title, active.titleEn)}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#65716d]">
                      {t(active.text, active.textEn)}
                    </p>
                  </div>
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: active.accent }}
                  />
                </div>

                <ToolDemoScreen mode={active} />
              </div>
            </div>

            <p className="mt-4 text-center text-xs font-semibold text-[#78837f]">
              {t(
                "Exemple illustratif : l’outil final est construit autour de votre organisation.",
                "Illustrative example: the final tool is built around how you are organised.",
              )}
            </p>
          </div>
        </div>
        <p {...reveal()} className="mt-10 text-[15px] font-semibold text-[#3f524a]">
          {t("Vous voulez surtout automatiser des tâches ?", "Mostly want to automate tasks?")}{" "}
          <Link to="/automatisation-ia" className="gws-lien font-extrabold text-[#1c6358]">
            {t("Voir l’automatisation et l’IA", "See automation and AI")}
          </Link>
        </p>
      </div>
    </section>
  );
}

function ToolDemoScreen({ mode }: { mode: DemoMode }) {
  const t = useT();
  if (mode.id === "automation") {
    const steps = [
      [
        "1",
        t("Nouvelle demande reçue", "New request received"),
        t("Le formulaire est envoyé.", "The form is sent."),
        "#54d7c8",
      ],
      [
        "2",
        t("Confirmation automatique", "Automatic confirmation"),
        t("Le client reçoit immédiatement un message.", "The customer gets a message right away."),
        "#f2cb5d",
      ],
      [
        "3",
        t("Tâche créée", "Task created"),
        t(
          "La demande apparaît dans votre suivi interne.",
          "The request shows up in your internal tracking.",
        ),
        "#5b7cfa",
      ],
      [
        "4",
        t("Bonne personne prévenue", "Right person notified"),
        t(
          "L’information arrive au bon interlocuteur.",
          "The information reaches the right person.",
        ),
        "#ff7c6c",
      ],
    ];

    return (
      <div className="space-y-3">
        {steps.map(([number, title, text, color], index) => (
          <div
            key={number}
            className="relative flex items-start gap-4 rounded-2xl bg-white p-4 shadow-sm"
          >
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-black"
              style={{ backgroundColor: color }}
            >
              {number}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-black">{title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#687570]">{text}</p>
            </div>
            {index < steps.length - 1 && (
              <span className="absolute -bottom-3 left-[33px] h-3 w-px bg-[#cbd5cf]" />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (mode.id === "client") {
    return (
      <div className="grid gap-4 md:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-2xl bg-[#101a18] p-5 text-white">
          <div className="text-[11px] font-black uppercase tracking-[0.16em] text-white/60">
            {t("Bonjour Marie", "Hello Marie")}
          </div>
          <div className="mt-2 text-xl font-black">
            {t("Votre projet avance.", "Your project is moving forward.")}
          </div>
          <div className="mt-6 space-y-3">
            {[
              [t("Brief reçu", "Brief received"), true],
              [t("Proposition validée", "Proposal approved"), true],
              [t("Mise en ligne", "Launch"), false],
            ].map(([label, done]) => (
              <div key={label as string} className="flex items-center gap-3 text-sm font-bold">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full ${done ? "bg-[#54d7c8] text-[#101a18]" : "border border-white/20 text-white/35"}`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}
                </span>
                <span className={done ? "text-white" : "text-white/60"}>{label as string}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-black">{t("Documents", "Documents")}</div>
            <FileText className="h-5 w-5 text-[#ff7c6c]" />
          </div>
          <div className="mt-4 space-y-2">
            {[
              t("Devis signé.pdf", "Signed quote.pdf"),
              t("Brief projet.pdf", "Project brief.pdf"),
              t("Facture acompte.pdf", "Deposit invoice.pdf"),
            ].map((file, index) => (
              <div
                key={file}
                className="flex items-center justify-between rounded-xl border border-[#e2e7e4] px-4 py-3 text-xs font-bold"
              >
                <span>{file}</span>
                <span className="text-[#7a8581]">
                  {index === 0 ? t("Validé", "Approved") : t("Disponible", "Available")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (mode.id === "form") {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#77827e]">
              {t("Nouvelle demande", "New request")}
            </div>
            <div className="mt-1 text-lg font-black">
              {t("Informations essentielles", "Key information")}
            </div>
          </div>
          <FileText className="h-5 w-5 text-[#238e82]" />
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            [t("Type de demande", "Request type"), t("Création de site", "New website")],
            [t("Budget estimé", "Estimated budget"), t("2 000 – 4 000 €", "€2,000 – €4,000")],
            [t("Échéance", "Deadline"), t("Sous 6 semaines", "Within 6 weeks")],
            [t("Priorité", "Priority"), t("Moyenne", "Medium")],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-[#f1f4f2] p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#85908c]">
                {label}
              </div>
              <div className="mt-2 text-sm font-black">{value}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-xl bg-[#e3f7f3] p-4">
          <div className="flex items-center gap-2 text-xs font-black text-[#167f74]">
            <CircleCheck className="h-4 w-4" />
            {t(
              "Toutes les informations nécessaires sont présentes",
              "All the necessary information is there",
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        [t("Demandes", "Requests"), "12", t("+3 aujourd’hui", "+3 today"), "#5b7cfa"],
        [t("À traiter", "To handle"), "4", t("2 urgentes", "2 urgent"), "#ff7c6c"],
        [t("Clients", "Clients"), "38", t("+5 ce mois", "+5 this month"), "#54d7c8"],
      ].map(([label, value, note, color]) => (
        <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="text-[10px] font-black uppercase tracking-wider text-[#7e8985]">
            {label}
          </div>
          <div className="mt-2 text-3xl font-black">{value}</div>
          <div className="mt-3 text-xs font-bold" style={{ color }}>
            {note}
          </div>
        </div>
      ))}

      <div className="sm:col-span-2 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="font-black">{t("Dernières demandes", "Latest requests")}</div>
          <UsersRound className="h-5 w-5 text-[#5b7cfa]" />
        </div>
        <div className="mt-4 space-y-2">
          {[
            ["Atelier Horizon", t("Réservation", "Booking"), t("Nouveau", "New")],
            ["Villa Caraïbes", t("Demande de devis", "Quote request"), t("À traiter", "To handle")],
            ["Studio Créatif", t("Modification", "Change"), t("En cours", "In progress")],
          ].map(([name, type, status], index) => (
            <div
              key={name}
              className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-[#e2e7e4] px-4 py-3"
            >
              <div>
                <div className="text-xs font-black">{name}</div>
                <div className="mt-0.5 text-[11px] text-[#74807b]">{type}</div>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${index === 0 ? "bg-[#e5f7f4] text-[#167f74]" : index === 1 ? "bg-[#fff0ee] text-[#b94f45]" : "bg-[#edf0fb] text-[#516fe0]"}`}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#101a18] p-5 text-white shadow-sm">
        <div className="text-[11px] font-black uppercase tracking-wider text-white/60">
          {t("Aujourd’hui", "Today")}
        </div>
        <div className="mt-4 text-4xl font-black">4</div>
        <div className="mt-1 text-xs text-white/60">
          {t("actions à effectuer", "actions to take")}
        </div>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 rounded-full bg-[#5b7cfa]" />
        </div>
      </div>
    </div>
  );
}
