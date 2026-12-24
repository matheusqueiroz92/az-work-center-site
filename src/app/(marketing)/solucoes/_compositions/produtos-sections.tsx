import Image from "next/image";

import { ContextualCta } from "@/components/internal/contextual-cta";
import { FaqBlock } from "@/components/internal/faq-block";
import { RelatedSolutions } from "@/components/internal/related-solutions";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { listRelatedSolutions } from "@/lib/solutions";
import type { ProductNarrative, SolutionPage } from "@/types/content";

import {
  MvpScreen,
  PrototypeScreen,
  SaasScreen,
} from "./produtos-phase-screens";

import "@/styles/produtos-digitais.css";

const ancestors = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
] as const;

export function ProdutosSections({ solution }: { solution: SolutionPage }) {
  const related = listRelatedSolutions(solution.relatedSlugs);
  const narrative = solution.productNarrative;

  return (
    <>
      <ProdutosHero solution={solution} />

      {narrative ? <FirstVersion content={narrative.firstVersion} /> : null}
      {narrative ? <ProductPhases content={narrative.phases} /> : null}
      {narrative ? <ProductSituations content={narrative.situations} /> : null}
      {narrative ? <AfterLaunch content={narrative.afterLaunch} /> : null}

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

const heroArt = { width: 1680, height: 1344 } as const;
const heroArtSizes = "(min-width: 80rem) 38rem, (min-width: 54rem) 46vw, 92vw";

function ProdutosHero({ solution }: { solution: SolutionPage }) {
  return (
    <Section
      as="header"
      data-produtos-hero=""
      surface="dark"
      spacing="default"
      aria-labelledby="solucao-titulo"
    >
      <Container data-produtos-frame="">
        <div data-produtos-hero-layout="">
          <div data-produtos-hero-copy="">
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
              <ButtonLink href="#primeira-versao" variant="secondary" size="lg">
                Ver como funciona
              </ButtonLink>
            </div>
          </div>

          <figure data-produtos-hero-figure="">
            <div data-produtos-hero-art="">
              <Image
                src="/media/solutions/produtos-digitais-mvp/product-base.webp"
                alt=""
                {...heroArt}
                priority
                fetchPriority="high"
                sizes={heroArtSizes}
              />
              <Image
                data-produtos-hero-piece=""
                src="/media/solutions/produtos-digitais-mvp/product-first-version.webp"
                alt=""
                {...heroArt}
                priority
                sizes={heroArtSizes}
              />
            </div>
            <figcaption data-produtos-hero-legend="" className="text-small">
              <span data-legend="now">Primeira versão, já em uso</span>
              <span data-legend="next">Recursos que entram depois</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}

function FirstVersion({
  content,
}: {
  content: ProductNarrative["firstVersion"];
}) {
  const stages = [
    {
      key: "now",
      ...content.now,
      image: {
        src: "/media/solutions/produtos-digitais-mvp/first-version-now.webp",
        width: 968,
        height: 600,
      },
    },
    {
      key: "later",
      ...content.later,
      image: {
        src: "/media/solutions/produtos-digitais-mvp/first-version-later.webp",
        width: 1232,
        height: 600,
      },
    },
  ] as const;

  return (
    <Section
      id="primeira-versao"
      surface="light"
      spacing="default"
      aria-labelledby="primeira-versao-titulo"
      data-first-version=""
    >
      <Container data-produtos-frame="">
        <div data-produtos-intro="">
          <SectionHeading
            id="primeira-versao-titulo"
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

        {/* As duas imagens são metades da mesma cena: lado a lado no desktop,
            cada uma acima da própria lista no celular. */}
        <div data-first-version-stages="">
          {stages.map((stage) => (
            <div key={stage.key} data-first-version-stage={stage.key}>
              <Image
                {...stage.image}
                alt=""
                loading="lazy"
                sizes="(min-width: 80rem) 45rem, (min-width: 54rem) 56vw, 92vw"
              />
              <div data-first-version-text="">
                <h3 data-legend={stage.key === "now" ? "now" : "next"}>
                  {stage.title}
                </h3>
                <ul>
                  {stage.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ProductPhases({ content }: { content: ProductNarrative["phases"] }) {
  const phases = [
    { key: "prototype", ...content.prototype, screen: <PrototypeScreen /> },
    { key: "mvp", ...content.mvp, screen: <MvpScreen /> },
    { key: "saas", ...content.saas, screen: <SaasScreen /> },
  ];

  return (
    <Section
      id="do-prototipo-ao-saas"
      surface="dark"
      spacing="default"
      aria-labelledby="etapas-produto-titulo"
      data-product-phases=""
    >
      <Container data-produtos-frame="">
        <div data-produtos-intro="">
          <SectionHeading
            id="etapas-produto-titulo"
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

        <ol data-product-phase-list="">
          {phases.map((phase) => (
            <li key={phase.key} data-product-phase={phase.key}>
              <div data-product-phase-screen="" aria-hidden="true">
                {phase.screen}
              </div>
              <div data-product-phase-text="">
                <h3>{phase.title}</h3>
                <p data-product-phase-question="">{phase.question}</p>
                <p>{phase.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="text-small text-muted-foreground mt-10">
          {content.caption}
        </p>
      </Container>
    </Section>
  );
}

const phaseOrder = ["prototype", "mvp", "saas"] as const;

function ProductSituations({
  content,
}: {
  content: ProductNarrative["situations"];
}) {
  return (
    <Section
      id="quando-faz-sentido"
      surface="light"
      spacing="default"
      aria-labelledby="situacoes-titulo"
      data-product-situations=""
    >
      <Container data-produtos-frame="">
        <div data-produtos-intro="">
          <SectionHeading
            id="situacoes-titulo"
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

        <ul data-situation-list="">
          {content.items.map((item) => (
            <li key={item.situation} data-situation="">
              <h3>{item.situation}</h3>
              <div data-situation-answer="">
                {/* As três etapas da seção anterior, com o ponto de partida marcado. */}
                <span data-situation-track="" aria-hidden="true">
                  {phaseOrder.map((phase) => (
                    <span
                      key={phase}
                      data-current={phase === item.phase ? "" : undefined}
                    />
                  ))}
                </span>
                <div>
                  <p data-situation-start="">{item.start}</p>
                  <p>{item.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

const launchArt = { width: 1448, height: 952 } as const;
const launchArtSizes =
  "(min-width: 80rem) 40rem, (min-width: 54rem) 52vw, 92vw";

function AfterLaunch({
  content,
}: {
  content: ProductNarrative["afterLaunch"];
}) {
  return (
    <Section
      id="depois-do-lancamento"
      surface="dark"
      spacing="default"
      aria-labelledby="depois-lancamento-titulo"
      data-after-launch=""
    >
      <Container data-produtos-frame="">
        <div data-after-launch-layout="">
          <div data-after-launch-art="">
            <Image
              src="/media/solutions/produtos-digitais-mvp/after-launch-base.webp"
              alt=""
              {...launchArt}
              loading="lazy"
              sizes={launchArtSizes}
            />
            <Image
              data-after-launch-piece=""
              src="/media/solutions/produtos-digitais-mvp/after-launch-piece.webp"
              alt=""
              {...launchArt}
              loading="lazy"
              sizes={launchArtSizes}
            />
          </div>

          <div data-after-launch-copy="">
            <SectionHeading
              id="depois-lancamento-titulo"
              as="h2"
              size="h2"
              maxWidth="editorial"
              eyebrow={content.eyebrow}
              title={content.title}
            />
            <p className="text-body-lg text-muted-foreground max-w-content">
              {content.text}
            </p>
            <ol data-after-launch-steps="">
              {content.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="text-small text-muted-foreground">{content.note}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
