import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AccordionList } from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { TextLink } from "@/components/ui/text-link";
import { AutomationDecisionDial } from "@/components/motion/automation-decision-dial";
import { listRelatedSolutions } from "@/lib/solutions";
import type { AutomationNarrative, SolutionPage } from "@/types/content";

const ancestors = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
] as const;

export function AutomacaoSections({ solution }: { solution: SolutionPage }) {
  const narrative = solution.automationNarrative;

  if (!narrative) {
    return null;
  }

  return (
    <>
      <AutomationHero solution={solution} />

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
                src="/media/solutions/automacao-inteligencia-artificial/human-validation-control-v2.png"
                alt=""
                width={1448}
                height={1086}
                loading="lazy"
                sizes="(min-width: 80rem) 72rem, 100vw"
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
            <div data-human-flow-checkpoint="">
              <h3>
                <ClickButtonIcon />
                <span>Uma pessoa valida</span>
              </h3>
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

function ClickButtonIcon() {
  return (
    <span data-human-flow-click-icon="" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74a4.5 4.5 0 1 0-5 0Z" />
        <path d="m18.84 15.87-4.54-2.26a1.4 1.4 0 0 0-.54-.11H13v-6a1.5 1.5 0 0 0-3 0v11.67l-3.43-.72a1.4 1.4 0 0 0-1.3.36L4 20.1l4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.21v-1.5c0-.62-.38-1.16-.96-1.4Z" />
      </svg>
    </span>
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
    <div data-demand-product="" aria-hidden="true">
      <div data-demand-product-bar="">
        <span>Robô de demandas</span>
        <span>Fluxo assistido</span>
      </div>
      <div data-demand-product-body="">
        <p data-demand-product-label="">Demanda em acompanhamento</p>
        <p data-demand-product-title="">
          Informação organizada antes da análise
        </p>
        <ol data-demand-product-flow="">
          {flow.map((step, index) => (
            <li key={step} data-demand-product-step={index + 1}>
              <span />
              <p>{step}</p>
            </li>
          ))}
        </ol>
        <div data-demand-product-foot="">
          <span>Validação humana obrigatória</span>
          <span>Histórico preservado</span>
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
          <div>
            <p data-automation-fit-eyebrow="">{fit.eyebrow}</p>
            <SectionHeading
              id="automacao-fit-titulo"
              as="h2"
              size="h2"
              maxWidth="editorial"
              title={fit.title}
            />
          </div>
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

          <AutomationDecisionDial />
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

function AutomationHero({ solution }: { solution: SolutionPage }) {
  return (
    <Section
      as="header"
      data-automacao-hero=""
      surface="dark"
      spacing="default"
      aria-labelledby="solucao-titulo"
    >
      <Container data-automacao-frame="" className="@container">
        <div data-automacao-hero-layout="">
          <div data-automacao-hero-copy="">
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
              eyebrow="Automação e IA aplicada"
              title={solution.intro.headline}
              description={solution.intro.text}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contato" size="lg">
                Solicitar diagnóstico
              </ButtonLink>
              <ButtonLink href="#fluxo-automacao" variant="secondary" size="lg">
                Ver como funciona
              </ButtonLink>
            </div>
          </div>
          <AutomationHeroVisual />
        </div>
      </Container>
    </Section>
  );
}

function AutomationHeroVisual() {
  return (
    <div data-automacao-visual="" aria-hidden="true">
      <Image
        src="/media/solutions/automacao-inteligencia-artificial/automation-flow-hero.png"
        alt=""
        width={1983}
        height={793}
        priority
        fetchPriority="high"
        sizes="(min-width: 80rem) 36rem, (min-width: 54rem) 42vw, 92vw"
      />
      <span data-automacao-pulse="input-upper" />
      <span data-automacao-pulse="input-lower" />
      <span data-automacao-pulse="core" />
      <span data-automacao-pulse="output" />
    </div>
  );
}
