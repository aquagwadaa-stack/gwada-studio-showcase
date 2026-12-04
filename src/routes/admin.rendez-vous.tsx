import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CalendarPlus,
  Check,
  ExternalLink,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { AdminAcces, AdminOnglets } from "@/components/site/AdminAcces";
import { WhatsAppIcon } from "@/components/site/WhatsApp";
import { supabase } from "@/integrations/supabase/client";
import {
  FUSEAU_STUDIO,
  cleJour,
  formatHeure,
  formatJour,
  formatJourCourt,
  lienGoogleAgenda,
  memeHeure,
  nomVille,
  numeroWhatsApp,
} from "@/lib/rendez-vous";

export const Route = createFileRoute("/admin/rendez-vous")({
  staticData: { sitemap: false },
  ssr: false,
  head: () => ({
    meta: [
      { title: "Rendez-vous — Gwada Web Studio" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Rendez-vous pris depuis le site et disponibilités." },
    ],
  }),
  component: AdminRendezVousPage,
});

type RendezVous = {
  id: string;
  cree_le: string;
  debut: string;
  fin: string;
  mode: string;
  objet: string;
  nom: string;
  entreprise: string | null;
  email: string | null;
  telephone: string | null;
  message: string | null;
  fuseau: string | null;
  langue: string;
  source: string | null;
  statut: string;
};

type Horaire = { id: string; jour: number; debut: string; fin: string };
type Fermeture = { jour: string; note: string | null };
type Reglages = {
  duree_minutes: number;
  delai_minimum_heures: number;
  horizon_jours: number;
  lien_visio: string | null;
};

const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

const majuscule = (texte: string) => texte.charAt(0).toUpperCase() + texte.slice(1);
const heureCourte = (heure: string) => heure.slice(0, 5);

function AdminRendezVousPage() {
  return (
    <AdminAcces titre="Rendez-vous">
      <Espace />
    </AdminAcces>
  );
}

function Espace() {
  const [onglet, setOnglet] = useState<"rendez-vous" | "disponibilites">("rendez-vous");
  const [lienVisio, setLienVisio] = useState<string | null>(null);

  useEffect(() => {
    void supabase
      .from("rdv_reglages")
      .select("lien_visio")
      .maybeSingle()
      .then(({ data }) => setLienVisio(data?.lien_visio ?? null));
  }, [onglet]);

  return (
    <div className="min-h-svh bg-[#0d1715] pb-24 text-[#f7f7ef]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0d1715]/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#54d7c8]">
                Gwada Web Studio
              </div>
              <h1 className="text-lg font-black">Rendez-vous</h1>
            </div>
            <button
              onClick={() => supabase.auth.signOut()}
              className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold"
            >
              Déconnexion
            </button>
          </div>
          <AdminOnglets />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["rendez-vous", "Rendez-vous"],
              ["disponibilites", "Disponibilités"],
            ] as const
          ).map(([cle, libelle]) => (
            <button
              key={cle}
              onClick={() => setOnglet(cle)}
              aria-pressed={onglet === cle}
              className={`rounded-full px-4 py-2 text-xs font-bold ${
                onglet === cle ? "bg-white text-[#0d1715]" : "bg-white/10 text-white/70"
              }`}
            >
              {libelle}
            </button>
          ))}
          <Link
            to="/rendez-vous"
            target="_blank"
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#54d7c8]"
          >
            Page publique <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {onglet === "rendez-vous" ? <ListeRendezVous lienVisio={lienVisio} /> : <Disponibilites />}
      </main>
      <Toaster />
    </div>
  );
}

/* ------------------------------- Rendez-vous ------------------------------- */

