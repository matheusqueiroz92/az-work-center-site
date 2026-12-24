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
import { CampaignScreen, SiteScreen, StoreScreen } from "./web-format-screens";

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
      <WebFormats content={narrative.formats} />
      <TrafficBase content={narrative.traffic} />

      <Section
        surface="dark"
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

function WebFormats({ content }: { content: WebNarrative["formats"] }) {
  const formats = [
    { key: "site", screen: <SiteScreen />, ...content.site },
    { key: "campaign", screen: <CampaignScreen />, ...content.campaign },
    { key: "store", screen: <StoreScreen />, ...content.store },
  ];

  return (
    <Section
      id="o-que-construimos"
      surface="dark"
      spacing="default"
      aria-labelledby="formatos-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="formatos-titulo"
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

        <ul data-web-formats="">
          {formats.map((format) => (
            <li key={format.key} data-web-format={format.key}>
              <div data-web-format-screen="" aria-hidden="true">
                {format.screen}
              </div>
              <div data-web-format-text="">
                <h3>{format.title}</h3>
                <p>{format.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function TrafficBase({ content }: { content: WebNarrative["traffic"] }) {
  return (
    <Section
      id="quando-anunciar"
      surface="light"
      spacing="default"
      aria-labelledby="trafego-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="trafego-titulo"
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

        <div data-traffic-stack="">
          <Image
            src="/media/solutions/web-growth/traffic-stack.webp"
            alt=""
            width={1200}
            height={1740}
            loading="lazy"
            sizes="(min-width: 54rem) 30rem, 20rem"
          />
          <ul>
            {content.layers.map((layer) => (
              <li key={layer.title}>
                <h3>{layer.title}</h3>
                <p>{layer.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
