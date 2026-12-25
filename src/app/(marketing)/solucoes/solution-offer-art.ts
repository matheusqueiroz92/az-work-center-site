import type { SolutionSlug } from "@/types/content";

export const solutionOfferArtSize = {
  width: 1200,
  height: 900,
} as const;

/* Um objeto próprio por solução, diferente dos usados na Home e nas páginas internas. */
export const solutionOfferArt = {
  "sistemas-sob-medida": "/media/solutions/indice-sistemas-sob-medida.webp",
  "automacao-inteligencia-artificial":
    "/media/solutions/indice-automacao-inteligencia-artificial.webp",
  "produtos-digitais-mvp": "/media/solutions/indice-produtos-digitais-mvp.webp",
  "web-growth": "/media/solutions/indice-web-growth.webp",
} as const satisfies Record<SolutionSlug, string>;
