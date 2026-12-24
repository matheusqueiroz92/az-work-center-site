"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import { bindHeroBuild } from "@/components/motion/hero-build-runtime";

/* A peça entra depois de `delay` milissegundos, a `from` por cento da própria
   altura: positivo sobe, negativo desce, zero só aparece. `fromX` faz o mesmo na
   horizontal, sobre a largura. As posições,
   na cena e na imagem que reúne todas as peças, são em porcentagem. Uma peça
   cobre as que vêm antes dela na lista. */
export type HeroBuildPart = {
  from: number;
  fromX?: number;
  delay: number;
  left: number;
  top: number;
  width: number;
  height: number;
  sheetWidth: number;
  sheetHeight: number;
  sheetX: number;
  sheetY: number;
};

export type HeroBuildSheet = {
  src: string;
  /* Quando a ilustração completa assume o lugar das peças, em milissegundos. */
  end: number;
  /* Quando a peça vermelha entra. Sem valor, ela é a última. */
  pieceDelay?: number;
  parts: readonly HeroBuildPart[];
};

export function HeroBuild({ sheet }: { sheet: HeroBuildSheet }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = ref.current?.closest("[data-hero-build]");

    return art instanceof HTMLElement
      ? bindHeroBuild(art, sheet.src)
      : undefined;
  }, [sheet.src]);

  return (
    <div ref={ref} data-hero-build-parts="" aria-hidden="true">
      {sheet.parts.map((part) => (
        <span
          key={`${part.left}-${part.top}`}
          data-hero-build-part=""
          style={
            {
              "--part-from": `translate3d(${part.fromX ?? 0}%, ${part.from}%, 0)`,
              "--part-delay": `${part.delay}ms`,
              left: `${part.left}%`,
              top: `${part.top}%`,
              width: `${part.width}%`,
              height: `${part.height}%`,
              backgroundSize: `${part.sheetWidth}% ${part.sheetHeight}%`,
              backgroundPosition: `${part.sheetX}% ${part.sheetY}%`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
