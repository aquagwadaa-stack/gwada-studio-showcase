import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { cheminPublic } from "@/lib/langue";
import { sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

const BASE_URL = "https://gwadawebstudio.fr";

// À changer quand le contenu des pages change vraiment : Google s'en sert pour revenir les lire.
const DERNIERE_MISE_A_JOUR = "2026-12-04";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const router = await getRouterInstance();
        // Chaque page existe aussi en anglais, sous /en (voir src/lib/langue.ts).
        const entries: SitemapEntry[] = sitemapStaticPaths(router).flatMap((path) =>
          (["fr", "en"] as const).map((langue) => ({
            path: cheminPublic(path, langue),
            lastmod: DERNIERE_MISE_A_JOUR,
          })),
        );
        // Add queries for dynamic pages selected for SEO, using sitemapPathForLocation.
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
