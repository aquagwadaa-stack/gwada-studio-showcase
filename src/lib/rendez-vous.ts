import { contactInfo } from "@/lib/contact-info";
import { prevenirParEmail } from "@/lib/demandes";
import { SITE_URL } from "@/lib/seo";

/**
 * Prise de rendez-vous (/rendez-vous) : visio Zoom ou appel téléphonique.
 * Les horaires, les jours fermés et la durée se règlent dans /admin/rendez-vous.
 * Le site ne lit aucune table : il appelle deux fonctions de la base,
 * rdv_creneaux_libres() et rdv_reserver() (voir drizzle/migrations/0002_rendez_vous.sql).
 */

const urlBase = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const cleBase = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** Les horaires du studio sont ceux de la Guadeloupe (pas d'heure d'été). */
export const FUSEAU_STUDIO = "America/Guadeloupe";

const DELAI = 10000;

export type Langue = "fr" | "en";
export type ModeRdv = "visio" | "telephone";
export type Creneau = { debut: string; fin: string };
export type Reservation = { id: string; debut: string; fin: string; lien_visio: string | null };

export type DemandeRdv = {
  creneau: Creneau;
  mode: ModeRdv;
  /** Libellé français, tel qu'il apparaît dans l'admin. */
  objet: string;
  nom: string;
  entreprise: string;
  email: string;
  telephone: string;
  message: string;
  fuseau: string;
  langue: Langue;
  source: string;
};

