import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AccordionList } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button-link";
import { TextLink } from "@/components/ui/text-link";
import { listRelatedSolutions } from "@/lib/solutions";
import type { AutomationNarrative, SolutionPage } from "@/types/content";

import { SolutionHero } from "./solution-hero";

import "@/styles/automacao.css";

const heroLayers = {
  base: "/media/solutions/automacao-inteligencia-artificial/hero-base.webp",
  piece: "/media/solutions/automacao-inteligencia-artificial/hero-gate.webp",
  width: 1392,
  height: 974,
} as const;

export function AutomacaoSections({ solution }: { solution: SolutionPage }) {
  const narrative = solution.automationNarrative;

  if (!narrative) {
    return null;
  }

  return (
    <>
      <SolutionHero
        solution={solution}
        layers={heroLayers}
        nextHref="#fluxo-automacao"
      />

      <Section
        id="fluxo-automacao"
        surface="light"
        spacing="default"
        aria-labelledby="fluxo-titulo"
      >
        <Container>
          <div data-human-flow-layout="">
            <div data-human-flow-intro="">
              <SectionHeading
                id="fluxo-titulo"
                as="h2"
                size="h2"
                maxWidth="editorial"
                eyebrow="Revisão humana"
                title="O fluxo só fecha com validação humana"
              />
              <p className="text-body-lg text-muted-foreground max-w-content">
                A automação cuida do que é previsível. A pessoa responsável
                confere o que muda uma decisão, corrige quando necessário e
                libera o próximo passo.
              </p>
            </div>

            <div data-human-flow-art="" aria-hidden="true">
              <Image
                src="/media/solutions/automacao-inteligencia-artificial/validation.webp"
                alt=""
                width={1388}
                height={710}
                loading="lazy"
                sizes="(min-width: 80rem) 42rem, (min-width: 52rem) 55vw, 92vw"
              />
            </div>
          </div>

          <div data-human-flow-concepts="">
            <div>
              <h3>A automação prepara</h3>
              <p>
                Recebe a mensagem ou documento, organiza os dados e sinaliza o
                que falta.
              </p>
            </div>
            <div>
              <h3>Uma pessoa valida</h3>
              <p>
                Confere risco, prazo e exceções antes de aprovar ou pedir
                ajuste.
              </p>
            </div>
            <div>
              <h3>O fluxo continua</h3>
              <p>
                A decisão fica registrada e a próxima etapa segue com contexto e
                histórico.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <AutomationFitSection solution={solution} />
      <AutomationApplications narrative={narrative} />
      <AutomationProof narrative={narrative} />
      <AutomationClose solution={solution} narrative={narrative} />
    </>
  );
}