function ListeRendezVous({ lienVisio }: { lienVisio: string | null }) {
  const [liste, setListe] = useState<RendezVous[]>([]);
  const [chargement, setChargement] = useState(true);
  const [vue, setVue] = useState<"a_venir" | "passes" | "annules">("a_venir");
  const [aConfirmer, setAConfirmer] = useState<string | null>(null);

  const charger = useCallback(async () => {
    setChargement(true);
    const { data, error } = await supabase
      .from("rendez_vous")
      .select(
        "id, cree_le, debut, fin, mode, objet, nom, entreprise, email, telephone, message, fuseau, langue, source, statut",
      )
      .order("debut", { ascending: true })
      .limit(500);
    if (error) toast.error("Impossible de charger les rendez-vous. Réessayez.");
    setListe((data as RendezVous[] | null) ?? []);
    setChargement(false);
  }, []);

  useEffect(() => {
    void charger();
  }, [charger]);

  const maintenant = Date.now();
  const groupes = useMemo(() => {
    const confirmes = liste.filter((rdv) => rdv.statut === "confirme");
    return {
      a_venir: confirmes.filter((rdv) => new Date(rdv.fin).getTime() >= maintenant),
      passes: confirmes.filter((rdv) => new Date(rdv.fin).getTime() < maintenant).reverse(),
      annules: liste.filter((rdv) => rdv.statut === "annule").reverse(),
    };
  }, [liste, maintenant]);
  const affiches = groupes[vue];

  const changerStatut = async (rdv: RendezVous, statut: "confirme" | "annule") => {
    setAConfirmer(null);
    const { error } = await supabase.from("rendez_vous").update({ statut }).eq("id", rdv.id);
    if (error) {
      toast.error(
        error.code === "23P01"
          ? "Ce créneau a été repris entre-temps : impossible de rétablir ce rendez-vous."
          : "Le changement n’a pas été enregistré. Réessayez.",
      );
    } else {
      toast.success(
        statut === "annule" ? "Rendez-vous annulé, le créneau est libéré." : "Rendez-vous rétabli.",
      );
    }
    void charger();
  };

  const effacer = async (rdv: RendezVous) => {
    setAConfirmer(null);
    const { error } = await supabase.from("rendez_vous").delete().eq("id", rdv.id);
    if (error) toast.error("Le rendez-vous n’a pas été effacé. Réessayez.");
    void charger();
  };

  return (
    <section className="mt-4">
      <div className="flex items-center gap-2">
        {(
          [
            ["a_venir", `À venir (${groupes.a_venir.length})`],
            ["passes", `Passés (${groupes.passes.length})`],
            ["annules", `Annulés (${groupes.annules.length})`],
          ] as const
        ).map(([cle, libelle]) => (
          <button
            key={cle}
            onClick={() => setVue(cle)}
            aria-pressed={vue === cle}
            className={`rounded-full px-3.5 py-2 text-xs font-bold ${
              vue === cle ? "bg-[#54d7c8] text-[#0d1715]" : "bg-white/10 text-white/70"
            }`}
          >
            {libelle}
          </button>
        ))}
        <button
          onClick={() => void charger()}
          aria-label="Actualiser la liste"
          className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/70"
        >
          <RefreshCw className={`h-4 w-4 ${chargement ? "animate-spin" : ""}`} />
        </button>
      </div>

      {!chargement && affiches.length === 0 && (
        <p className="mt-10 text-center text-sm leading-relaxed text-white/55">
          {vue === "a_venir"
            ? "Aucun rendez-vous à venir. Ceux pris sur le site arrivent ici et par e-mail."
            : vue === "passes"
              ? "Aucun rendez-vous passé."
              : "Aucun rendez-vous annulé."}
        </p>
      )}

      <ul className="mt-4 space-y-3">
        {affiches.map((rdv) => (
          <CarteRendezVous
            key={rdv.id}
            rdv={rdv}
            lienVisio={lienVisio}
            confirmation={aConfirmer}
            demanderConfirmation={setAConfirmer}
            changerStatut={changerStatut}
            effacer={effacer}
          />
        ))}
      </ul>
    </section>
  );
}

function messagePourLaPersonne(rdv: RendezVous, lienVisio: string | null) {
  const debut = new Date(rdv.debut);
  const anglais = rdv.langue === "en";
  const fuseau = rdv.fuseau || FUSEAU_STUDIO;
  const chezElle = !memeHeure(debut, fuseau, FUSEAU_STUDIO);
  if (anglais) {
    const quand = `${formatJour(debut, fuseau, "en")} at ${formatHeure(debut, fuseau, "en")}${chezElle ? ` (${nomVille(fuseau)} time)` : ""}`;
    const suite =
      rdv.mode === "visio"
        ? lienVisio
          ? `Here is the Zoom link: ${lienVisio}`
          : "I’ll send you the Zoom link shortly before the call."
        : "I’ll call you on this number.";
    return `Hello ${rdv.nom}, this is Louis from Gwada Web Studio. I’m confirming our call on ${quand}. ${suite}`;
  }
  const quand = `${formatJour(debut, fuseau, "fr")} à ${formatHeure(debut, fuseau, "fr")}${chezElle ? ` (heure de ${nomVille(fuseau)})` : ""}`;
  const suite =
    rdv.mode === "visio"
      ? lienVisio
        ? `Voici le lien Zoom : ${lienVisio}`
        : "Je vous envoie le lien Zoom juste avant le rendez-vous."
      : "Je vous appellerai à ce numéro.";
  return `Bonjour ${rdv.nom}, c’est Louis, de Gwada Web Studio. Je vous confirme notre rendez-vous du ${quand}. ${suite}`;
}

