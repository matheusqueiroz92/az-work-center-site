import { Container } from "@/components/layout/container";
import { Section, type SectionSurface } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AccordionList } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button-link";
import { TextLink } from "@/components/ui/text-link";
import { listRelatedSolutions } from "@/lib/solutions";
import type { SolutionCloseContent, SolutionPage } from "@/types/content";

import "@/styles/solution-close.css";

/* Fechamento único: perguntas, chamada e soluções relacionadas. */
export function SolutionClose({
  solution,
  content,
  surface = "light",
}: {
  solution: Pick<SolutionPage, "faqs" | "cta"> & { slug: string };
  content: SolutionCloseContent;
  surface?: SectionSurface;
}) {
  const related = listRelatedSolutions(content.related.map(({ slug }) => slug));

  return (
    <Section
      id="fechamento"
      surface={surface}
      spacing="compact"
      aria-labelledby="perguntas-solucao-titulo"
      data-solution-close=""
    >
      <Container data-solution-close-frame="">
        <div data-close="split" className="grid">
          <div data-close="faq" className="min-w-0">
            <SectionHeading
              id="perguntas-solucao-titulo"
              as="h2"
              size="h2"
              maxWidth="none"
              title={content.faqTitle}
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
              eyebrow={content.ctaEyebrow}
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

        <nav aria-label={content.relatedTitle} data-close="related">
          <h2 className="text-body text-muted-foreground font-medium">
            {content.relatedTitle}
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