function AutomationApplications({
  narrative,
}: {
  narrative: AutomationNarrative;
}) {
  const applications = narrative.applications;

  return (
    <Section
      id="onde-automacao-entra"
      surface="light"
      spacing="default"
      aria-labelledby="aplicacoes-automacao-titulo"
      data-automation-applications=""
    >
      <Container data-automacao-frame="" className="@container">
        <div data-automation-applications-intro="">
          <SectionHeading
            id="aplicacoes-automacao-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={applications.eyebrow}
            title={applications.title}
          />
          <p className="text-body-lg text-muted-foreground max-w-content">
            {applications.text}
          </p>
        </div>

        <div data-automation-application-list="">
          {applications.items.map((item) => (
            <article key={item.title} data-automation-application="">
              <h3>{item.title}</h3>
              <p data-automation-application-description="">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p data-automation-applications-summary="">{applications.summary}</p>
      </Container>
    </Section>
  );
}

function AutomationProof({ narrative }: { narrative: AutomationNarrative }) {
  const proof = narrative.proof;

  return (
    <Section
      id={proof.id}
      surface="dark"
      spacing="default"
      aria-labelledby="robo-demandas-titulo"
      data-automation-proof=""
    >
      <Container data-automacao-frame="" className="@container">
        <div data-automation-proof-intro="">
          <SectionHeading
            id="robo-demandas-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={proof.eyebrow}
            title={proof.title}
          />
          <p className="text-body-lg text-muted-foreground max-w-content">
            {proof.lead}
          </p>
        </div>

        <div data-automation-proof-layout="">
          <div data-automation-proof-story="">
            {proof.chapters.map((chapter) => (
              <article key={chapter.title} data-automation-proof-chapter="">
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
              </article>
            ))}
          </div>

          <AutomationProductView flow={proof.flow} />
        </div>

        <div data-automation-proof-summary="">
          <span>O que muda no fluxo</span>
          <p>{proof.summary}</p>
        </div>
      </Container>
    </Section>
  );
}

function AutomationProductView({
  flow,
}: {
  flow: AutomationNarrative["proof"]["flow"];
}) {
  return (
    <div data-demand-screen="" aria-hidden="true">
      <div data-demand-bar="">
        <strong>Robô de demandas</strong>
        <span>Demanda de exemplo</span>
      </div>
      <div data-demand-body="">
        <ol data-demand-steps="">
          {flow.map((step, index) => (
            <li
              key={step}
              data-current={index === flow.length - 1 ? "" : undefined}
            >
              {step}
            </li>
          ))}
        </ol>
        <div data-demand-draft="">
          <p data-demand-title="">Minuta para conferir</p>
          <dl>
            <div>
              <dt>Solicitante</dt>
              <dd>Identificado</dd>
            </div>
            <div>
              <dt>Documentos</dt>
              <dd>3 recebidos</dd>
            </div>
            <div data-missing="">
              <dt>Prazo</dt>
              <dd>Falta confirmar</dd>
            </div>
          </dl>
          <div data-demand-lines="">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div data-demand-actions="">
            <span>Pedir ajuste</span>
            <span>Aprovar minuta</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutomationClose({
  solution,
  narrative,
}: {
  solution: SolutionPage;
  narrative: AutomationNarrative;
}) {
  const related = narrative.close.related.flatMap((item) => {
    const match = listRelatedSolutions([item.slug]).at(0);

    if (!match) {
      return [];
    }

    return [{ slug: item.slug, href: match.href, title: match.title }];
  });

  return (
    <Section
      id="fechamento-automacao"
      surface="light"
      spacing="compact"
      aria-labelledby="perguntas-automacao-titulo"
      data-automation-close=""
    >
      <Container data-automacao-frame="" className="@container">
        <div data-close="split" className="grid">
          <div data-close="faq" className="min-w-0">
            <SectionHeading
              id="perguntas-automacao-titulo"
              as="h2"
              size="h2"
              maxWidth="none"
              title={narrative.close.faqTitle}
            />
            <div className="mt-6">
              <AccordionList
                items={solution.faqs}
                idPrefix={`faq-${solution.slug}`}
              />
            </div>
          </div>

          <div data-close="cta" className="min-w-0">
            <SectionHeading
              id="cta-solucao-titulo"
              as="h2"
              size="h2"
              maxWidth="none"
              eyebrow={narrative.close.ctaEyebrow}
              title={solution.cta.title}
              description={solution.cta.text}
              className="gap-3"
            />
            <div className="mt-4">
              <ButtonLink href={solution.cta.action.href}>
                {solution.cta.action.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        <nav aria-label={narrative.close.relatedTitle} data-close="related">
          <h2 className="text-body text-muted-foreground font-medium">
            {narrative.close.relatedTitle}
          </h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <TextLink
                  href={item.href}
                  className="min-h-touch flex items-center py-2 no-underline hover:no-underline"
                >
                  <span className="text-foreground decoration-primary font-semibold underline decoration-1 underline-offset-4">
                    {item.title}
                  </span>
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </Section>
  );
}

function AutomationFitSection({ solution }: { solution: SolutionPage }) {
  const fit = solution.automationFit;

  if (!fit) {
    return null;
  }

  return (
    <Section
      surface="dark"
      spacing="default"
      aria-labelledby="automacao-fit-titulo"
      data-automation-fit=""
    >
      <Container>
        <div data-automation-fit-intro="">
          <SectionHeading
            id="automacao-fit-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={fit.eyebrow}
            title={fit.title}
          />
          <p data-automation-fit-lead="">{fit.text}</p>
        </div>

        <div data-automation-fit-stage="">
          <div data-automation-fit-copy="">
            <div data-automation-fit-principle="">
              <p>
                {fit.principle.automatic}{" "}
                <strong>{fit.principle.progress}</strong>
              </p>
              <p>
                {fit.principle.exception} <strong>{fit.principle.human}</strong>
              </p>
            </div>
          </div>

          <div data-automation-fit-art="" aria-hidden="true">
            <Image
              src="/media/solutions/automacao-inteligencia-artificial/decision.webp"
              alt=""
              width={1214}
              height={724}
              loading="lazy"
              sizes="(min-width: 80rem) 40rem, (min-width: 52rem) 52vw, 92vw"
            />
          </div>
        </div>

        <div data-automation-fit-band="">
          <div>
            <p data-automation-fit-band-label="">{fit.band.automaticLabel}</p>
            <p data-automation-fit-band-copy="">{fit.band.automaticText}</p>
          </div>
          <div data-automation-fit-band-review="">
            <p data-automation-fit-band-label="">{fit.band.humanLabel}</p>
            <p data-automation-fit-band-copy="">{fit.band.humanText}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
