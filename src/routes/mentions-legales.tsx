import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { contactInfo } from "@/lib/contact-info";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mentions-legales")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/mentions-legales",
        title: "Mentions légales — Gwada Web Studio",
        description: "Mentions légales du site gwadawebstudio.fr.",
        en: {
          title: "Legal notice — Gwada Web Studio",
          description: "Legal notice for the gwadawebstudio.fr website.",
        },
      },
      langueDe(match.search),
    ),
  component: LegalNoticePage,
});

function LegalNoticePage() {
  const t = useT();
  const langue = useLangue();
  return (
    <LegalPage
      title={t("Mentions légales", "Legal notice")}
      updated={t("novembre 2026", "November 2026")}
    >
      {langue === "en" && (
        <p className="-mt-4 text-sm leading-relaxed text-white/60">
          This English translation is provided for convenience. The French version prevails.
        </p>
      )}
      <LegalSection title={t("Éditeur du site", "Website publisher")}>
        <p>
          {t(
            "Louis Aubry, entrepreneur individuel (EI), nom commercial Gwada Web Studio.",
            "Louis Aubry, sole trader (entrepreneur individuel, EI), trading as Gwada Web Studio.",
          )}
          <br />9 Résidence Carriacou, 97118 Saint-François, Guadeloupe
          {t(".", ", France.")}
          <br />
          {t(
            "SIREN 102 386 141 R.C.S. Pointe-à-Pitre.",
            "SIREN 102 386 141, Pointe-à-Pitre Trade and Companies Register (R.C.S.).",
          )}
          <br />
          {t(
            "TVA non applicable, art. 293 B du CGI.",
            "VAT not applicable, article 293 B of the French General Tax Code (CGI).",
          )}
        </p>
        <p>
          {t("E-mail : ", "Email: ")}
          {contactInfo.email}
          <br />
          {t("Téléphone : ", "Phone: ")}
          {t(contactInfo.phone, `+33 ${contactInfo.phone.slice(1)}`)}
        </p>
        <p>
          {t("Directeur de la publication : Louis Aubry.", "Publication director: Louis Aubry.")}
        </p>
      </LegalSection>
      <LegalSection title={t("Hébergement", "Hosting")}>
        <p>
          {t(
            "Le site est hébergé par Lovable Labs Incorporated, 1 Lincoln St, Boston, MA 02111, États-Unis (support@lovable.dev). Les demandes envoyées par les formulaires sont enregistrées dans Lovable Cloud, sur l’infrastructure de Supabase.",
            "The website is hosted by Lovable Labs Incorporated, 1 Lincoln St, Boston, MA 02111, United States (support@lovable.dev). Requests sent through the forms are stored in Lovable Cloud, on Supabase’s infrastructure.",
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Propriété intellectuelle", "Intellectual property")}>
        <p>
          {t(
            "Les textes, visuels et éléments graphiques de ce site appartiennent à Gwada Web Studio ou à leurs auteurs. Toute reproduction demande une autorisation écrite. Les noms et sites des clients cités restent leur propriété.",
            "The texts, visuals and graphic elements of this website belong to Gwada Web Studio or to their authors. Any reproduction requires written permission. The names and websites of the clients mentioned remain their property.",
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Données personnelles", "Personal data")}>
        <p>
          {t(
            "Le traitement de vos données est décrit dans la ",
            "How your data is handled is described in the ",
          )}
          <Link to="/confidentialite" className="text-[#54d7c8] underline underline-offset-2">
            {t("politique de confidentialité", "privacy policy")}
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
