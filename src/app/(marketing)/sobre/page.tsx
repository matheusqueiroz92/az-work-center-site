import { AboutNarrative } from "@/app/(marketing)/sobre/_components/about-narrative";
import {
  Founders,
  History,
  Opening,
} from "@/app/(marketing)/sobre/about-sections";
import { ContextualCta } from "@/components/internal/contextual-cta";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { about } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/solution-base.css";
import "@/styles/sobre.css";

export const metadata = createPageMetadata(
  about.seo.title,
  about.seo.description,
);

export default function AboutPage() {
  return (
    <main id="conteudo" tabIndex={-1} data-about="" data-header-overlay="">
      <Opening title={about.title} intro={about.intro} art={about.heroArt} />

      <History content={about.history} />
      <Founders content={about.foundersSection} people={about.founders} />
      <AboutNarrative />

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
