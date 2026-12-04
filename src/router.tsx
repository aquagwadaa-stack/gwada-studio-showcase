import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { reecritureLangue } from "./lib/langue";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    defaultViewTransition: true,
    defaultPreloadStaleTime: 0,
    // Version anglaise sous /en (voir src/lib/langue.ts).
    rewrite: reecritureLangue,
  });

  return router;
};
