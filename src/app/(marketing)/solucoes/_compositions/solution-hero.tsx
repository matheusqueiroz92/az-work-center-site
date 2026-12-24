import Image from "next/image";
import type { ComponentProps } from "react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import type { SolutionPage } from "@/types/content";

import "@/styles/solution-base.css";

const solutionAncestors = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
] as const;

const artSizes = "(min-width: 80rem) 38rem, (min-width: 54rem) 46vw, 92vw";

/* A ilustração tem duas camadas do mesmo tamanho: a base e a peça vermelha,
   que entra uma vez quando a página abre. */
export type SolutionHeroLayers = {
  base: string;
  piece: string;
  width: number;
  height: number;
};

export function SolutionHero({
  solution,
  layers,
  nextHref,
  nextLabel = "Ver como funciona",
  ancestors = solutionAncestors,
}: {
  solution: Pick<SolutionPage, "title" | "intro"> & { slug: string };
  layers: SolutionHeroLayers;
  nextHref: `#${string}`;
  nextLabel?: string;
  ancestors?: ComponentProps<typeof Breadcrumb>["items"];
}) {
  const { base, piece, ...size } = layers;

  return (
    <Section
      as="header"
      data-solution-hero={solution.slug}
      surface="dark"
      spacing="default"
      aria-labelledby="solucao-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-hero-layout="">
          <div data-solution-hero-copy="">
            <Breadcrumb
              items={ancestors}
              current={solution.title}
              className="max-w-full"
            />
            <SectionHeading
              id="solucao-titulo"
              as="h1"
              size="display-md"
              maxWidth="none"
              eyebrow={solution.title}
              title={solution.intro.headline}
              description={solution.intro.text}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contato" size="lg">
                Solicitar diagnóstico
              </ButtonLink>
              <ButtonLink href={nextHref} variant="secondary" size="lg">
                {nextLabel}
              </ButtonLink>
            </div>
          </div>

          <div
            data-solution-hero-art=""
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
          >
            <Image
              src={base}
              alt=""
              {...size}
              priority
              fetchPriority="high"
              sizes={artSizes}
            />
            <Image
              data-solution-hero-piece=""
              src={piece}
              alt=""
              {...size}
              priority
              sizes={artSizes}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
