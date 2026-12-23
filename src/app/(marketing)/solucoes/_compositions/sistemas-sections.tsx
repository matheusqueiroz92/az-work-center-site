import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AccordionList } from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";
import { listRelatedSolutions } from "@/lib/solutions";
import type {
  ProofCapture,
  ProofCaptureKind,
  SolutionImage,
  SolutionNarrative,
  SolutionPage,
} from "@/types/content";

const heroInputPulses = Array.from({ length: 7 }, (_, index) => index);
const heroOutputPulses = Array.from({ length: 3 }, (_, index) => index);

export function SistemasSections({ solution }: { solution: SolutionPage }) {
  const narrative = solution.narrative;

  if (!narrative) {
    return null;
  }

  return (
    <>
      <HeroBlock solution={solution} narrative={narrative} />
      <OperationBlock narrative={narrative} />
      <ProjectProof narrative={narrative} />
      <MethodBlock solution={solution} narrative={narrative} />
      <TechnologyBand narrative={narrative} />
      <CloseBlock solution={solution} narrative={narrative} />
    </>
  );
}

function HeroBlock({
  solution,
  narrative,
}: {
  solution: SolutionPage;
  narrative: SolutionNarrative;
}) {
  return (
    <Section
      data-sistemas-block="hero"
      data-sistemas-hero=""
      surface="dark"
      spacing="default"
      aria-labelledby="sistemas-titulo"
    >
      <Container data-sistemas-frame="" className="@container">
        <div data-hero-layout="">
          <div data-hero-copy="">
            <Breadcrumb
              items={[
                { label: "Início", href: "/" },
                { label: "Soluções", href: "/solucoes" },
              ]}
              current={solution.title}
            />
            <div data-hero-heading="">
              <SectionHeading
                id="sistemas-titulo"
                as="h1"
                size="display-md"
                maxWidth="none"
                eyebrow="Sistemas sob medida"
                title={solution.intro.headline}
                description={solution.intro.text}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contato">Solicitar diagnóstico</ButtonLink>
              <ButtonLink
                href={narrative.secondaryAction.href}
                variant="secondary"
              >
                {narrative.secondaryAction.label}
              </ButtonLink>
            </div>
          </div>
          <div data-hero-visual="" className="min-w-0">
            <div data-hero-art="">
              <ConceptImage
                image={narrative.heroImage}
                sizes="(min-width: 80rem) 40rem, (min-width: 64rem) 46vw, 100vw"
                priority
              />
              <div data-hero-pulses="" aria-hidden="true">
                {heroInputPulses.map((index) => (
                  <span key={`input-${index}`} data-pulse="input" />
                ))}
                <span data-pulse="core" />
                {heroOutputPulses.map((index) => (
                  <span key={`output-${index}`} data-pulse="output" />
                ))}
              </div>
            </div>
            <p
              data-hero-flow=""
              className="text-small"
              aria-label={narrative.heroStages.join(" para ")}
            >
              {narrative.heroStages.map((stage, index) => (
                <span key={stage}>
                  <span data-flow-stage={index + 1}>{stage}</span>
                  {index < narrative.heroStages.length - 1 ? (
                    <span data-flow-arrow="" aria-hidden="true">
                      →
                    </span>
                  ) : null}
                </span>
              ))}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function OperationBlock({ narrative }: { narrative: SolutionNarrative }) {
  const operation = narrative.operation;

  return (
    <Section
      id="transformacao"
      data-sistemas-block="operacao"
      surface="light"
      spacing="default"
      aria-labelledby="transformacao-titulo"
    >
      <Container data-sistemas-frame="" className="@container">
        <div data-op-head="">
          <SectionHeading
            id="transformacao-titulo"
            as="h2"
            size="h2"
            maxWidth="none"
            eyebrow={operation.eyebrow}
            title={operation.title}
          />
          <p className="text-body-lg text-muted-foreground max-w-content">
            {operation.text}
          </p>
        </div>
        <div data-op-art="" className="min-w-0">
          <ConceptImage
            image={operation.image}
            sizes="(min-width: 80rem) 72rem, 100vw"
          />
        </div>
        <div data-op-concepts="">
          {operation.concepts.map((concept) => (
            <article key={concept.title} className="min-w-0">
              <h3 className="text-h3 text-foreground font-semibold">
                {concept.title}
              </h3>
              <p className="text-body text-muted-foreground mt-3">
                {concept.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ProjectProof({ narrative }: { narrative: SolutionNarrative }) {
  const proof = narrative.proof;

  return (
    <Section
      id={proof.id}
      data-sistemas-block="projeto"
      surface="dark"
      spacing="default"
      aria-labelledby="projeto-oticas-titulo"
    >
      <Container data-sistemas-frame="" className="@container">
        <div data-proof-intro="">
          <Eyebrow>{proof.eyebrow}</Eyebrow>
          <div data-proof-intro-row="">
            <h2
              id="projeto-oticas-titulo"
              className="text-h2 text-foreground min-w-0 font-semibold"
            >
              {proof.title}
            </h2>
            <p
              data-proof-context=""
              className="text-body-lg text-muted-foreground min-w-0"
            >
              {proof.lead}
            </p>
          </div>
        </div>
        <ol data-proof-story="">
          {proof.chapters.map((chapter) => {
            const capture = findCapture(proof.captures, chapter.capture);

            return (
              <li
                key={chapter.id}
                data-proof-chapter={chapter.id}
                className="min-w-0"
              >
                <div data-proof-chapter-copy="" className="min-w-0">
                  <span data-proof-number="" aria-hidden="true">
                    {chapter.number}
                  </span>
                  <h3 className="text-h2 text-foreground font-semibold">
                    {chapter.title}
                  </h3>
                  <p className="text-body-lg text-muted-foreground mt-4">
                    {chapter.description}
                  </p>
                  {chapter.steps ? (
                    <ol
                      data-chatbot-flow=""
                      aria-label="Fluxo do atendimento pelo WhatsApp"
                    >
                      {chapter.steps.map((step, index, steps) => (
                        <li key={step}>
                          <span aria-hidden="true">
                            {index === steps.length - 1 ? "→" : "↓"}
                          </span>
                          <p>{step}</p>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </div>
                <div data-proof-visual="" className="min-w-0">
                  {capture ? <ProofCaptureFrame capture={capture} /> : null}
                  {chapter.flow ? (
                    <ol data-operation-flow="" aria-label="Fluxo da operação">
                      {chapter.flow.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        <div data-proof-summary="">
          <h3 className="text-h2 text-foreground font-semibold">
            {proof.accessTitle}
          </h3>
          <div data-access-composition="">
            <article data-access-core="" className="min-w-0">
              <div data-access-core-stage="">
                <Image
                  src={proof.accessImage.src}
                  alt=""
                  width={proof.accessImage.width}
                  height={proof.accessImage.height}
                  sizes="(min-width: 64rem) 42rem, 100vw"
                  loading="lazy"
                  className="h-auto w-full"
                />
                <h4 data-access-core-name="">
                  <span data-access-core-acronym="">ERP</span>{" "}
                  <span data-access-core-brand="">
                    Óticas
                    <br /> Queiroz
                  </span>
                </h4>
              </div>
            </article>
            <div data-proof-roles="">
              {proof.roles.map((role) => (
                <article key={role.title} className="min-w-0">
                  <h4 className="text-h3 text-foreground font-semibold">
                    {role.title}
                  </h4>
                  <p className="text-body text-muted-foreground">
                    {role.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div data-proof-operations="">
            <article className="min-w-0">
              <h4 className="text-body-lg text-foreground font-semibold">
                {proof.payment.title}
              </h4>
              <p className="text-body text-muted-foreground mt-2">
                {proof.payment.description}
              </p>
            </article>
            <article className="min-w-0">
              <h4 className="text-body-lg text-foreground font-semibold">
                Suporte e evolução
              </h4>
              <p className="text-body text-muted-foreground mt-2">
                {proof.support}
              </p>
            </article>
          </div>
        </div>
        <div data-proof-footer="">
          <ul data-proof-links="">
            {proof.links.map((link) => (
              <li key={link.href}>
                <TextLink
                  href={link.href}
                  openInNewTab
                  className="min-h-touch inline-flex items-center"
                >
                  {link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

function ProofCaptureFrame({ capture }: { capture: ProofCapture }) {
  if (capture.kind === "dashboard" || capture.kind === "order") {
    return (
      <figure data-proof-shot={capture.kind} className="min-w-0">
        <div data-browser="">
          <div data-browser-bar="" aria-hidden="true">
            <span data-browser-controls="">
              <i />
              <i />
              <i />
            </span>
            <span data-browser-address="">
              <i />
              app.oticasqueiroz.com.br
            </span>
            <span data-browser-product="">ERP</span>
          </div>
          <div
            data-browser-stage=""
            style={{ aspectRatio: `${capture.width} / ${capture.height}` }}
          >
            <CaptureImage
              capture={capture}
              sizes={
                capture.kind === "dashboard"
                  ? "(min-width: 64rem) 48rem, 100vw"
                  : "(min-width: 64rem) 45rem, 100vw"
              }
            />
          </div>
        </div>
        <ProofCaption capture={capture} />
      </figure>
    );
  }

  if (capture.kind === "whatsapp") {
    return (
      <figure data-proof-shot="whatsapp" className="min-w-0">
        <div data-phone="">
          <div
            data-phone-stage=""
            style={{ aspectRatio: `${capture.width} / ${capture.height}` }}
          >
            <CaptureImage
              capture={capture}
              sizes="(min-width: 64rem) 16rem, 70vw"
            />
          </div>
        </div>
        <ProofCaption capture={capture} />
      </figure>
    );
  }

  return null;
}

function ProofCaption({ capture }: { capture: ProofCapture }) {
  return (
    <figcaption className="text-small text-muted-foreground mt-3">
      {capture.caption}
    </figcaption>
  );
}

function MethodBlock({
  solution,
  narrative,
}: {
  solution: SolutionPage;
  narrative: SolutionNarrative;
}) {
  return (
    <Section
      id="como-construimos"
      data-sistemas-block="metodo"
      surface="light"
      spacing="compact"
      aria-labelledby="como-construimos-titulo"
    >
      <Container data-sistemas-frame="" className="@container">
        <div data-method-layout="">
          <SectionHeading
            id="como-construimos-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={narrative.method.eyebrow}
            title={solution.process.title}
            description={solution.process.text}
          />
          <div data-method-cycle="" className="min-w-0">
            <ConceptImage
              image={narrative.method.image}
              sizes="(min-width: 64rem) 32rem, 90vw"
            />
            <p data-method-cycle-center="">
              <span>{narrative.method.centerLabel.split(" ").at(0)}</span>{" "}
              <strong>
                {narrative.method.centerLabel.split(" ").slice(1).join(" ")}
              </strong>
            </p>
          </div>
        </div>
        <ol data-method-steps="" aria-label="Ciclo de evolução do produto">
          {solution.process.steps.map((step, index) => (
            <li key={step.title} className="min-w-0">
              <span data-method-swatch={String(index + 1)} aria-hidden="true" />
              <div>
                <h3 className="text-body-lg text-foreground font-semibold">
                  {step.title}
                </h3>
                <p className="text-body text-muted-foreground mt-2">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function TechnologyBand({ narrative }: { narrative: SolutionNarrative }) {
  return (
    <Section
      data-tech="band"
      surface="dark"
      spacing="compact"
      aria-labelledby="tecnologia-titulo"
    >
      <Container data-sistemas-frame="" className="@container">
        <div data-tech-layout="">
          <SectionHeading
            id="tecnologia-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={narrative.technology.eyebrow}
            title={narrative.technology.title}
            className="gap-3"
          />
          <div data-tech-copy="" className="min-w-0">
            <p className="text-body-lg text-foreground">
              {narrative.technology.text}
            </p>
            <p className="text-body text-muted-foreground mt-4">
              {narrative.technology.note}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function CloseBlock({
  solution,
  narrative,
}: {
  solution: SolutionPage;
  narrative: SolutionNarrative;
}) {
  const related = narrative.close.related.flatMap((item) => {
    const match = listRelatedSolutions([item.slug]).at(0);

    if (!match) {
      return [];
    }

    return [
      {
        slug: item.slug,
        href: match.href,
        title: match.title,
      },
    ];
  });

  return (
    <Section
      id="fechamento"
      data-sistemas-block="fechamento"
      surface="light"
      spacing="compact"
      aria-labelledby="perguntas-titulo"
    >
      <Container data-sistemas-frame="" className="@container">
        <div data-close="split" className="grid">
          <div data-close="faq" className="min-w-0">
            <SectionHeading
              id="perguntas-titulo"
              as="h2"
              size="h2"
              maxWidth="none"
              title={narrative.close.faqTitle}
            />
            <div className="mt-6">
              <AccordionList items={solution.faqs} idPrefix="sistemas" />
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

function findCapture(
  captures: readonly ProofCapture[],
  kind: ProofCaptureKind,
) {
  return captures.find((capture) => capture.kind === kind);
}

function CaptureImage({
  capture,
  sizes,
}: {
  capture: ProofCapture;
  sizes: string;
}) {
  return (
    <Image
      src={capture.src}
      alt={capture.alt}
      fill
      sizes={sizes}
      className="object-contain"
    />
  );
}

function ConceptImage({
  image,
  sizes,
  priority = false,
}: {
  image: SolutionImage;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      className="h-auto w-full object-contain"
    />
  );
}
