import { AlertCircle, ArrowRight, CircleCheck, LoaderCircle, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { whatsappLink } from "@/lib/contact-info";
import { WhatsAppIcon } from "@/components/site/WhatsApp";
import { envoyerDemande, numeroValide } from "@/lib/demandes";
import { trackSuccessfulLead } from "@/lib/google-ads";
import { useLangue, useT, type Langue } from "@/lib/langue";

type DemoRequest = {
  business: string;
  activity: string;
  phone: string;
  link: string;
  email: string;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error" | "phone";

const emptyRequest: DemoRequest = { business: "", activity: "", phone: "", link: "", email: "" };

function readSource(fallback: string) {
  const raw = new URLSearchParams(window.location.search).get("src") ?? "";
  const clean = raw
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 40);
  return clean || fallback;
}

function buildWhatsAppText(request: DemoRequest, langue: Langue) {
  if (langue === "en") {
    return [
      "Hello, I’d like a free demo.",
      request.business ? `My business: ${request.business}.` : "",
      request.activity ? `Business and town: ${request.activity}.` : "",
      request.link ? `My website or social page: ${request.link}.` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }
  return [
    "Bonjour, je voudrais une démo gratuite.",
    request.business ? `Mon commerce : ${request.business}.` : "",
    request.activity ? `Activité et ville : ${request.activity}.` : "",
    request.link ? `Mon site ou réseau : ${request.link}.` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function DemoRequestForm({ defaultSource = "site" }: { defaultSource?: string }) {
  const langue = useLangue();
  const t = useT();
  const [request, setRequest] = useState<DemoRequest>(emptyRequest);
  const [honeypot, setHoneypot] = useState("");
  const [source, setSource] = useState(defaultSource);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  // Tant que la page n’est pas prête, le bouton reste inactif : un envoi trop tôt partait
  // dans l’adresse de la page et se perdait.
  const [pret, setPret] = useState(false);

  useEffect(() => {
    setSource(readSource(defaultSource));
    setPret(true);
  }, [defaultSource]);

  const whatsappHref = useMemo(
    () => whatsappLink(buildWhatsAppText(request, langue)),
    [request, langue],
  );

  const update = (field: keyof DemoRequest, value: string) => {
    setRequest((current) => ({ ...current, [field]: value }));
    if (status === "error" || status === "phone") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!numeroValide(request.phone)) {
      setStatus("phone");
      return;
    }
    setStatus("submitting");

    // Un robot a rempli le champ caché : on ne garde rien, sans le lui dire.
    if (honeypot) {
      setStatus("success");
      return;
    }

    const envoyee = await envoyerDemande({
      formulaire: "demo",
      source,
      entreprise: request.business,
      telephone: request.phone,
      email: request.email,
      sujet: `Nouvelle demande de démo — ${request.business} — Gwada Web Studio`,
      details: {
        Commerce: request.business,
        "Activité et ville": request.activity,
        "WhatsApp ou téléphone": request.phone,
        "Site ou réseau": request.link || "Non renseigné",
        "E-mail": request.email || "Non renseigné",
        Source: source,
        ...(langue === "en" ? { Langue: "Anglais (version anglaise du site)" } : {}),
      },
    }).catch(() => false);

    if (!envoyee) {
      setStatus("error");
      return;
    }
    setStatus("success");
    trackSuccessfulLead({ form: "demo" });
    window.dispatchEvent(
      new CustomEvent("gws:lead", { detail: { need: "demo_gratuite", source } }),
    );
  };

  if (status === "success") {
    return (
      <div
        className="rounded-[1.75rem] border border-[#54d7c8]/35 bg-[#13211e] p-7 text-center shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:p-9"
        data-testid="demo-success"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#54d7c8] text-[#0d1715]">
          <CircleCheck className="h-7 w-7" />
        </span>
        <h2 className="mt-6 text-2xl font-black tracking-[-0.03em]">
          {t("Merci, c’est bien reçu.", "Thank you, it’s been received.")}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/60">
          {t(
            `Je regarde votre activité et je vous recontacte personnellement, sur WhatsApp ou par téléphone, au ${request.phone}. Pour aller plus vite, vous pouvez aussi m’envoyer votre logo et quelques photos sur WhatsApp.`,
            `I’ll look at your business and get back to you personally, on WhatsApp or by phone, at ${request.phone}. To speed things up, you can also send me your logo and a few photos on WhatsApp.`,
          )}
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-bold text-white/80 transition hover:border-white/35 hover:text-white"
          data-cta="demo-success-whatsapp"
        >
          <WhatsAppIcon /> {t("Continuer sur WhatsApp", "Continue on WhatsApp")}
        </a>
        <p className="mt-5 text-[13px] text-white/55">
          {t("Envie d’en parler de vive voix ?", "Rather talk it through?")}{" "}
          <Link
            to="/rendez-vous"
            search={{ src: "demo-merci" }}
            className="font-bold text-[#54d7c8] underline-offset-2 hover:underline"
            data-cta="demo-success-rendez-vous"
          >
            {t("Choisissez un créneau", "Pick a time")}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form
      id="demande"
      method="post"
      onSubmit={handleSubmit}
      className="scroll-mt-28 rounded-[1.75rem] border border-white/12 bg-[#13211e] p-5 shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:p-7"
      data-testid="demo-form"
    >
      <h2 className="text-xl font-black tracking-[-0.03em] sm:text-2xl">
        {t("Recevoir ma démo gratuite", "Get my free demo")}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/65">
        {t(
          "Le nom de votre commerce, votre activité et un numéro suffisent. Je m’occupe du reste.",
          "Your business name, what you do and a phone number are enough. I’ll take care of the rest.",
        )}
      </p>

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

      <div className="mt-5 grid gap-3.5">
        <Field label={t("Nom de votre commerce", "Your business name")} htmlFor="demo-business">
          <input
            id="demo-business"
            name="business"
            value={request.business}
            onChange={(event) => update("business", event.target.value)}
            placeholder={t("Ex. Le Ti Kaz", "e.g. Le Ti Kaz")}
            autoComplete="organization"
            required
            className="gws-input"
          />
        </Field>
        <Field
          label={t("Votre activité et votre ville", "Your business type and town")}
          htmlFor="demo-activity"
        >
          <input
            id="demo-activity"
            name="activity"
            value={request.activity}
            onChange={(event) => update("activity", event.target.value)}
            placeholder={t("Ex. traiteur à Sainte-Anne", "e.g. caterer in Sainte-Anne")}
            required
            className="gws-input"
          />
        </Field>
        <Field
          label={t("Votre WhatsApp ou téléphone", "Your WhatsApp or phone")}
          htmlFor="demo-phone"
        >
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            value={request.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder={t("Pour vous envoyer la démo", "To send you the demo")}
            autoComplete="tel"
            required
            className="gws-input"
          />
        </Field>
        <Field
          label={t(
            "Votre site, Instagram, Facebook ou fiche Google",
            "Your website, Instagram, Facebook or Google profile",
          )}
          htmlFor="demo-link"
          optional
        >
          <input
            id="demo-link"
            name="link"
            value={request.link}
            onChange={(event) => update("link", event.target.value)}
            placeholder={t("Un lien, si vous en avez un", "A link, if you have one")}
            autoComplete="url"
            className="gws-input"
          />
        </Field>
        <Field label={t("Votre e-mail", "Your email")} htmlFor="demo-email" optional>
          <input
            id="demo-email"
            name="email"
            type="email"
            value={request.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder={t("vous@entreprise.fr", "you@company.com")}
            autoComplete="email"
            className="gws-input"
          />
        </Field>
      </div>

      {status === "phone" && (
        <div
          className="mt-4 flex items-start gap-3 rounded-2xl border border-[#ff7c6c]/30 bg-[#ff7c6c]/10 p-4 text-sm text-white/72"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7c6c]" />
          <span>
            {t(
              "Ce numéro semble incomplet. Vérifiez-le pour que je puisse vous envoyer la démo.",
              "This number looks incomplete. Please check it so I can send you the demo.",
            )}
          </span>
        </div>
      )}

      {status === "error" && (
        <div
          className="mt-4 flex items-start gap-3 rounded-2xl border border-[#ff7c6c]/30 bg-[#ff7c6c]/10 p-4 text-sm text-white/72"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7c6c]" />
          <span>
            {t(
              "L’envoi n’a pas abouti. Réessayez, ou envoyez votre demande sur WhatsApp.",
              "Sending failed. Please try again, or send your request on WhatsApp.",
            )}
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={!pret || status === "submitting"}
        className="gws-button-primary mt-5 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-black disabled:cursor-wait disabled:opacity-70"
        data-cta="demo-submit"
      >
        {status === "submitting" ? (
          <>
            {t("Envoi en cours", "Sending")} <LoaderCircle className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            {t("Recevoir ma démo gratuite", "Get my free demo")} <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-bold text-white/75 transition hover:border-white/35 hover:text-white"
        data-cta="demo-whatsapp"
      >
        <WhatsAppIcon /> {t("Plutôt sur WhatsApp", "Use WhatsApp instead")}
      </a>

      <p className="mt-3 text-center text-xs text-white/60">
        {t("Vous préférez en parler de vive voix ?", "Rather talk it through?")}{" "}
        <Link
          to="/rendez-vous"
          search={{ src: "demo" }}
          className="font-bold text-[#54d7c8] underline-offset-2 hover:underline"
          data-cta="demo-rendez-vous"
        >
          {t("Réserver un appel ou une visio", "Book a call or a video call")}
        </Link>
      </p>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/60">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>
          {t(
            "Vos informations servent uniquement à préparer votre démonstration et à vous répondre.",
            "Your details are only used to prepare your demo and to reply to you.",
          )}{" "}
          <Link to="/confidentialite" className="underline underline-offset-2 hover:text-white">
            {t("Confidentialité", "Privacy")}
          </Link>
        </span>
      </p>

      <p className="sr-only" aria-live="polite">
        {status === "submitting"
          ? t("Envoi de votre demande en cours.", "Sending your request.")
          : ""}
        {status === "error"
          ? t("L’envoi de votre demande a échoué.", "Your request failed to send.")
          : ""}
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
  children: ReactNode;
}) {
  const t = useT();
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 flex items-center justify-between gap-3 text-xs font-bold text-white/72">
        {label}
        {optional && (
          <span className="text-[11px] font-black uppercase tracking-wider text-white/60">
            {t("Facultatif", "Optional")}
          </span>
        )}
      </span>
      {children}
    </label>
  );
}
