import { createFileRoute } from "@tanstack/react-router";
import { SeoLanding } from "@/components/site/SeoLanding";
import { landingHead, landingPages } from "@/lib/landing-pages";
import { langueDe } from "@/lib/langue";

const page = landingPages.guadeloupe;

export const Route = createFileRoute("/creation-site-internet-guadeloupe")({
  staticData: { sitemap: true },
  head: ({ match }) => landingHead(page, langueDe(match.search)),
  component: () => <SeoLanding page={page} />,
});