/** Codes renvoyés par la base (« rdv_… »), plus rdv_reseau et rdv_service côté site. */
export class ErreurRdv extends Error {
  code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

async function appelerFonction<T>(fonction: string, corps: Record<string, unknown>): Promise<T> {
  if (!urlBase || !cleBase) throw new ErreurRdv("rdv_service");
  const arret = new AbortController();
  const minuterie = setTimeout(() => arret.abort(), DELAI);
  let reponse: Response;
  try {
    reponse = await fetch(`${urlBase}/rest/v1/rpc/${fonction}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: cleBase },
      body: JSON.stringify(corps),
      signal: arret.signal,
    });
  } catch {
    throw new ErreurRdv("rdv_reseau");
  } finally {
    clearTimeout(minuterie);
  }
  const donnees = (await reponse.json().catch(() => null)) as unknown;
  if (!reponse.ok) {
    const message = (donnees as { message?: unknown } | null)?.message;
    throw new ErreurRdv(
      typeof message === "string" && /^rdv_[a-z_]+$/.test(message) ? message : "rdv_service",
    );
  }
  return donnees as T;
}

/** Créneaux encore libres, du plus proche au plus lointain. */
export async function chargerCreneaux() {
  const creneaux = await appelerFonction<Creneau[]>("rdv_creneaux_libres", {});
  return Array.isArray(creneaux) ? creneaux : [];
}

/** Réserve le créneau, puis prévient le studio par e-mail. */
export async function reserver(demande: DemandeRdv) {
  const reservation = await appelerFonction<Reservation>("rdv_reserver", {
    // Renvoyé tel que la base l'a donné : la base compare l'instant exact.
    p_debut: demande.creneau.debut,
    p_mode: demande.mode,
    p_objet: demande.objet,
    p_nom: demande.nom.trim(),
    p_entreprise: demande.entreprise.trim() || null,
    p_email: demande.email.trim() || null,
    p_telephone: demande.telephone.trim() || null,
    p_message: demande.message.trim() || null,
    p_fuseau: demande.fuseau || null,
    p_langue: demande.langue,
    p_source: demande.source || null,
  });

  // Le rendez-vous est déjà enregistré : si l'e-mail échoue, il reste visible dans l'admin.
  await prevenirParEmail(messageStudio(demande)).catch(() => false);
  return reservation;
}

function messageStudio(demande: DemandeRdv) {
  const debut = new Date(demande.creneau.debut);
  const fin = new Date(demande.creneau.fin);
  const quand = `${formatJour(debut, FUSEAU_STUDIO, "fr")} à ${formatHeure(debut, FUSEAU_STUDIO, "fr")}`;
  const ailleurs = !memeHeure(debut, demande.fuseau, FUSEAU_STUDIO);
  return {
    sujet: `Nouveau rendez-vous — ${formatJourCourt(debut, FUSEAU_STUDIO, "fr")} ${formatHeure(debut, FUSEAU_STUDIO, "fr")} — ${demande.nom.trim()}`,
    email: demande.email.trim() || undefined,
    details: {
      "Rendez-vous": `${quand} (heure de Guadeloupe), ${dureeMinutes(debut, fin)} min`,
      ...(ailleurs
        ? {
            "Heure chez la personne": `${formatHeure(debut, demande.fuseau, "fr")} à ${nomVille(demande.fuseau)} (${demande.fuseau})`,
          }
        : {}),
      Format: demande.mode === "visio" ? "Visio Zoom" : "Appel téléphonique",
      Sujet: demande.objet,
      Nom: demande.nom.trim(),
      Entreprise: demande.entreprise.trim() || "Non renseigné",
      "E-mail": demande.email.trim() || "Non renseigné",
      Téléphone: demande.telephone.trim() || "Non renseigné",
      Message: demande.message.trim() || "Non renseigné",
      Langue: demande.langue === "en" ? "Anglais" : "Français",
      Source: demande.source || "site",
      "Voir et gérer": `${SITE_URL}/admin/rendez-vous`,
    },
  };
}

/* ---------- Dates et fuseaux ---------- */

/** Fuseau du visiteur, ou celui du studio si le navigateur ne le donne pas. */
export function fuseauVisiteur() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || FUSEAU_STUDIO;
  } catch {
    return FUSEAU_STUDIO;
  }
}

const formats = new Map<string, Intl.DateTimeFormat>();

function format(cle: string, locale: string, options: Intl.DateTimeFormatOptions) {
  let resultat = formats.get(cle);
  if (!resultat) {
    try {
      resultat = new Intl.DateTimeFormat(locale, options);
    } catch {
      resultat = new Intl.DateTimeFormat(locale, { ...options, timeZone: FUSEAU_STUDIO });
    }
    formats.set(cle, resultat);
  }
  return resultat;
}

const locale = (langue: Langue) => (langue === "en" ? "en-GB" : "fr-FR");

/** « 2026-12-07 », pour regrouper les créneaux par jour dans un fuseau donné. */
export function cleJour(date: Date, fuseau: string) {
  return format(`jour|${fuseau}`, "en-CA", {
    timeZone: fuseau,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatHeure(date: Date, fuseau: string, langue: Langue) {
  return format(`heure|${fuseau}|${langue}`, locale(langue), {
    timeZone: fuseau,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

/** « lundi 7 décembre » / « Monday 7 December ». */
export function formatJour(date: Date, fuseau: string, langue: Langue) {
  return format(`jourlong|${fuseau}|${langue}`, locale(langue), {
    timeZone: fuseau,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

/** « lun. 7 déc. » / « Mon 7 Dec ». */
export function formatJourCourt(date: Date, fuseau: string, langue: Langue) {
  return format(`jourcourt|${fuseau}|${langue}`, locale(langue), {
    timeZone: fuseau,
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

/** Morceaux d'une pastille de jour : « lun. », « 7 », « déc. ». */
export function morceauxJour(date: Date, fuseau: string, langue: Langue) {
  const morceaux = format(`morceaux|${fuseau}|${langue}`, locale(langue), {
    timeZone: fuseau,
    weekday: "short",
    day: "numeric",
    month: "short",
  }).formatToParts(date);
  const valeur = (type: Intl.DateTimeFormatPartTypes) =>
    morceaux.find((morceau) => morceau.type === type)?.value ?? "";
  return { semaine: valeur("weekday"), jour: valeur("day"), mois: valeur("month") };
}

/** Vrai si l'heure affichée est la même dans les deux fuseaux (Guadeloupe et Martinique, par exemple). */
export function memeHeure(date: Date, fuseauA: string, fuseauB: string) {
  return (
    formatHeure(date, fuseauA, "fr") === formatHeure(date, fuseauB, "fr") &&
    cleJour(date, fuseauA) === cleJour(date, fuseauB)
  );
}

/** « Europe/Paris » → « Paris », « America/New_York » → « New York ». */
export function nomVille(fuseau: string) {
  const dernier = fuseau.split("/").pop() ?? fuseau;
  return dernier.replace(/_/g, " ");
}

export function dureeMinutes(debut: Date, fin: Date) {
  return Math.round((fin.getTime() - debut.getTime()) / 60000);
}

/* ---------- Agenda ---------- */

export type EvenementAgenda = {
  uid: string;
  titre: string;
  debut: Date;
  fin: Date;
  description: string;
  lieu: string;
};

/** 20261207T160000Z */
function dateUtc(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

export function lienGoogleAgenda(evenement: EvenementAgenda) {
  const parametres = new URLSearchParams({
    action: "TEMPLATE",
    text: evenement.titre,
    dates: `${dateUtc(evenement.debut)}/${dateUtc(evenement.fin)}`,
    details: evenement.description,
    location: evenement.lieu,
  });
  return `https://calendar.google.com/calendar/render?${parametres.toString()}`;
}

function texteIcs(valeur: string) {
  return valeur
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Lignes de 75 caractères au plus, comme le veut le format iCalendar. */
function plier(ligne: string) {
  const morceaux: string[] = [];
  let reste = ligne;
  while (reste.length > 74) {
    morceaux.push(reste.slice(0, 74));
    reste = ` ${reste.slice(74)}`;
  }
  morceaux.push(reste);
  return morceaux.join("\r\n");
}

/** Fichier .ics pour Apple Calendrier, Outlook et les autres agendas. */
export function fichierIcs(evenement: EvenementAgenda) {
  const lignes = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Gwada Web Studio//Rendez-vous//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${evenement.uid}@gwadawebstudio.fr`,
    `DTSTAMP:${dateUtc(new Date())}`,
    `DTSTART:${dateUtc(evenement.debut)}`,
    `DTEND:${dateUtc(evenement.fin)}`,
    `SUMMARY:${texteIcs(evenement.titre)}`,
    `DESCRIPTION:${texteIcs(evenement.description)}`,
    `LOCATION:${texteIcs(evenement.lieu)}`,
    `ORGANIZER;CN=${contactInfo.brand}:mailto:${contactInfo.email}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${texteIcs(evenement.titre)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `${lignes.map(plier).join("\r\n")}\r\n`;
}

export function telechargerIcs(evenement: EvenementAgenda, nomFichier: string) {
  const blob = new Blob([fichierIcs(evenement)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const lien = document.createElement("a");
  lien.href = url;
  lien.download = nomFichier;
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/** Numéro pour un lien WhatsApp, avec l'indicatif qui correspond au début du portable. */
export function numeroWhatsApp(telephone: string) {
  const chiffres = telephone.replace(/[^\d+]/g, "");
  if (chiffres.startsWith("+")) return chiffres.slice(1);
  if (chiffres.startsWith("00")) return chiffres.slice(2);
  if (!/^0[67]\d{8}$/.test(chiffres)) return null;
  const indicatifs: Record<string, string> = {
    "0690": "590",
    "0691": "590",
    "0696": "596",
    "0697": "596",
    "0694": "594",
    "0692": "262",
    "0693": "262",
    "0639": "262",
  };
  return `${indicatifs[chiffres.slice(0, 4)] ?? "33"}${chiffres.slice(1)}`;
}
