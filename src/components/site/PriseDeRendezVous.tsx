import {
  AlertCircle,
  ArrowRight,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Download,
  LoaderCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Video,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { WhatsAppIcon } from "@/components/site/WhatsApp";
import { contactInfo, whatsappLink } from "@/lib/contact-info";
import { numeroValide } from "@/lib/demandes";
import { trackSuccessfulLead } from "@/lib/google-ads";
import {
  ErreurRdv,
  FUSEAU_STUDIO,
  chargerCreneaux,
  cleJour,
  dureeMinutes,
  formatHeure,
  formatJour,
  formatJourCourt,
  fuseauVisiteur,
  lienGoogleAgenda,
  memeHeure,
  morceauxJour,
  nomVille,
  reserver,
  telechargerIcs,
  type Creneau,
  type DemandeRdv,
  type EvenementAgenda,
  type Langue,
  type ModeRdv,
  type Reservation,
} from "@/lib/rendez-vous";

/** Sujets proposés : le libellé français est celui enregistré et lu dans l'admin. */
const sujets = [
  { fr: "Parler de mon projet", en: "Discuss my project" },
  { fr: "Ma démo gratuite", en: "My free demo" },
  { fr: "Un devis", en: "A quote" },
  { fr: "Un partenariat", en: "A partnership" },
  { fr: "Autre chose", en: "Something else" },
] as const;

const textes = {
  fr: {
    titre: (minutes: number | null) =>
      minutes ? `Réserver un échange de ${minutes} min` : "Réserver un échange",
    intro: "Gratuit et sans engagement. Choisissez le format, puis le moment.",
    etapeFormat: "Comment voulez-vous échanger ?",
    visio: "Visio Zoom",
    visioDetail: "Écran partagé",
    appel: "Appel",
    appelDetail: "Je vous appelle",
    etapeMoment: "Choisissez un moment",
    heuresAffichees: "Heures affichées",
    guadeloupe: "Guadeloupe",
    chargement: "Chargement des disponibilités",
    erreurChargement: "Les disponibilités n’ont pas pu se charger.",
    reessayer: "Réessayer",
    aucunCreneau:
      "Plus aucun créneau libre pour le moment. Écrivez-moi : je vous propose un moment.",
    joursPrecedents: "Jours précédents",
    joursSuivants: "Jours suivants",
    choixJour: "Jour du rendez-vous",
    choixHeure: "Heure du rendez-vous",
    autreHeure: (heure: string, lieu: string) => `soit ${heure} ${lieu}`,
    legende: (lieu: string) => `Sous chaque heure : l’heure ${lieu}.`,
    enGuadeloupe: "en Guadeloupe",
    chezVous: (ville: string) => `à ${ville}`,
    etapeCoordonnees: "Vos coordonnées",
    changer: "Changer",
    nom: "Votre nom",
    entreprise: "Entreprise ou activité",
    email: "Votre e-mail",
    emailAideVisio: "Pour vous envoyer le lien Zoom",
    telephone: "Votre téléphone ou WhatsApp",
    telephoneAideAppel: "Je vous appelle à ce numéro",
    telephoneAideVisio: "En cas d’imprévu",
    sujet: "Le sujet",
    message: "Un mot sur votre projet",
    messageExemple: "Votre activité, ce que vous aimeriez, vos questions…",
    facultatif: "Facultatif",
    confirmer: "Confirmer le rendez-vous",
    envoi: "Réservation en cours",
    choisirAvant: "Choisissez d’abord un moment ci-dessus.",
    manqueNom: "Indiquez votre nom.",
    manqueEmail: "Indiquez votre e-mail pour recevoir le lien Zoom.",
    emailInvalide: "Cet e-mail semble incomplet.",
    manqueTelephone: "Indiquez votre numéro pour que je puisse vous appeler.",
    telephoneInvalide: "Ce numéro semble incomplet.",
    creneauPris: "Ce créneau vient d’être pris. Choisissez-en un autre.",
    limitePersonne:
      "Vous avez déjà deux rendez-vous à venir. Écrivez-moi sur WhatsApp pour en changer.",
    erreurGenerale: "La réservation n’a pas abouti. Réessayez, ou écrivez-moi sur WhatsApp.",
    confidentialite: "Vos informations servent uniquement à préparer cet échange.",
    confidentialiteLien: "Confidentialité",
    reserve: "C’est réservé.",
    leJour: (jour: string, heure: string) => `${jour} à ${heure}`,
    heureDe: (ville: string) => `heure de ${ville}`,
    minutes: (n: number) => `${n} min`,
    rejoindre: "Rejoindre la visio Zoom",
    lienPlusTard: (email: string) => `Je vous envoie le lien Zoom à ${email} avant le rendez-vous.`,
    jeVousAppelle: (numero: string) => `Je vous appelle au ${numero} à l’heure prévue.`,
    noterAgenda: "Notez-le dans votre agenda :",
    googleAgenda: "Google Agenda",
    autreAgenda: "Apple, Outlook (.ics)",
    empechement: "Un empêchement ?",
    prevenir: "Prévenez-moi sur WhatsApp",
    ouEmail: "ou par e-mail",
    messageEmpechement: (quand: string) =>
      `Bonjour, j’ai un rendez-vous avec vous le ${quand} et j’ai un empêchement.`,
    titreAgenda: (mode: ModeRdv) =>
      mode === "visio"
        ? "Rendez-vous Gwada Web Studio (visio Zoom)"
        : "Rendez-vous Gwada Web Studio (appel)",
    descriptionAgenda: (sujet: string, suite: string) =>
      [
        "Échange avec Louis, de Gwada Web Studio.",
        `Sujet : ${sujet}`,
        suite,
        `Un empêchement ? WhatsApp ${contactInfo.phone} ou ${contactInfo.email}`,
      ].join("\n"),
    lieuVisioPlusTard: "Visio Zoom (lien envoyé par e-mail)",
    lieuAppel: (numero: string) => `Appel téléphonique au ${numero}`,
    lienDansAgenda: (lien: string) => `Lien Zoom : ${lien}`,
  },
  en: {
    titre: (minutes: number | null) => (minutes ? `Book a ${minutes}-minute call` : "Book a call"),
    intro: "Free, no strings attached. Pick a format, then a time.",
    etapeFormat: "How would you like to talk?",
    visio: "Zoom call",
    visioDetail: "Screen sharing",
    appel: "Phone call",
    appelDetail: "I’ll call you",
    etapeMoment: "Pick a time",
    heuresAffichees: "Times shown in",
    guadeloupe: "Guadeloupe",
    chargement: "Loading availability",
    erreurChargement: "Availability could not be loaded.",
    reessayer: "Try again",
    aucunCreneau: "No free slot right now. Message me and I’ll suggest a time.",
    joursPrecedents: "Previous days",
    joursSuivants: "Next days",
    choixJour: "Day",
    choixHeure: "Time",
    autreHeure: (heure: string, lieu: string) => `that’s ${heure} ${lieu}`,
    legende: (lieu: string) => `Below each time: the time ${lieu}.`,
    enGuadeloupe: "in Guadeloupe",
    chezVous: (ville: string) => `in ${ville}`,
    etapeCoordonnees: "Your details",
    changer: "Change",
    nom: "Your name",
    entreprise: "Company",
    email: "Your email",
    emailAideVisio: "To send you the Zoom link",
    telephone: "Your phone or WhatsApp",
    telephoneAideAppel: "I’ll call you on this number",
    telephoneAideVisio: "In case something comes up",
    sujet: "Topic",
    message: "A few words about your project",
    messageExemple: "Your business, what you have in mind, your questions…",
    facultatif: "Optional",
    confirmer: "Confirm the booking",
    envoi: "Booking",
    choisirAvant: "First pick a time above.",
    manqueNom: "Please enter your name.",
    manqueEmail: "Please enter your email to receive the Zoom link.",
    emailInvalide: "This email looks incomplete.",
    manqueTelephone: "Please enter your number so I can call you.",
    telephoneInvalide: "This number looks incomplete.",
    creneauPris: "This slot was just taken. Please pick another one.",
    limitePersonne: "You already have two upcoming bookings. Message me on WhatsApp to change one.",
    erreurGenerale: "The booking did not go through. Please try again, or message me on WhatsApp.",
    confidentialite: "Your details are only used to prepare this call.",
    confidentialiteLien: "Privacy",
    reserve: "You’re booked.",
    leJour: (jour: string, heure: string) => `${jour} at ${heure}`,
    heureDe: (ville: string) => `${ville} time`,
    minutes: (n: number) => `${n} min`,
    rejoindre: "Join the Zoom call",
    lienPlusTard: (email: string) => `I’ll send the Zoom link to ${email} before the call.`,
    jeVousAppelle: (numero: string) => `I’ll call you on ${numero} at the scheduled time.`,
    noterAgenda: "Add it to your calendar:",
    googleAgenda: "Google Calendar",
    autreAgenda: "Apple, Outlook (.ics)",
    empechement: "Can’t make it?",
    prevenir: "Let me know on WhatsApp",
    ouEmail: "or by email",
    messageEmpechement: (quand: string) =>
      `Hello, I have a call with you on ${quand} and I can’t make it.`,
    titreAgenda: (mode: ModeRdv) =>
      mode === "visio" ? "Call with Gwada Web Studio (Zoom)" : "Call with Gwada Web Studio (phone)",
    descriptionAgenda: (sujet: string, suite: string) =>
      [
        "Call with Louis, from Gwada Web Studio.",
        `Topic: ${sujet}`,
        suite,
        `Can’t make it? WhatsApp ${contactInfo.phoneHref} or ${contactInfo.email}`,
      ].join("\n"),
    lieuVisioPlusTard: "Zoom (link sent by email)",
    lieuAppel: (numero: string) => `Phone call on ${numero}`,
    lienDansAgenda: (lien: string) => `Zoom link: ${lien}`,
  },
} as const;

type Textes = (typeof textes)[Langue];

type Infos = {
  nom: string;
  entreprise: string;
  email: string;
  telephone: string;
  sujet: number;
  message: string;
};

type Jour = { cle: string; date: Date; creneaux: Creneau[] };

const emailValide = (email: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());

/** « lundi 7 décembre » → « Lundi 7 décembre » (sans toucher au mois). */
const majuscule = (texte: string) => texte.charAt(0).toUpperCase() + texte.slice(1);

/** « en Guadeloupe » ou « à Paris », selon le fuseau. */
function lieuDe(fuseau: string, t: Textes) {
  return fuseau === FUSEAU_STUDIO ? t.enGuadeloupe : t.chezVous(nomVille(fuseau));
}

/** « +1 » si l'autre heure tombe le lendemain, « −1 » si c'est la veille. */
function ecartJour(date: Date, fuseauBase: string, fuseauAutre: string) {
  const base = cleJour(date, fuseauBase);
  const autre = cleJour(date, fuseauAutre);
  if (autre === base) return "";
  return autre > base ? " +1" : " −1";
}

function lireSource() {
  const brute = new URLSearchParams(window.location.search).get("src") ?? "";
  return (
    brute
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .slice(0, 40) || "site"
  );
}

function sujetParDefaut(source: string) {
  if (source === "lovable" || source.startsWith("partenaire")) return 3;
  if (source.startsWith("demo")) return 1;
  return 0;
}

export function PriseDeRendezVous({ langue }: { langue: Langue }) {
  const t: Textes = textes[langue];
  const [mode, setMode] = useState<ModeRdv>("visio");
  const [creneaux, setCreneaux] = useState<Creneau[] | null>(null);
  const [erreurChargement, setErreurChargement] = useState(false);
  const [fuseau, setFuseau] = useState(FUSEAU_STUDIO);
  const [enHeureStudio, setEnHeureStudio] = useState(false);
  const [jourChoisi, setJourChoisi] = useState<string | null>(null);
  const [choix, setChoix] = useState<Creneau | null>(null);
  const [infos, setInfos] = useState<Infos>({
    nom: "",
    entreprise: "",
    email: "",
    telephone: "",
    sujet: 0,
    message: "",
  });
  const [piege, setPiege] = useState("");
  const [source, setSource] = useState("site");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    reservation: Reservation;
    demande: DemandeRdv;
  } | null>(null);
  const formulaire = useRef<HTMLFieldSetElement>(null);
  const bandeau = useRef<HTMLDivElement>(null);

  const charger = useCallback(async () => {
    setErreurChargement(false);
    setCreneaux(null);
    try {
      setCreneaux(await chargerCreneaux());
    } catch {
      setErreurChargement(true);
      setCreneaux([]);
    }
  }, []);

  useEffect(() => {
    setFuseau(fuseauVisiteur());
    const origine = lireSource();
    setSource(origine);
    setInfos((actuelles) => ({ ...actuelles, sujet: sujetParDefaut(origine) }));
    void charger();
  }, [charger]);

  // Le visiteur voit ses propres heures ; s'il est ailleurs qu'aux Antilles, il peut basculer.
  const decale = useMemo(
    () =>
      Boolean(creneaux?.length && !memeHeure(new Date(creneaux[0].debut), fuseau, FUSEAU_STUDIO)),
    [creneaux, fuseau],
  );
  const fuseauAffiche = decale && !enHeureStudio ? fuseau : FUSEAU_STUDIO;
  const fuseauAutre = fuseauAffiche === FUSEAU_STUDIO ? fuseau : FUSEAU_STUDIO;
  const lieuAutre = lieuDe(fuseauAutre, t);

  const jours = useMemo<Jour[]>(() => {
    const liste: Jour[] = [];
    for (const creneau of creneaux ?? []) {
      const date = new Date(creneau.debut);
      const cle = cleJour(date, fuseauAffiche);
      const dernier = liste[liste.length - 1];
      if (dernier?.cle === cle) dernier.creneaux.push(creneau);
      else liste.push({ cle, date, creneaux: [creneau] });
    }
    return liste;
  }, [creneaux, fuseauAffiche]);

  useEffect(() => {
    if (!jours.length) return;
    if (!jourChoisi || !jours.some((jour) => jour.cle === jourChoisi)) {
      setJourChoisi(jours[0].cle);
    }
  }, [jours, jourChoisi]);

  const jourActif = jours.find((jour) => jour.cle === jourChoisi) ?? jours[0];
  const minutes = creneaux?.length
    ? dureeMinutes(new Date(creneaux[0].debut), new Date(creneaux[0].fin))
    : null;
  // Sans aucun créneau, le formulaire n'a pas de sens : on propose WhatsApp à la place.
  const reservable = creneaux === null || jours.length > 0;

  const choisir = (creneau: Creneau) => {
    setChoix(creneau);
    setErreur(null);
    // Sur téléphone, le formulaire est plus bas : on l'amène à l'écran.
    window.requestAnimationFrame(() => {
      const zone = formulaire.current;
      if (!zone) return;
      const haut = zone.getBoundingClientRect().top;
      if (haut > window.innerHeight * 0.6) {
        const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        zone.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "start" });
      }
    });
  };

  const defiler = (sens: 1 | -1) => {
    const zone = bandeau.current;
    if (zone) zone.scrollBy({ left: sens * zone.clientWidth * 0.8, behavior: "smooth" });
  };

  const changer = (champ: keyof Infos, valeur: string | number) => {
    setInfos((actuelles) => ({ ...actuelles, [champ]: valeur }));
    if (erreur) setErreur(null);
  };

  const verifier = () => {
    if (!infos.nom.trim()) return t.manqueNom;
    if (mode === "visio" && !infos.email.trim()) return t.manqueEmail;
    if (infos.email.trim() && !emailValide(infos.email)) return t.emailInvalide;
    if (mode === "telephone" && !infos.telephone.trim()) return t.manqueTelephone;
    if (infos.telephone.trim() && !numeroValide(infos.telephone)) return t.telephoneInvalide;
    return null;
  };

  const traduire = (code: string) => {
    switch (code) {
      case "rdv_creneau_indisponible":
        return t.creneauPris;
      case "rdv_limite_personne":
        return t.limitePersonne;
      case "rdv_nom_manquant":
        return t.manqueNom;
      case "rdv_email_manquant":
        return t.manqueEmail;
      case "rdv_email_invalide":
        return t.emailInvalide;
      case "rdv_telephone_manquant":
        return t.manqueTelephone;
      case "rdv_telephone_invalide":
        return t.telephoneInvalide;
      default:
        return t.erreurGenerale;
    }
  };

  const envoyer = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (envoi) return;
    if (!choix) {
      setErreur(t.choisirAvant);
      return;
    }
    const probleme = verifier();
    if (probleme) {
      setErreur(probleme);
      return;
    }
    // Un robot a rempli le champ caché : on ne réserve rien.
    if (piege) return;

    setEnvoi(true);
    setErreur(null);
    const demande: DemandeRdv = {
      creneau: choix,
      mode,
      objet: sujets[infos.sujet]?.fr ?? sujets[0].fr,
      nom: infos.nom,
      entreprise: infos.entreprise,
      email: infos.email,
      telephone: infos.telephone,
      message: infos.message,
      fuseau,
      langue,
      source,
    };
    try {
      const reservation = await reserver(demande);
      setConfirmation({ reservation, demande });
      trackSuccessfulLead({ form: "contact" });
      window.dispatchEvent(
        new CustomEvent("gws:lead", { detail: { need: "rendez_vous", source } }),
      );
    } catch (probleme) {
      const code = probleme instanceof ErreurRdv ? probleme.code : "rdv_service";
      setErreur(traduire(code));
      if (code === "rdv_creneau_indisponible") {
        setChoix(null);
        void charger();
      }
    } finally {
      setEnvoi(false);
    }
  };

  if (confirmation) {
    return (
      <Confirmation
        t={t}
        langue={langue}
        fuseau={fuseau}
        reservation={confirmation.reservation}
        demande={confirmation.demande}
      />
    );
  }

  const whatsappAide = whatsappLink(
    langue === "en"
      ? "Hello, I’d like to book a call with you. "
      : "Bonjour, j’aimerais prendre rendez-vous avec vous. ",
  );

  return (
    <section
      id="reservation"
      aria-labelledby="reservation-titre"
      className="min-w-0 scroll-mt-24 rounded-[1.5rem] border border-white/12 bg-[#13211e] p-4 shadow-[0_28px_80px_rgba(0,0,0,.28)] sm:p-6"
      data-testid="rdv-widget"
    >
      <h2 id="reservation-titre" className="text-lg font-black tracking-[-0.03em] sm:text-xl">
        {t.titre(minutes)}
      </h2>
      <p className="mt-1 text-[13px] leading-relaxed text-white/60">{t.intro}</p>

      <form onSubmit={envoyer} noValidate className="mt-4 grid gap-5">
        <input
          type="text"
          name="company_website"
          value={piege}
          onChange={(event) => setPiege(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <fieldset className="min-w-0">
          <Etape numero={1}>{t.etapeFormat}</Etape>
          <div
            role="radiogroup"
            aria-label={t.etapeFormat}
            className="mt-2.5 grid grid-cols-2 gap-2"
          >
            {(
              [
                ["visio", Video, t.visio, t.visioDetail],
                ["telephone", Phone, t.appel, t.appelDetail],
              ] as const
            ).map(([valeur, Icone, libelle, detail]) => {
              const actif = mode === valeur;
              return (
                <button
                  key={valeur}
                  type="button"
                  role="radio"
                  aria-checked={actif}
                  onClick={() => {
                    setMode(valeur);
                    if (erreur) setErreur(null);
                  }}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                    actif
                      ? "border-[#54d7c8] bg-[#54d7c8]/12 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25"
                  }`}
                  data-testid={`rdv-mode-${valeur}`}
                >
                  <Icone
                    className={`h-4 w-4 shrink-0 ${actif ? "text-[#54d7c8]" : "text-white/45"}`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-extrabold">{libelle}</span>
                    <span className="block truncate text-[11px] text-white/50">{detail}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <Etape numero={2}>{t.etapeMoment}</Etape>
          {decale && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-white/50">
              <span>{t.heuresAffichees}</span>
              <div className="flex rounded-full bg-white/[0.06] p-0.5">
                {[
                  { studio: false, libelle: nomVille(fuseau) },
                  { studio: true, libelle: t.guadeloupe },
                ].map((option) => (
                  <button
                    key={option.libelle}
                    type="button"
                    aria-pressed={enHeureStudio === option.studio}
                    onClick={() => setEnHeureStudio(option.studio)}
                    className={`rounded-full px-2.5 py-1 font-bold transition ${
                      enHeureStudio === option.studio
                        ? "bg-white text-[#0d1715]"
                        : "text-white/65 hover:text-white"
                    }`}
                    data-testid="rdv-fuseau"
                  >
                    {option.libelle}
                  </button>
                ))}
              </div>
              <span className="basis-full text-white/45" data-testid="rdv-legende">
                {t.legende(lieuAutre)}
              </span>
            </div>
          )}

          {creneaux === null && (
            <div className="mt-3" aria-live="polite">
              <p className="sr-only">{t.chargement}</p>
              <div className="flex gap-2 overflow-hidden" aria-hidden="true">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    key={index}
                    className="h-[66px] w-[58px] shrink-0 animate-pulse rounded-xl bg-white/[0.06]"
                  />
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4" aria-hidden="true">
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="h-10 animate-pulse rounded-xl bg-white/[0.06]" />
                ))}
              </div>
            </div>
          )}

          {creneaux !== null && jours.length === 0 && (
            <div
              className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[13px] text-white/70"
              role="status"
            >
              <p>{erreurChargement ? t.erreurChargement : t.aucunCreneau}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {erreurChargement && (
                  <button
                    type="button"
                    onClick={() => void charger()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> {t.reessayer}
                  </button>
                )}
                <a
                  href={whatsappAide}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#54d7c8] px-3.5 py-2 text-xs font-black text-[#0d1715]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>
            </div>
          )}

          {jours.length > 0 && jourActif && (
            <>
              <div className="relative mt-3">
                <div
                  ref={bandeau}
                  role="radiogroup"
                  aria-label={t.choixJour}
                  className="flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:mx-9 [&::-webkit-scrollbar]:hidden"
                >
                  {jours.map((jour) => {
                    const actif = jour.cle === jourActif.cle;
                    const morceaux = morceauxJour(jour.date, fuseauAffiche, langue);
                    return (
                      <button
                        key={jour.cle}
                        type="button"
                        role="radio"
                        aria-checked={actif}
                        aria-label={formatJour(jour.date, fuseauAffiche, langue)}
                        onClick={() => {
                          setJourChoisi(jour.cle);
                          setChoix(null);
                        }}
                        className={`flex w-[58px] shrink-0 snap-start flex-col items-center rounded-xl border py-2 transition ${
                          actif
                            ? "border-[#54d7c8] bg-[#54d7c8] text-[#0d1715]"
                            : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25"
                        }`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wide opacity-75">
                          {morceaux.semaine.replace(".", "")}
                        </span>
                        <span className="text-lg font-black leading-tight">{morceaux.jour}</span>
                        <span className="text-[10px] font-semibold opacity-75">
                          {morceaux.mois.replace(".", "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => defiler(-1)}
                  aria-label={t.joursPrecedents}
                  className="absolute left-0 top-1/2 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/[0.07] text-white/70 transition hover:bg-white/15 hover:text-white sm:grid"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => defiler(1)}
                  aria-label={t.joursSuivants}
                  className="absolute right-0 top-1/2 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/[0.07] text-white/70 transition hover:bg-white/15 hover:text-white sm:grid"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 text-xs font-bold text-white/70">
                {majuscule(formatJour(jourActif.date, fuseauAffiche, langue))}
              </p>
              <div
                role="radiogroup"
                aria-label={t.choixHeure}
                className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4"
              >
                {jourActif.creneaux.map((creneau) => {
                  const date = new Date(creneau.debut);
                  const actif = choix?.debut === creneau.debut;
                  const heure = formatHeure(date, fuseauAffiche, langue);
                  const autre = decale
                    ? `${formatHeure(date, fuseauAutre, langue)}${ecartJour(date, fuseauAffiche, fuseauAutre)}`
                    : null;
                  // Pour les lecteurs d'écran, le jour en toutes lettres plutôt que « +1 ».
                  const autreLu =
                    decale && cleJour(date, fuseauAutre) !== cleJour(date, fuseauAffiche)
                      ? `${formatJourCourt(date, fuseauAutre, langue)}, ${formatHeure(date, fuseauAutre, langue)}`
                      : autre;
                  return (
                    <button
                      key={creneau.debut}
                      type="button"
                      role="radio"
                      aria-checked={actif}
                      aria-label={
                        autreLu ? `${heure}, ${t.autreHeure(autreLu, lieuAutre)}` : undefined
                      }
                      onClick={() => choisir(creneau)}
                      className={`min-h-10 rounded-xl border py-1.5 text-sm font-extrabold leading-tight tabular-nums transition ${
                        actif
                          ? "border-[#54d7c8] bg-[#54d7c8] text-[#0d1715]"
                          : "border-white/12 bg-white/[0.03] text-white/85 hover:border-[#54d7c8]/60"
                      }`}
                      data-testid="rdv-heure"
                    >
                      <span className="block">{heure}</span>
                      {autre && (
                        <span
                          className="block text-[10px] font-semibold opacity-60"
                          aria-hidden="true"
                          data-testid="rdv-heure-autre"
                        >
                          {autre}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </fieldset>

        {reservable && (
          <>
            <fieldset ref={formulaire} className="min-w-0 scroll-mt-24" disabled={envoi}>
              <Etape numero={3}>{t.etapeCoordonnees}</Etape>

              {!choix && (
                <p className="mt-2 text-[12px] text-white/45" data-testid="rdv-attente">
                  {t.choisirAvant}
                </p>
              )}

              {choix && (
                <>
                  <RecapCreneau
                    creneau={choix}
                    fuseau={fuseauAffiche}
                    fuseauAutre={decale ? fuseauAutre : null}
                    langue={langue}
                    t={t}
                    onChanger={() => setChoix(null)}
                  />

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <Champ libelle={t.nom} id="rdv-nom">
                      <input
                        id="rdv-nom"
                        value={infos.nom}
                        onChange={(event) => changer("nom", event.target.value)}
                        autoComplete="name"
                        maxLength={120}
                        required
                        className="gws-input"
                      />
                    </Champ>
                    <Champ libelle={t.entreprise} id="rdv-entreprise" facultatif={t.facultatif}>
                      <input
                        id="rdv-entreprise"
                        value={infos.entreprise}
                        onChange={(event) => changer("entreprise", event.target.value)}
                        autoComplete="organization"
                        maxLength={200}
                        className="gws-input"
                      />
                    </Champ>
                    <Champ
                      libelle={t.email}
                      id="rdv-email"
                      facultatif={mode === "visio" ? undefined : t.facultatif}
                      aide={mode === "visio" ? t.emailAideVisio : undefined}
                    >
                      <input
                        id="rdv-email"
                        type="email"
                        inputMode="email"
                        value={infos.email}
                        onChange={(event) => changer("email", event.target.value)}
                        autoComplete="email"
                        maxLength={200}
                        required={mode === "visio"}
                        className="gws-input"
                      />
                    </Champ>
                    <Champ
                      libelle={t.telephone}
                      id="rdv-telephone"
                      facultatif={mode === "telephone" ? undefined : t.facultatif}
                      aide={mode === "telephone" ? t.telephoneAideAppel : t.telephoneAideVisio}
                    >
                      <input
                        id="rdv-telephone"
                        type="tel"
                        inputMode="tel"
                        value={infos.telephone}
                        onChange={(event) => changer("telephone", event.target.value)}
                        autoComplete="tel"
                        maxLength={60}
                        required={mode === "telephone"}
                        className="gws-input"
                      />
                    </Champ>
                    <Champ libelle={t.sujet} id="rdv-sujet">
                      <select
                        id="rdv-sujet"
                        value={infos.sujet}
                        onChange={(event) => changer("sujet", Number(event.target.value))}
                        className="gws-input"
                      >
                        {sujets.map((sujet, index) => (
                          <option key={sujet.fr} value={index}>
                            {sujet[langue]}
                          </option>
                        ))}
                      </select>
                    </Champ>
                    <Champ libelle={t.message} id="rdv-message" facultatif={t.facultatif} large>
                      <textarea
                        id="rdv-message"
                        value={infos.message}
                        onChange={(event) => changer("message", event.target.value)}
                        placeholder={t.messageExemple}
                        maxLength={2000}
                        rows={3}
                        className="gws-input resize-y"
                      />
                    </Champ>
                  </div>
                </>
              )}
            </fieldset>

            {erreur && (
              <div
                className="flex items-start gap-2.5 rounded-xl border border-[#ff7c6c]/30 bg-[#ff7c6c]/10 p-3.5 text-[13px] text-white/80"
                role="alert"
                data-testid="rdv-erreur"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7c6c]"
                  aria-hidden="true"
                />
                <span>{erreur}</span>
              </div>
            )}

            {choix && (
              <div>
                <button
                  type="submit"
                  disabled={envoi}
                  className="gws-button-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-black disabled:cursor-wait disabled:opacity-70"
                  data-cta="rdv-confirmer"
                >
                  {envoi ? (
                    <>
                      {t.envoi} <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      {t.confirmer} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-white/50">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {t.confidentialite}{" "}
                    <Link
                      to="/confidentialite"
                      className="underline underline-offset-2 hover:text-white"
                    >
                      {t.confidentialiteLien}
                    </Link>
                  </span>
                </p>
              </div>
            )}
          </>
        )}
      </form>
    </section>
  );
}

function Etape({ numero, children }: { numero: number; children: ReactNode }) {
  return (
    <legend className="flex items-center gap-2 text-[13px] font-extrabold text-white/85">
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#54d7c8]/15 text-[11px] font-black text-[#54d7c8]">
        {numero}
      </span>
      {children}
    </legend>
  );
}

function Champ({
  libelle,
  id,
  facultatif,
  aide,
  large = false,
  children,
}: {
  libelle: string;
  id: string;
  facultatif?: string;
  aide?: string;
  large?: boolean;
  children: ReactNode;
}) {
  return (
    <label htmlFor={id} className={`block ${large ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 flex items-baseline justify-between gap-3 text-xs font-bold text-white/72">
        <span>{libelle}</span>
        {facultatif && (
          <span className="text-[10px] font-black uppercase tracking-wider text-white/45">
            {facultatif}
          </span>
        )}
      </span>
      {children}
      {aide && <span className="mt-1 block text-[11px] text-white/45">{aide}</span>}
    </label>
  );
}

function RecapCreneau({
  creneau,
  fuseau,
  fuseauAutre,
  langue,
  t,
  onChanger,
}: {
  creneau: Creneau;
  fuseau: string;
  fuseauAutre: string | null;
  langue: Langue;
  t: Textes;
  onChanger: () => void;
}) {
  const debut = new Date(creneau.debut);
  const fin = new Date(creneau.fin);
  // Si l'autre fuseau tombe un autre jour (Asie, Océanie…), on précise le jour.
  const heureAutre =
    fuseauAutre &&
    (cleJour(debut, fuseauAutre) === cleJour(debut, fuseau)
      ? formatHeure(debut, fuseauAutre, langue)
      : `${formatJourCourt(debut, fuseauAutre, langue)}, ${formatHeure(debut, fuseauAutre, langue)}`);
  return (
    <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#54d7c8]/30 bg-[#54d7c8]/[0.07] px-3.5 py-2.5">
      <p className="text-[13px] leading-snug" data-testid="rdv-recap">
        <span className="font-extrabold">{majuscule(formatJour(debut, fuseau, langue))}</span>
        <span className="text-white/75">
          {" "}
          · {formatHeure(debut, fuseau, langue)}–{formatHeure(fin, fuseau, langue)}
        </span>
        {fuseauAutre && heureAutre && (
          <span className="block text-[11px] text-white/55" data-testid="rdv-recap-autre">
            {majuscule(t.heureDe(fuseau === FUSEAU_STUDIO ? t.guadeloupe : nomVille(fuseau)))} ·{" "}
            {t.autreHeure(heureAutre, lieuDe(fuseauAutre, t))}
          </span>
        )}
      </p>
      <button
        type="button"
        onClick={onChanger}
        className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white/80 transition hover:bg-white/20"
      >
        {t.changer}
      </button>
    </div>
  );
}

function Confirmation({
  t,
  langue,
  fuseau,
  reservation,
  demande,
}: {
  t: Textes;
  langue: Langue;
  fuseau: string;
  reservation: Reservation;
  demande: DemandeRdv;
}) {
  const zone = useRef<HTMLElement>(null);
  useEffect(() => {
    // La confirmation remplace le formulaire : on la met à l'écran et on y place le focus.
    zone.current?.scrollIntoView({ block: "start" });
    zone.current?.focus({ preventScroll: true });
  }, []);

  const debut = new Date(reservation.debut);
  const fin = new Date(reservation.fin);
  const decale = !memeHeure(debut, fuseau, FUSEAU_STUDIO);
  const ville = decale ? nomVille(fuseau) : t.guadeloupe;
  const quand = majuscule(
    t.leJour(formatJour(debut, fuseau, langue), formatHeure(debut, fuseau, langue)),
  );
  const lien = demande.mode === "visio" ? reservation.lien_visio : null;
  const telephone = demande.telephone.trim();
  const email = demande.email.trim();

  const suite =
    demande.mode === "visio"
      ? lien
        ? t.lienDansAgenda(lien)
        : t.lieuVisioPlusTard
      : t.lieuAppel(telephone);
  const evenement: EvenementAgenda = {
    uid: reservation.id,
    titre: t.titreAgenda(demande.mode),
    debut,
    fin,
    description: t.descriptionAgenda(
      sujets.find((sujet) => sujet.fr === demande.objet)?.[langue] ?? demande.objet,
      suite,
    ),
    lieu: demande.mode === "visio" ? (lien ?? t.lieuVisioPlusTard) : t.lieuAppel(telephone),
  };
  const quandStudio = `${formatJour(debut, FUSEAU_STUDIO, langue)}, ${formatHeure(debut, FUSEAU_STUDIO, langue)} (${t.heureDe(t.guadeloupe)})`;

  return (
    <section
      ref={zone}
      id="reservation"
      tabIndex={-1}
      className="min-w-0 scroll-mt-24 rounded-[1.5rem] border border-[#54d7c8]/35 bg-[#13211e] p-6 shadow-[0_28px_80px_rgba(0,0,0,.28)] outline-none sm:p-8"
      data-testid="rdv-confirmation"
      aria-live="polite"
    >
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[#54d7c8] text-[#0d1715]">
        <CircleCheck className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-2xl font-black tracking-[-0.03em]">{t.reserve}</h2>
      <p className="mt-2 text-base font-extrabold">{quand}</p>
      <p className="mt-1 text-[13px] text-white/60">
        {t.heureDe(ville)} · {t.minutes(dureeMinutes(debut, fin))} ·{" "}
        {demande.mode === "visio" ? t.visio : t.appel}
        {decale && <span className="block">{quandStudio}</span>}
      </p>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[13px] leading-relaxed text-white/75">
        {demande.mode === "visio" ? (
          lien ? (
            <a
              href={lien}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#54d7c8] px-4 py-2 text-xs font-black text-[#0d1715]"
            >
              <Video className="h-3.5 w-3.5" aria-hidden="true" /> {t.rejoindre}
            </a>
          ) : (
            <p className="flex items-start gap-2">
              <Video className="mt-0.5 h-4 w-4 shrink-0 text-[#54d7c8]" aria-hidden="true" />
              {t.lienPlusTard(email)}
            </p>
          )
        ) : (
          <p className="flex items-start gap-2">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#54d7c8]" aria-hidden="true" />
            {t.jeVousAppelle(telephone)}
          </p>
        )}
      </div>

      <p className="mt-5 text-xs font-bold text-white/70">{t.noterAgenda}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <a
          href={lienGoogleAgenda(evenement)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-white/85 transition hover:border-white/35 hover:text-white"
          data-cta="rdv-google-agenda"
        >
          <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" /> {t.googleAgenda}
        </a>
        <button
          type="button"
          onClick={() => telechargerIcs(evenement, "rendez-vous-gwada-web-studio.ics")}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-white/85 transition hover:border-white/35 hover:text-white"
          data-cta="rdv-ics"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" /> {t.autreAgenda}
        </button>
      </div>

      <p className="mt-6 border-t border-white/10 pt-4 text-[13px] text-white/60">
        {t.empechement}{" "}
        <a
          href={whatsappLink(t.messageEmpechement(quandStudio))}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#54d7c8] underline-offset-2 hover:underline"
        >
          {t.prevenir}
        </a>{" "}
        {t.ouEmail}{" "}
        <a
          href={`mailto:${contactInfo.email}`}
          className="font-bold text-white/80 underline-offset-2 hover:underline"
        >
          {contactInfo.email}
        </a>
        .
      </p>
    </section>
  );
}
