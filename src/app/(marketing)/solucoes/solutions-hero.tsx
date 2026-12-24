import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { solutionsIndex } from "@/content/solutions-index";

import "@/styles/solucoes.css";

const solutionsHeroDesktopMedia = "(min-width: 1024px)";

const solutionsHeroDesktop = {
  src: "/media/solutions/solutions-hero-modules-desktop.webp",
  width: 1672,
  height: 941,
} as const;

const solutionsHeroMobile = {
  src: "/media/solutions/solutions-hero-modules-mobile.webp",
  width: 941,
  height: 1672,
} as const;

function ExploreArrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M8 3.5v9M4.5 9.5 8 13l3.5-3.5" />
    </svg>
  );
}

/* As duas camadas usam o mesmo arquivo: a de cima, apagada, some na abertura. */
function SolutionsHeroPicture({ unlit = false }: { unlit?: boolean }) {
  return (
    <picture data-solutions-art-unlit={unlit ? "" : undefined}>
      <source
        media={solutionsHeroDesktopMedia}
        srcSet={solutionsHeroDesktop.src}
        width={solutionsHeroDesktop.width}
        height={solutionsHeroDesktop.height}
        data-solutions-hero-source="desktop"
      />
      <img
        src={solutionsHeroMobile.src}
        alt=""
        width={solutionsHeroMobile.width}
        height={solutionsHeroMobile.height}
        data-solutions-hero-media=""
        decoding="async"
        fetchPriority="high"
        draggable={false}
      />
    </picture>
  );
}

export function SolutionsHero() {
  return (
    <Section
      surface="dark"
      spacing="compact"
      aria-labelledby="solucoes-titulo"
      data-solutions-hero=""
      className="py-0"
    >
      <div data-solutions-art="" aria-hidden="true">
        <SolutionsHeroPicture />
        <SolutionsHeroPicture unlit />
        <div data-solutions-art-shade="" />
      </div>
      <Container data-solutions-copy="" className="relative z-10">
        <div data-solutions-copy-column="">
          <SectionHeading
            id="solucoes-titulo"
            as="h1"
            size="display-md"
            maxWidth="none"
            className="gap-5"
            eyebrow={solutionsIndex.eyebrow}
            title={solutionsIndex.title}
            description={solutionsIndex.text}
          />
          <TextLink
            href={solutionsIndex.explore.href}
            data-solutions-explore=""
            className="min-h-touch mt-6 inline-flex items-center gap-2"
          >
            {solutionsIndex.explore.label}
            <ExploreArrow />
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}
