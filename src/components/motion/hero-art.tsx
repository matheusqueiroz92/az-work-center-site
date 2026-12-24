import Image from "next/image";
import type { CSSProperties } from "react";

import { HeroBuild } from "@/components/motion/hero-build";
import type { HeroBuildSheet } from "@/components/motion/hero-build";
import { HeroLoop } from "@/components/motion/hero-loop";
import type { HeroLoopSources } from "@/components/motion/hero-loop";

import "@/styles/solution-base.css";

/* A ilustração tem duas camadas do mesmo tamanho: a base e a peça vermelha,
   que entra uma vez quando a página abre. Com `build`, a base também é montada
   peça por peça antes disso. Com `loop`, a base é o primeiro quadro de um ciclo
   contínuo e não há peça separada. */
export type HeroArtLayers = {
  base: string;
  piece?: string;
  loop?: HeroLoopSources;
  build?: HeroBuildSheet;
  width: number;
  height: number;
};

export function HeroArt({
  layers,
  sizes,
}: {
  layers: HeroArtLayers;
  sizes: string;
}) {
  const { base, piece, loop, build, ...size } = layers;

  return (
    <div
      data-solution-hero-art=""
      data-hero-build={build ? "idle" : undefined}
      style={
        {
          aspectRatio: `${size.width} / ${size.height}`,
          "--build-end": build ? `${build.end}ms` : undefined,
        } as CSSProperties
      }
    >
      {build ? <HeroBuild sheet={build} /> : null}
      <Image
        src={base}
        alt=""
        {...size}
        priority
        fetchPriority="high"
        sizes={sizes}
      />
      {piece ? (
        <Image
          data-solution-hero-piece=""
          src={piece}
          alt=""
          {...size}
          priority
          sizes={sizes}
        />
      ) : null}
      {loop ? <HeroLoop sources={loop} /> : null}
    </div>
  );
}
