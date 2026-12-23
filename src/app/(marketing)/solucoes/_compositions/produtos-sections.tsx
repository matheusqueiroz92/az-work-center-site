import Image from "next/image";

import { ContextualCta } from "@/components/internal/contextual-cta";
import { EditorialList } from "@/components/internal/editorial-list";
import { FaqBlock } from "@/components/internal/faq-block";
import { RelatedSolutions } from "@/components/internal/related-solutions";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { listRelatedSolutions } from "@/lib/solutions";
import type { SolutionPage } from "@/types/content";

import "@/styles/produtos-digitais.css";

const ancestors = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
] as const;

export function ProdutosSections({ solution }: { solution: SolutionPage }) {
  const related = listRelatedSolutions(solution.relatedSlugs);

  return (
    <>
      <ProdutosHero solution={solution} />

      <Section
        id="primeira-versao"
        surface="light"
        spacing="default"
        aria-labelledby="recorte-titulo"
      >
        <Container>
          <SectionHeading
            id="recorte-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title="O primeiro release tem borda"
            description="MVP não é o produto inteiro nem um rascunho sem critério. O recorte deixa visível o que entra e o que espera."
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div className="border-border border-l pl-6">
              <h3 className="text-h3 text-foreground font-semibold">
                Entra no primeiro recorte
              </h3>
              <p className="text-body text-muted-foreground mt-4">
                O caminho que alguém percorre, o aprendizado que se quer obter e
                a base técnica que aguenta o próximo ciclo.
              </p>
            </div>
            <div className="border-border border-l pl-6">
              <h3 className="text-h3 text-foreground font-semibold">
                Fica de fora de propósito
              </h3>
              <p className="text-body text-muted-foreground mt-4">
                O aplicativo inteiro, a garantia de validação comercial e a
                lista de ideias que ainda não têm usuário.
              </p>
            </div>
          </div>
        </Container>
      </Section>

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
            title="Sinais de que a ideia ainda não tem recorte"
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
