import { createFileRoute } from "@tanstack/react-router";
import { SeoLanding } from "@/components/site/SeoLanding";
import { landingHead, landingPages } from "@/lib/landing-pages";
import { langueDe } from "@/lib/langue";

const page = landingPages.restaurant;

export const Route = createFileRoute("/site-internet-restaurant")({
  staticData: { sitemap: true },
  head: ({ match }) => landingHead(page, langueDe(match.search)),
  component: () => <SeoLanding page={page} />,
});
