import Image from "next/image";

import { ContextualCta } from "@/components/internal/contextual-cta";
import { EditorialList } from "@/components/internal/editorial-list";
import { FaqBlock } from "@/components/internal/faq-block";
import { RelatedSolutions } from "@/components/internal/related-solutions";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { listRelatedSolutions } from "@/lib/solutions";
import type { SolutionPage, WebNarrative } from "@/types/content";

import { SolutionHero } from "./solution-hero";

import "@/styles/web-vendas.css";

const heroLayers = {
  base: "/media/solutions/web-growth/hero-base.webp",
  piece: "/media/solutions/web-growth/hero-conversion.webp",
  width: 1532,
  height: 960,
} as const;

export function WebGrowthSections({ solution }: { solution: SolutionPage }) {
  const related = listRelatedSolutions(solution.relatedSlugs);
  const narrative = solution.webNarrative;

  if (!narrative) {
    return null;
  }

  return (
    <>
      <SolutionHero
        solution={solution}
        layers={heroLayers}
        nextHref="#da-visita-ao-pedido"
      />

      <VisitJourney content={narrative.journey} />

      <Section
        surface="dark"
        spacing="default"
        aria-labelledby="sintomas-titulo"
      >
        <Container>
          <SectionHeading
            id="sintomas-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title="Quando a presença digital ainda não conduz"
          />
          <EditorialList className="mt-12" items={solution.symptoms} />
        </Container>
      </Section>

      <Section
        surface="light"
        spacing="default"
        aria-labelledby="resultados-titulo"
      >
        <Container>
          <SectionHeading
            id="resultados-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title="Resultados esperados"
            description="Sem promessa de vendas e sem tráfego vendido isolado."
          />
          <EditorialList className="mt-12" items={solution.outcomes} />
        </Container>
      </Section>

      <Section
        surface="light"
        spacing="default"
        aria-labelledby="capacidades-titulo"
      >
        <Container>
          <SectionHeading
            id="capacidades-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title="Capacidades"
          />
          <EditorialList className="mt-12" items={solution.capabilities} />
        </Container>
      </Section>

      <Section
        surface="dark"
        spacing="default"
        aria-labelledby="exemplos-titulo"
      >
        <Container>
          <SectionHeading
            id="exemplos-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title="Exemplos de aplicação"
          />
          <EditorialList className="mt-12" items={solution.examples} />
        </Container>
      </Section>

      <Section
        surface="light"
        spacing="narrative"
        aria-labelledby="metodo-titulo"
      >
        <Container width="editorial">
          <SectionHeading
            id="metodo-titulo"
            as="h2"
            size="h2"
            title={solution.process.title}
            description={solution.process.text}
          />
          <EditorialList
            className="mt-12"
            items={solution.process.steps}
            numbered
          />
        </Container>
      </Section>

      <RelatedSolutions solutions={related} titleId="relacionadas-titulo" />
      <FaqBlock
        title="Perguntas frequentes"
        items={solution.faqs}
        idPrefix={`faq-${solution.slug}`}
        titleId="faq-solucao-titulo"
      />
      <ContextualCta
        title={solution.cta.title}
        text={solution.cta.text}
        action={solution.cta.action}
        titleId="cta-solucao-titulo"
      />
    </>
  );
}

/* As três imagens são partes iguais da mesma cena. */
const journeyArt = [
  "/media/solutions/web-growth/journey-presence.webp",
  "/media/solutions/web-growth/journey-measure.webp",
  "/media/solutions/web-growth/journey-conversion.webp",
] as const;

function VisitJourney({ content }: { content: WebNarrative["journey"] }) {
  return (
    <Section
      id="da-visita-ao-pedido"
      surface="light"
      spacing="default"
      aria-labelledby="jornada-titulo"
      data-visit-journey=""
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="jornada-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={content.eyebrow}
            title={content.title}
          />
          <p className="text-body-lg text-muted-foreground max-w-content">
            {content.text}
          </p>
        </div>

        <ol data-visit-stages="">
          {content.stages.map((stage, index) => (
            <li key={stage.title}>
              <Image
                src={journeyArt[index]!}
                alt=""
                width={800}
                height={500}
                loading="lazy"
                sizes="(min-width: 80rem) 25rem, (min-width: 48rem) 33vw, 92vw"
              />
              <div data-visit-stage-text="">
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
