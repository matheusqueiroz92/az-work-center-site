import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { HeroBuild } from "@/components/motion/hero-build";
import type { HeroBuildSheet } from "@/components/motion/hero-build";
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
   que entra uma vez quando a página abre. Com `build`, a base também é montada
   peça por peça antes disso. */
export type SolutionHeroLayers = {
  base: string;
  piece: string;
  build?: HeroBuildSheet;
  width: number;
  height: number;
};

export function SolutionHero({
  solution,
  layers,
  nextHref,
  showBreadcrumb = true,
}: {
  solution: Pick<SolutionPage, "title" | "intro"> & { slug: string };
  layers: SolutionHeroLayers;
  nextHref: `#${string}`;
  showBreadcrumb?: boolean;
}) {
  const { base, piece, build, ...size } = layers;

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
            {showBreadcrumb ? (
              <Breadcrumb
                items={solutionAncestors}
                current={solution.title}
                className="max-w-full"
              />
            ) : null}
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
                Ver como funciona
              </ButtonLink>
            </div>
          </div>

          <div
            data-solution-hero-art=""
            data-hero-build={build ? "idle" : undefined}
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
          >
            {build ? <HeroBuild sheet={build} /> : null}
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
