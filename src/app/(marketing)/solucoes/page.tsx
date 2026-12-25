import { SolutionOffers } from "@/app/(marketing)/solucoes/solution-offers";
import { SolutionsClose } from "@/app/(marketing)/solucoes/solutions-close";
import { SolutionsHero } from "@/app/(marketing)/solucoes/solutions-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { solutionsIndex } from "@/content/solutions-index";
import { createPageMetadata } from "@/lib/metadata";
import { listSolutions } from "@/lib/solutions";

export const metadata = createPageMetadata(
  solutionsIndex.seo.title,
  solutionsIndex.seo.description,
  "/solucoes",
);

export default function SolutionsIndexPage() {
  const solutions = listSolutions();

  return (
    <main id="conteudo" tabIndex={-1} data-header-overlay="">
      <SolutionsHero />

      <Section
        id="ofertas"
        surface="light"
        spacing="default"
        aria-labelledby="ofertas-titulo"
      >
        <Container>
          <SectionHeading
            id="ofertas-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title="Quatro frentes, um mesmo ponto de partida"
            description="Veja o que cada uma resolve e abra a que mais se parece com o seu caso. Se ficar em dúvida, o diagnóstico ajuda a escolher."
          />
          <SolutionOffers solutions={solutions} />
        </Container>
      </Section>

      <SolutionsClose />
    </main>
  );
}
