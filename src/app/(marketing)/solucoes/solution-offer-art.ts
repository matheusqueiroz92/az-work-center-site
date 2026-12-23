import type { SolutionSlug } from "@/types/content";

export const solutionOfferArtSize = {
  width: 1254,
  height: 1254,
} as const;

export const solutionOfferArt = {
  "sistemas-sob-medida": "/media/solutions/solution-sistemas-sob-medida.webp",
  "automacao-inteligencia-artificial":
    "/media/solutions/solution-automacao-ia.webp",
  "produtos-digitais-mvp": "/media/solutions/solution-produtos-digitais.webp",
  "web-growth": "/media/solutions/solution-web-vendas.webp",
} as const satisfies Record<SolutionSlug, string>;

/** Fallback de 1×1 para o `<img>` quando o `<source media>` não corresponde. */
export const solutionOfferArtFallback =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
