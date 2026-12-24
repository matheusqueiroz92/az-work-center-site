import Image from "next/image";

import type { SolutionSlug } from "@/types/content";

/* Cena de cada solução, no mesmo enquadramento, com fundo transparente. */
export function ServiceStoryArt({
  slug,
  sizes = "(min-width: 80rem) 44rem, 56vw",
}: {
  slug: SolutionSlug;
  sizes?: string;
}) {
  return (
    <div data-service-story-art={slug} aria-hidden="true">
      <Image
        src={`/media/home/atuacao-${slug}.webp`}
        alt=""
        width={1240}
        height={1000}
        sizes={sizes}
      />
    </div>
  );
}
