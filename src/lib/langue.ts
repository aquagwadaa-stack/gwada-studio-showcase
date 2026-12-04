import { useRouterState, type LocationRewrite } from "@tanstack/react-router";

/**
 * Le site existe en français (langue de référence) et en anglais.
 *
 * L'anglais vit sous /en : /en/contact affiche la page /contact en anglais. En interne, le
 * routeur voit /contact avec « ?lang=en », que la racine garde d'une page à l'autre ; à la
 * sortie, l'adresse redevient /en/contact. Aucune page n'a donc besoin d'être dupliquée :
 * chaque texte s'écrit à côté de sa traduction, avec t("Bonjour", "Hello").
 */
export type Langue = "fr" | "en";

export const LANGUES: Langue[] = ["fr", "en"];

export const reecritureLangue: LocationRewrite = {
  input: ({ url }) => {
    const chemin = url.pathname;
    if (chemin !== "/en" && !chemin.startsWith("/en/")) return undefined;
    url.pathname = chemin === "/en" ? "/" : chemin.slice(3);
    url.searchParams.set("lang", "en");
    return url;
  },
  output: ({ url }) => {
    if (url.searchParams.get("lang") !== "en") return undefined;
    url.searchParams.delete("lang");
    url.pathname = url.pathname === "/" ? "/en" : `/en${url.pathname}`;
    return url;
  },
};

/** Langue lue dans les paramètres de recherche d'une route (pour les balises <head>). */
export function langueDe(search: unknown): Langue {
  return (search as { lang?: unknown } | null)?.lang === "en" ? "en" : "fr";
}

/** Langue de la page affichée. */
export function useLangue(): Langue {
  return useRouterState({ select: (etat) => langueDe(etat.location.search) });
}

/** Choisit entre le texte français et sa traduction : t("Bonjour", "Hello"). */
export function traduire(langue: Langue) {
  return <T>(fr: T, en: T): T => (langue === "en" ? en : fr);
}

/** Raccourci pour les composants : const t = useT(); t("Bonjour", "Hello"). */
export function useT() {
  return traduire(useLangue());
}

/** Adresse publique d'une page dans une langue : « /contact » → « /en/contact ». */
export function cheminPublic(chemin: string, langue: Langue) {
  if (langue === "fr") return chemin;
  return chemin === "/" ? "/en" : `/en${chemin}`;
}
