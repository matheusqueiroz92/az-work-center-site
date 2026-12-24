"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import { bindHeroBuild } from "@/components/motion/hero-build-runtime";

/* Posição de cada peça na cena e na imagem que reúne todas, em porcentagem. */
export type HeroBuildPart = {
  kind: "step" | "block";
  step: number;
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
          key={`${part.kind}-${part.step}`}
          data-hero-build-part={part.kind}
          style={
            {
              "--step": part.step,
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