function CarteRendezVous({
  rdv,
  lienVisio,
  confirmation,
  demanderConfirmation,
  changerStatut,
  effacer,
}: {
  rdv: RendezVous;
  lienVisio: string | null;
  confirmation: string | null;
  demanderConfirmation: (id: string | null) => void;
  changerStatut: (rdv: RendezVous, statut: "confirme" | "annule") => Promise<void>;
  effacer: (rdv: RendezVous) => Promise<void>;
}) {
  const debut = new Date(rdv.debut);
  const fin = new Date(rdv.fin);
  const fuseau = rdv.fuseau || FUSEAU_STUDIO;
  const chezElle = !memeHeure(debut, fuseau, FUSEAU_STUDIO);
  const message = messagePourLaPersonne(rdv, lienVisio);
  const numero = rdv.telephone ? numeroWhatsApp(rdv.telephone) : null;
  const annule = rdv.statut === "annule";
  const enAttente = confirmation === rdv.id;
  const sujetEmail =
    rdv.langue === "en"
      ? "Our call — Gwada Web Studio"
      : `Notre rendez-vous du ${formatJourCourt(debut, FUSEAU_STUDIO, "fr")} — Gwada Web Studio`;
  const agenda = lienGoogleAgenda({
    uid: rdv.id,
    titre: `RDV ${rdv.nom}${rdv.entreprise ? ` (${rdv.entreprise})` : ""} — ${rdv.mode === "visio" ? "visio" : "appel"}`,
    debut,
    fin,
    description: [
      `Sujet : ${rdv.objet}`,
      rdv.email ? `E-mail : ${rdv.email}` : "",
      rdv.telephone ? `Téléphone : ${rdv.telephone}` : "",
      rdv.message ? `Message : ${rdv.message}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    lieu:
      rdv.mode === "visio" ? (lienVisio ?? "Visio Zoom") : `Appeler ${rdv.telephone ?? ""}`.trim(),
  });

  return (
    <li
      className={`rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 ${annule ? "opacity-60" : ""}`}
      data-testid="admin-rdv"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="text-base font-black">
          {majuscule(formatJour(debut, FUSEAU_STUDIO, "fr"))} ·{" "}
          {formatHeure(debut, FUSEAU_STUDIO, "fr")}–{formatHeure(fin, FUSEAU_STUDIO, "fr")}
        </h2>
        {annule && (
          <span className="rounded-full bg-[#ff7c6c]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ff9b8e]">
            Annulé
          </span>
        )}
      </div>
      {chezElle && (
        <p className="mt-0.5 text-xs text-white/50">
          {formatHeure(debut, fuseau, "fr")} pour la personne ({nomVille(fuseau)})
        </p>
      )}

      <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-bold">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#54d7c8]/15 px-2.5 py-1 text-[#54d7c8]">
          {rdv.mode === "visio" ? (
            <Video className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Phone className="h-3 w-3" aria-hidden="true" />
          )}
          {rdv.mode === "visio" ? "Visio Zoom" : "Appel"}
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/75">{rdv.objet}</span>
        {rdv.langue === "en" && (
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/75">En anglais</span>
        )}
        {rdv.source && rdv.source !== "site" && (
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/75">
            Venu de : {rdv.source}
          </span>
        )}
      </div>

      <p className="mt-3 text-sm font-bold">
        {rdv.nom}
        {rdv.entreprise && <span className="font-normal text-white/60"> · {rdv.entreprise}</span>}
      </p>
      {rdv.message && (
        <p className="mt-1.5 whitespace-pre-line break-words text-sm text-white/75">
          {rdv.message}
        </p>
      )}
      <p className="mt-1.5 text-[11px] text-white/40">
        Réservé le {formatJourCourt(new Date(rdv.cree_le), FUSEAU_STUDIO, "fr")} à{" "}
        {formatHeure(new Date(rdv.cree_le), FUSEAU_STUDIO, "fr")}
      </p>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
        {numero && (
          <a
            href={`https://wa.me/${numero}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#54d7c8] px-3.5 py-2 text-[#0d1715]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
          </a>
        )}
        {rdv.telephone && (
          <a
            href={`tel:${rdv.telephone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2"
          >
            <Phone className="h-3.5 w-3.5" /> {rdv.telephone}
          </a>
        )}
        {rdv.email && (
          <a
            href={`mailto:${rdv.email}?subject=${encodeURIComponent(sujetEmail)}&body=${encodeURIComponent(message)}`}
            className="inline-flex items-center gap-1.5 break-all rounded-full bg-white/10 px-3.5 py-2"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" /> {rdv.email}
          </a>
        )}
        {!annule && (
          <a
            href={agenda}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2"
          >
            <CalendarPlus className="h-3.5 w-3.5" /> Mon agenda
          </a>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-white/10 pt-3 text-xs font-bold">
        {enAttente ? (
          <>
            <span className="mr-auto text-white/65">
              {annule ? "Effacer définitivement ?" : "Annuler et libérer le créneau ?"}
            </span>
            <button
              onClick={() => demanderConfirmation(null)}
              className="rounded-full bg-white/10 px-3.5 py-2"
            >
              Non
            </button>
            <button
              onClick={() => void (annule ? effacer(rdv) : changerStatut(rdv, "annule"))}
              className="rounded-full bg-[#ff7c6c] px-3.5 py-2 text-[#0d1715]"
            >
              Oui
            </button>
          </>
        ) : annule ? (
          <>
            <button
              onClick={() => void changerStatut(rdv, "confirme")}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Rétablir
            </button>
            <button
              onClick={() => demanderConfirmation(rdv.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-white/70"
            >
              <Trash2 className="h-3.5 w-3.5" /> Effacer
            </button>
          </>
        ) : (
          <button
            onClick={() => demanderConfirmation(rdv.id)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-white/75"
          >
            <X className="h-3.5 w-3.5" /> Annuler le rendez-vous
          </button>
        )}
      </div>
    </li>
  );
}

/* ------------------------------ Disponibilités ------------------------------ */

function Disponibilites() {
  const [horaires, setHoraires] = useState<Horaire[]>([]);
  const [fermetures, setFermetures] = useState<Fermeture[]>([]);
  const [reglages, setReglages] = useState<Reglages | null>(null);
  const [apercu, setApercu] = useState<string[]>([]);
  const [nouvellePlage, setNouvellePlage] = useState({ jour: 1, debut: "12:00", fin: "14:00" });
  const [nouvelleFermeture, setNouvelleFermeture] = useState({ jour: "", note: "" });
  const aujourdhui = cleJour(new Date(), FUSEAU_STUDIO);

  const charger = useCallback(async () => {
    const [h, f, r, c] = await Promise.all([
      supabase.from("rdv_horaires").select("id, jour, debut, fin").order("jour").order("debut"),
      supabase
        .from("rdv_fermetures")
        .select("jour, note")
        .gte("jour", cleJour(new Date(), FUSEAU_STUDIO))
        .order("jour"),
      supabase
        .from("rdv_reglages")
        .select("duree_minutes, delai_minimum_heures, horizon_jours, lien_visio")
        .maybeSingle(),
      supabase.rpc("rdv_creneaux_libres"),
    ]);
    if (h.error || f.error || r.error)
      toast.error("Impossible de charger les réglages. Réessayez.");
    setHoraires((h.data as Horaire[] | null) ?? []);
    setFermetures((f.data as Fermeture[] | null) ?? []);
    setReglages((r.data as Reglages | null) ?? null);
    setApercu(
      ((c.data as { debut: string }[] | null) ?? []).slice(0, 8).map((creneau) => {
        const date = new Date(creneau.debut);
        return `${formatJourCourt(date, FUSEAU_STUDIO, "fr")} ${formatHeure(date, FUSEAU_STUDIO, "fr")}`;
      }),
    );
  }, []);

  useEffect(() => {
    void charger();
  }, [charger]);

  const ajouterPlage = async (event: FormEvent) => {
    event.preventDefault();
    if (nouvellePlage.fin <= nouvellePlage.debut) {
      toast.error("L’heure de fin doit être après l’heure de début.");
      return;
    }
    const { error } = await supabase.from("rdv_horaires").insert(nouvellePlage);
    if (error) toast.error("La plage n’a pas été ajoutée. Réessayez.");
    else
      toast.success(
        `${JOURS[nouvellePlage.jour - 1]} : ${nouvellePlage.debut}–${nouvellePlage.fin} ajouté.`,
      );
    void charger();
  };

  const retirerPlage = async (plage: Horaire) => {
    const { error } = await supabase.from("rdv_horaires").delete().eq("id", plage.id);
    if (error) toast.error("La plage n’a pas été retirée. Réessayez.");
    void charger();
  };

  const fermerJour = async (event: FormEvent) => {
    event.preventDefault();
    if (!nouvelleFermeture.jour) return;
    const { error } = await supabase.from("rdv_fermetures").upsert({
      jour: nouvelleFermeture.jour,
      note: nouvelleFermeture.note.trim() || null,
    });
    if (error) toast.error("Ce jour n’a pas été fermé. Réessayez.");
    else {
      toast.success("Jour fermé : plus aucun rendez-vous possible ce jour-là.");
      setNouvelleFermeture({ jour: "", note: "" });
    }
    void charger();
  };

  const rouvrirJour = async (fermeture: Fermeture) => {
    const { error } = await supabase.from("rdv_fermetures").delete().eq("jour", fermeture.jour);
    if (error) toast.error("Ce jour n’a pas été rouvert. Réessayez.");
    void charger();
  };

  const enregistrerReglages = async (event: FormEvent) => {
    event.preventDefault();
    if (!reglages) return;
    const lien = reglages.lien_visio?.trim() || null;
    if (lien && !/^https:\/\/\S+$/.test(lien)) {
      toast.error("Le lien Zoom doit commencer par https://");
      return;
    }
    const { error } = await supabase
      .from("rdv_reglages")
      .update({
        duree_minutes: reglages.duree_minutes,
        delai_minimum_heures: reglages.delai_minimum_heures,
        horizon_jours: reglages.horizon_jours,
        lien_visio: lien,
        modifie_le: new Date().toISOString(),
      })
      .eq("id", true);
    if (error) toast.error("Les réglages n’ont pas été enregistrés. Réessayez.");
    else toast.success("Réglages enregistrés.");
    void charger();
  };

  const bloc = "mt-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10";
  const champ =
    "rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white outline-none ring-1 ring-white/10 [color-scheme:dark] focus:ring-[#54d7c8]";

  return (
    <section className="pb-6">
      <div className={bloc}>
        <h2 className="text-sm font-black">Horaires de la semaine</h2>
        <p className="mt-1 text-xs text-white/50">
          En heure de Guadeloupe. Les visiteurs les voient dans leur propre fuseau horaire.
        </p>
        <ul className="mt-3 divide-y divide-white/10">
          {JOURS.map((nom, index) => {
            const plages = horaires.filter((plage) => plage.jour === index + 1);
            return (
              <li key={nom} className="flex flex-wrap items-center gap-2 py-2">
                <span className="w-24 text-sm font-bold">{nom}</span>
                {plages.length === 0 && <span className="text-xs text-white/40">Fermé</span>}
                {plages.map((plage) => (
                  <span
                    key={plage.id}
                    className="inline-flex items-center gap-1 rounded-full bg-[#54d7c8]/12 py-1 pl-3 pr-1 text-xs font-bold text-[#b9f7e9]"
                  >
                    {heureCourte(plage.debut)}–{heureCourte(plage.fin)}
                    <button
                      onClick={() => void retirerPlage(plage)}
                      aria-label={`Retirer ${nom} ${heureCourte(plage.debut)}–${heureCourte(plage.fin)}`}
                      className="grid h-6 w-6 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </li>
            );
          })}
        </ul>
        <form onSubmit={ajouterPlage} className="mt-3 flex flex-wrap items-end gap-2">
          <label className="grid gap-1 text-[11px] font-bold text-white/55">
            Jour
            <select
              value={nouvellePlage.jour}
              onChange={(event) =>
                setNouvellePlage((actuelle) => ({ ...actuelle, jour: Number(event.target.value) }))
              }
              className={champ}
            >
              {JOURS.map((nom, index) => (
                <option key={nom} value={index + 1}>
                  {nom}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-[11px] font-bold text-white/55">
            De
            <input
              type="time"
              step={900}
              required
              value={nouvellePlage.debut}
              onChange={(event) =>
                setNouvellePlage((actuelle) => ({ ...actuelle, debut: event.target.value }))
              }
              className={champ}
            />
          </label>
          <label className="grid gap-1 text-[11px] font-bold text-white/55">
            À
            <input
              type="time"
              step={900}
              required
              value={nouvellePlage.fin}
              onChange={(event) =>
                setNouvellePlage((actuelle) => ({ ...actuelle, fin: event.target.value }))
              }
              className={champ}
            />
          </label>
          <button className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#54d7c8] px-4 text-xs font-black text-[#0d1715]">
            <Plus className="h-3.5 w-3.5" /> Ajouter
          </button>
        </form>
      </div>

      <div className={bloc}>
        <h2 className="text-sm font-black">Jours fermés</h2>
        <p className="mt-1 text-xs text-white/50">
          Examens, congés, journée chargée : aucun rendez-vous ne pourra être pris ce jour-là.
        </p>
        <form onSubmit={fermerJour} className="mt-3 flex flex-wrap items-end gap-2">
          <label className="grid gap-1 text-[11px] font-bold text-white/55">
            Date
            <input
              type="date"
              required
              min={aujourdhui}
              value={nouvelleFermeture.jour}
              onChange={(event) =>
                setNouvelleFermeture((actuelle) => ({ ...actuelle, jour: event.target.value }))
              }
              className={champ}
            />
          </label>
          <label className="grid min-w-40 flex-1 gap-1 text-[11px] font-bold text-white/55">
            Note pour moi (facultatif)
            <input
              value={nouvelleFermeture.note}
              maxLength={200}
              placeholder="Ex. partiel"
              onChange={(event) =>
                setNouvelleFermeture((actuelle) => ({ ...actuelle, note: event.target.value }))
              }
              className={champ}
            />
          </label>
          <button className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-black text-[#0d1715]">
            <X className="h-3.5 w-3.5" /> Fermer ce jour
          </button>
        </form>
        {fermetures.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {fermetures.map((fermeture) => (
              <li
                key={fermeture.jour}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-3 pr-1 text-xs font-bold"
              >
                {formatJourCourt(new Date(`${fermeture.jour}T12:00:00Z`), "UTC", "fr")}
                {fermeture.note && (
                  <span className="font-normal text-white/55">{fermeture.note}</span>
                )}
                <button
                  onClick={() => void rouvrirJour(fermeture)}
                  className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] hover:bg-white/20"
                >
                  Rouvrir
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {reglages && (
        <form onSubmit={enregistrerReglages} className={bloc}>
          <h2 className="text-sm font-black">Réglages</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <label className="grid gap-1 text-[11px] font-bold text-white/55">
              Durée d’un rendez-vous
              <select
                value={reglages.duree_minutes}
                onChange={(event) =>
                  setReglages({ ...reglages, duree_minutes: Number(event.target.value) })
                }
                className={champ}
              >
                {[15, 20, 30, 45, 60, 90].map((minutes) => (
                  <option key={minutes} value={minutes}>
                    {minutes} min
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-[11px] font-bold text-white/55">
              Prévenu au moins
              <select
                value={reglages.delai_minimum_heures}
                onChange={(event) =>
                  setReglages({ ...reglages, delai_minimum_heures: Number(event.target.value) })
                }
                className={champ}
              >
                {[2, 6, 12, 24, 48, 72].map((heures) => (
                  <option key={heures} value={heures}>
                    {heures} h avant
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-[11px] font-bold text-white/55">
              Réservable jusqu’à
              <select
                value={reglages.horizon_jours}
                onChange={(event) =>
                  setReglages({ ...reglages, horizon_jours: Number(event.target.value) })
                }
                className={champ}
              >
                {[7, 14, 21, 30, 45, 60].map((jours) => (
                  <option key={jours} value={jours}>
                    {jours} jours à l’avance
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="mt-3 grid gap-1 text-[11px] font-bold text-white/55">
            Lien Zoom permanent (facultatif)
            <input
              type="url"
              inputMode="url"
              value={reglages.lien_visio ?? ""}
              placeholder="https://zoom.us/j/…"
              onChange={(event) => setReglages({ ...reglages, lien_visio: event.target.value })}
              className={champ}
            />
            <span className="font-normal text-white/45">
              Rempli : la personne le reçoit dès la réservation. Vide : vous lui envoyez le lien
              vous-même (bouton WhatsApp ou e-mail d’un rendez-vous).
            </span>
          </label>
          <button className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#54d7c8] px-4 text-xs font-black text-[#0d1715]">
            <Check className="h-3.5 w-3.5" /> Enregistrer
          </button>
        </form>
      )}

      <div className={bloc}>
        <h2 className="text-sm font-black">Prochains créneaux proposés</h2>
        {apercu.length ? (
          <p className="mt-2 text-xs leading-relaxed text-white/70">{apercu.join(" · ")}</p>
        ) : (
          <p className="mt-2 text-xs text-white/50">
            Aucun créneau libre : ajoutez des horaires ou rouvrez des jours.
          </p>
        )}
      </div>
    </section>
  );
}
