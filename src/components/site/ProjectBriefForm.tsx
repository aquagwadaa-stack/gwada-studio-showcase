import {
  AlertCircle,
  ArrowRight,
  Check,
  CircleCheck,
  ClipboardCheck,
  LoaderCircle,
  Mail,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import { contactInfo } from "@/lib/contact-info";
import { envoyerDemande, numeroValide } from "@/lib/demandes";
import { trackSuccessfulLead } from "@/lib/google-ads";

const needs = [
  "Obtenir plus de demandes",
  "Gérer des réservations",
  "Encaisser un acompte ou un paiement",
  "Présenter un catalogue ou prendre des commandes",
  "Créer un espace client ou une administration",
  "Mettre en place une carte NFC pour les avis Google",
  "Refondre un site existant",
  "Louer un site plutôt que l’acheter",
  "Je ne sais pas encore",
];

type Brief = {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  need: string;
  details: string;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const emptyBrief: Brief = {
  name: "",
  business: "",
  email: "",
  phone: "",
  website: "",
  need: needs[0],
  details: "",
};

function buildMessage(brief: Brief) {
  return [
    "Bonjour,",
    "",
    `Je m'appelle ${brief.name}.`,
    `Mon activité / entreprise : ${brief.business}.`,
    `Mon besoin principal : ${brief.need}.`,
    brief.website ? `Mon site ou réseau actuel : ${brief.website}.` : "",
    brief.details ? `Ce que j'aimerais améliorer : ${brief.details}` : "",
    `Mon WhatsApp ou téléphone : ${brief.phone}.`,
    brief.email ? `Mon e-mail : ${brief.email}.` : "",
    "",
    "Je souhaite avoir une première orientation pour mon projet.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function ProjectBriefForm() {
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [numeroIncomplet, setNumeroIncomplet] = useState(false);
  // Bouton inactif tant que la page n’est pas prête (un envoi trop tôt se perdait).
  const [pret, setPret] = useState(false);
  useEffect(() => setPret(true), []);

  const message = useMemo(() => buildMessage(brief), [brief]);
  const mailto = useMemo(
    () =>
      `mailto:${contactInfo.email}?subject=${encodeURIComponent(`Projet${brief.business ? ` — ${brief.business}` : ""} — Gwada Web Studio`)}&body=${encodeURIComponent(message)}`,
    [brief.business, message],
  );

  const update = (field: keyof Brief, value: string) => {
    setBrief((current) => ({ ...current, [field]: value }));
    setCopied(false);
    if (field === "phone") setNumeroIncomplet(false);
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!numeroValide(brief.phone)) {
      setNumeroIncomplet(true);
      return;
    }
    setStatus("submitting");

    // Un robot a rempli le champ caché : on ne garde rien, sans le lui dire.
    if (honeypot) {
      setStatus("success");
      return;
    }

    const envoyee = await envoyerDemande({
      formulaire: "contact",
      source: "contact",
      entreprise: brief.business,
      telephone: brief.phone,
      email: brief.email,
      sujet: `Nouvelle demande — ${brief.business} — Gwada Web Studio`,
      details: {
        Prénom: brief.name,
        "Entreprise / activité": brief.business,
        "E-mail": brief.email || "Non renseigné",
        Téléphone: brief.phone,
        "Besoin principal": brief.need,
        "Site ou réseau actuel": brief.website || "Non renseigné",
        "Détails du projet": brief.details || "Non renseigné",
      },
    }).catch(() => false);

    if (!envoyee) {
      setStatus("error");
      return;
    }
    setStatus("success");
    trackSuccessfulLead({ form: "contact" });
    window.dispatchEvent(
      new CustomEvent("gws:lead", {
        detail: { need: brief.need, source: "contact_form" },
      }),
    );
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(`${message}\n\nÀ envoyer à ${contactInfo.email}`);
      setCopied(true);
    } catch {
      // Copie refusée par le navigateur : l’e-mail et WhatsApp restent disponibles.
      setCopied(false);
    }
  };

  const resetForm = () => {
    setBrief(emptyBrief);
    setHoneypot("");
    setCopied(false);
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div
        className="grid min-h-[650px] place-items-center rounded-[2rem] border border-[#54d7c8]/35 bg-[#13211e] p-7 text-center shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:p-10"
        data-testid="project-brief-success"
      >
        <div className="max-w-md">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#54d7c8] text-[#0d1715]">
            <CircleCheck className="h-8 w-8" />
          </span>
          <div className="mt-7 text-[10px] font-black uppercase tracking-[0.18em] text-[#54d7c8]">
            Demande transmise
          </div>
          <h3 className="mt-3 text-3xl font-black tracking-[-0.04em]">
            Merci {brief.name}, j’ai bien reçu votre projet.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            Je regarde votre activité et votre besoin, puis je vous recontacte personnellement, sur
            WhatsApp ou par téléphone, au {brief.phone}.
          </p>
          <p className="mt-4 text-[13px] text-white/55">
            Envie d’en parler de vive voix ?{" "}
            <Link
              to="/rendez-vous"
              search={{ src: "contact-merci" }}
              className="font-bold text-[#54d7c8] underline-offset-2 hover:underline"
              data-cta="contact-success-rendez-vous"
            >
              Choisissez un créneau
            </Link>
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-bold text-white/70 transition hover:border-white/35 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" /> Envoyer une autre demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-white/12 bg-[#13211e] p-5 shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:p-7"
      data-testid="project-brief-form"
    >
      <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-5">
        <div>
          <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#54d7c8]">
            Demande express
          </div>
          <h3 className="mt-2 text-2xl font-black tracking-[-0.035em]">Donnez-moi le contexte.</h3>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#54d7c8] text-[#0d1715]">
          <Send className="h-5 w-5" />
        </span>
      </div>

      <input
        type="text"
        name="company_website"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Votre prénom" htmlFor="brief-name">
          <input
            id="brief-name"
            name="name"
            value={brief.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Ex. Marie"
            autoComplete="name"
            required
            className="gws-input"
          />
        </Field>
        <Field label="Votre activité" htmlFor="brief-business">
          <input
            id="brief-business"
            name="business"
            value={brief.business}
            onChange={(event) => update("business", event.target.value)}
            placeholder="Ex. restaurant, cabinet…"
            autoComplete="organization"
            required
            className="gws-input"
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Votre besoin principal" htmlFor="brief-need">
          <select
            id="brief-need"
            name="need"
            value={brief.need}
            onChange={(event) => update("need", event.target.value)}
            className="gws-input"
          >
            {needs.map((need) => (
              <option key={need} value={need}>
                {need}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Votre e-mail" htmlFor="brief-email" optional>
          <input
            id="brief-email"
            name="email"
            type="email"
            value={brief.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="vous@entreprise.fr"
            autoComplete="email"
            className="gws-input"
          />
        </Field>
        <Field label="Votre WhatsApp ou téléphone" htmlFor="brief-phone">
          <input
            id="brief-phone"
            name="phone"
            type="tel"
            value={brief.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="Pour vous répondre"
            autoComplete="tel"
            required
            aria-invalid={numeroIncomplet}
            aria-describedby={numeroIncomplet ? "brief-phone-erreur" : undefined}
            className="gws-input"
          />
          {numeroIncomplet && (
            <span
              id="brief-phone-erreur"
              role="alert"
              className="mt-1.5 block text-xs font-semibold text-[#ff9c8f]"
            >
              Ce numéro semble incomplet.
            </span>
          )}
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Site ou réseau actuel" htmlFor="brief-website" optional>
          <input
            id="brief-website"
            name="website"
            value={brief.website}
            onChange={(event) => update("website", event.target.value)}
            placeholder="Lien Instagram, Facebook, site…"
            autoComplete="url"
            className="gws-input"
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Qu’aimeriez-vous améliorer ?" htmlFor="brief-details" optional>
          <textarea
            id="brief-details"
            name="details"
            value={brief.details}
            onChange={(event) => update("details", event.target.value)}
            placeholder="Quelques phrases suffisent."
            rows={4}
            className="gws-input resize-none"
          />
        </Field>
      </div>

      {status === "error" && (
        <div
          className="mt-5 flex items-start gap-3 rounded-2xl border border-[#ff7c6c]/30 bg-[#ff7c6c]/10 p-4 text-sm text-white/72"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7c6c]" />
          <span>
            L’envoi n’a pas abouti. Vous pouvez réessayer ou utiliser l’e-mail direct ci-dessous.
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={!pret || status === "submitting"}
        className="gws-button-primary mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-7 text-sm font-black uppercase tracking-[0.08em] disabled:cursor-wait disabled:opacity-70"
        data-cta="brief-submit"
      >
        {status === "submitting" ? (
          <>
            Envoi en cours <LoaderCircle className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Envoyer ma demande <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <button
        type="button"
        onClick={copyRequest}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-bold text-white/70 transition hover:border-white/35 hover:text-white"
        data-cta="brief-copy"
      >
        {copied ? (
          <Check className="h-4 w-4 text-[#54d7c8]" />
        ) : (
          <ClipboardCheck className="h-4 w-4" />
        )}
        {copied ? "Demande copiée" : "Copier la demande"}
      </button>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/60">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Vos informations sont utilisées uniquement pour répondre à votre demande.
      </p>

      {status === "error" && (
        <a
          href={mailto}
          className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#54d7c8]"
        >
          <Mail className="h-3.5 w-3.5" /> Écrire directement à {contactInfo.email}
        </a>
      )}

      <p className="sr-only" aria-live="polite">
        {status === "submitting" ? "Envoi de votre demande en cours." : ""}
        {status === "error" ? "L’envoi de votre demande a échoué." : ""}
        {copied ? "Votre demande a été copiée." : ""}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  optional = false,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 flex items-center justify-between gap-3 text-xs font-bold text-white/72">
        {label}
        {optional && (
          <span className="text-[11px] font-black uppercase tracking-wider text-white/60">
            Facultatif
          </span>
        )}
      </span>
      {children}
    </label>
  );
}
