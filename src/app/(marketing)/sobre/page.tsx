import { AboutNarrative } from "@/app/(marketing)/sobre/_components/about-narrative";
import { History } from "@/app/(marketing)/sobre/about-sections";
import { SolutionHero } from "@/app/(marketing)/solucoes/_compositions/solution-hero";
import { ContextualCta } from "@/components/internal/contextual-cta";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { about } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/sobre.css";

const ancestors = [{ label: "Início", href: "/" }] as const;

export const metadata = createPageMetadata(
  about.seo.title,
  about.seo.description,
);

export default function AboutPage() {
  return (
    <main id="conteudo" tabIndex={-1} data-header-overlay="">
      <SolutionHero
        solution={about}
        layers={about.heroArt}
        nextHref="#historia"
        nextLabel="Conhecer a história"
        ancestors={ancestors}
      />

      <History content={about.history} />
      <AboutNarrative />

      <Section
        id="fundadores"
        surface="light"
        spacing="default"
        aria-labelledby="fundadores-titulo"
      >
        <Container>
          <SectionHeading
            id="fundadores-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={about.foundersSection.eyebrow}
            title={about.foundersSection.title}
          />
          <div className="border-border mt-12 grid gap-12 border-t pt-12 lg:grid-cols-2 lg:gap-16">
            {about.founders.map((founder) => (
              <article key={founder.name} className="min-w-0">
                <h3 className="font-editorial text-h2 text-foreground">
                  {founder.name}
                </h3>
                <p className="text-body-lg text-foreground max-w-text mt-4">
                  {founder.role}
                </p>
                <p className="text-body text-muted-foreground max-w-text mt-4">
                  {founder.bio}
                </p>
              </article>
            ))}
          </div>
          <p className="text-body text-muted-foreground max-w-text mt-12">
            {about.foundersSection.note}
          </p>
        </Container>
      </Section>

      <Section
        surface="dark"
        spacing="narrative"
        aria-labelledby="manifesto-titulo"
      >
        <Container width="editorial">
          <h2 id="manifesto-titulo" className="sr-only">
            Manifesto
          </h2>
          <p className="font-editorial text-lead text-foreground">
            {about.manifesto}
          </p>
        </Container>
      </Section>

      <ContextualCta
        title={about.cta.title}
        text={about.cta.text}
        action={about.cta.action}
        titleId="cta-sobre-titulo"
      />
    </main>
  );
}
