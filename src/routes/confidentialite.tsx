import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { contactInfo } from "@/lib/contact-info";
import { langueDe, useLangue, useT } from "@/lib/langue";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/confidentialite")({
  staticData: { sitemap: true },
  head: ({ match }) =>
    pageHead(
      {
        path: "/confidentialite",
        title: "Confidentialité — Gwada Web Studio",
        description: "Comment Gwada Web Studio utilise et protège vos données personnelles.",
        en: {
          title: "Privacy — Gwada Web Studio",
          description: "How Gwada Web Studio uses and protects your personal data.",
        },
      },
      langueDe(match.search),
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  const t = useT();
  const langue = useLangue();
  return (
    <LegalPage
      title={t("Confidentialité", "Privacy")}
      updated={t("décembre 2026", "December 2026")}
    >
      {langue === "en" && (
        <p className="-mt-4 text-sm leading-relaxed text-white/60">
          This English translation is provided for convenience. The French version prevails.
        </p>
      )}
      <LegalSection
        title={t("Qui est responsable de vos données", "Who is responsible for your data")}
      >
        <p>
          {t(
            `Louis Aubry, entrepreneur individuel (EI), nom commercial Gwada Web Studio, 9 Résidence Carriacou, 97118 Saint-François, Guadeloupe. Contact : ${contactInfo.email}.`,
            `Louis Aubry, sole trader (entrepreneur individuel, EI), trading as Gwada Web Studio, 9 Résidence Carriacou, 97118 Saint-François, Guadeloupe, France. Contact: ${contactInfo.email}.`,
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Quand vous remplissez un formulaire", "When you fill in a form")}>
        <p>
          {t(
            "Je reçois ce que vous indiquez : nom du commerce ou prénom, activité, ville, téléphone, e-mail, lien vers votre site ou vos réseaux, et votre message. Les champs marqués comme obligatoires sont nécessaires pour vous répondre ou préparer votre démonstration.",
            "I receive what you enter: business name or first name, line of business, town, phone, email, link to your website or social pages, and your message. Fields marked as required are needed to reply to you or to prepare your demo.",
          )}
        </p>
        <p>
          {t(
            "Quand vous prenez rendez-vous, je reçois aussi le créneau choisi, le format (visio ou appel) et le fuseau horaire de votre appareil, pour vous afficher les bonnes heures.",
            "When you book a call, I also receive the time slot you chose, the format (video or phone call) and your device’s time zone, so that the right times are shown to you.",
          )}
        </p>
        <p>
          {t(
            "Ces données servent uniquement à répondre à votre demande et à suivre notre échange, sur la base de votre demande. Elles sont conservées 3 ans après notre dernier échange, sauf si un contrat impose une durée plus longue.",
            "This data is only used to reply to your request and to follow up on our exchange, on the basis of your request. It is kept for 3 years after our last exchange, unless a contract requires a longer period.",
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Si je vous ai contacté en premier", "If I contacted you first")}>
        <p>
          {t(
            "Je prospecte des professionnels au sujet de leur activité, sur la base de mon intérêt légitime à faire connaître mes services. J’utilise des coordonnées professionnelles publiques, trouvées sur les fiches d’établissement Google, les sites internet et les réseaux sociaux : nom du commerce, métier, commune, téléphone, e-mail, liens.",
            "I reach out to professionals about their business, on the basis of my legitimate interest in making my services known. I use public business contact details, found on Google Business Profiles, websites and social media: business name, trade, town, phone, email, links.",
          )}
        </p>
        <p>
          {t(
            "Vous pouvez refuser à tout moment, par une simple réponse. Votre fiche est alors bloquée et vous n’êtes plus contacté. Les fiches jamais utilisées sont effacées après 30 jours, les prospects sans suite 3 ans après le dernier contact. La liste des personnes qui ont refusé est conservée pour que ce refus reste respecté.",
            "You can refuse at any time with a simple reply. Your record is then blocked and you are no longer contacted. Records never used are deleted after 30 days, and prospects with no follow-up 3 years after the last contact. The list of people who refused is kept so that their refusal keeps being respected.",
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Qui reçoit vos données", "Who receives your data")}>
        <p>
          {t(
            "Vos données ne sont ni vendues ni louées. Elles passent uniquement par les prestataires techniques nécessaires : hébergement et base de suivi, messagerie, envoi des formulaires, WhatsApp si vous m’écrivez par ce canal, et Zoom pour les rendez-vous en visio. Certains de ces services peuvent traiter des données hors de l’Union européenne.",
            "Your data is neither sold nor rented. It only goes through the necessary technical providers: hosting and follow-up database, email, form delivery, WhatsApp if you write to me there, and Zoom for video calls. Some of these services may process data outside the European Union.",
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Vos droits", "Your rights")}>
        <p>
          {t(
            `Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur limitation ou leur portabilité, et vous opposer à leur utilisation. Écrivez à ${contactInfo.email}. Vous pouvez aussi saisir la CNIL (cnil.fr).`,
            `You can ask to access, correct, delete, restrict or port your data, and object to its use. Write to ${contactInfo.email}. You can also contact the CNIL, the French data protection authority (cnil.fr).`,
          )}
        </p>
      </LegalSection>
      <LegalSection title={t("Cookies et mesure des publicités", "Cookies and ad measurement")}>
        <p>
          {t(
            "Avec votre accord, Google Ads, chargé via Google Tag Manager, mesure les visites issues de nos publicités et les demandes envoyées avec succès. Le suivi publicitaire reste désactivé tant que vous n’avez pas accepté. Refuser ne change pas le fonctionnement des formulaires ni l’accès au site.",
            "With your consent, Google Ads, loaded through Google Tag Manager, measures visits coming from our ads and requests sent successfully. Ad tracking stays off until you accept. Declining does not change how the forms work or your access to the site.",
          )}
        </p>
        <p>
          {t(
            "Pour une demande envoyée, nous transmettons le type de formulaire et un identifiant technique aléatoire. Google reçoit aussi les informations techniques nécessaires à la mesure : page consultée, identifiants publicitaires, adresse IP et informations du navigateur. Nous ne transmettons pas les noms, e-mails, téléphones ni messages saisis dans les formulaires. La personnalisation publicitaire et le partage de ces coordonnées pour les conversions améliorées sont désactivés.",
            "For a request that is sent, we pass on the type of form and a random technical identifier. Google also receives the technical information needed for measurement: page viewed, advertising identifiers, IP address and browser information. We do not pass on the names, emails, phone numbers or messages entered in the forms. Ad personalisation and sharing these details for enhanced conversions are turned off.",
          )}
        </p>
        <p>
          {t(
            "Votre choix est conservé pendant six mois dans votre navigateur. Vous pouvez le modifier ou retirer votre accord à tout moment via « Préférences cookies », en bas de chaque page. Le retrait arrête le suivi publicitaire pour les prochaines visites. Google peut traiter les données de mesure hors de l’Union européenne. Pour en savoir plus, consultez la ",
            "Your choice is kept for six months in your browser. You can change it or withdraw your consent at any time through “Cookie preferences”, at the bottom of every page. Withdrawing stops ad tracking for future visits. Google may process measurement data outside the European Union. To learn more, see ",
          )}
          <a href="https://policies.google.com/privacy" className="underline underline-offset-2">
            {t("politique de confidentialité de Google", "Google’s privacy policy")}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
