import { SolutionsMiniBriefForm } from "@/app/(marketing)/solucoes/solutions-mini-brief-form";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { solutionsIndex } from "@/content/solutions-index";

export function SolutionsClose() {
  const close = solutionsIndex.close;

  return (
    <Section
      id="fechamento"
      surface="light"
      spacing="compact"
      aria-labelledby="solucoes-fechamento-titulo"
    >
      <Container>
        <div className="@container">
          <div className="grid items-start gap-10 @min-[58rem]:grid-cols-12 @min-[58rem]:gap-16">
            <div className="min-w-0 @min-[58rem]:col-span-7">
              <Eyebrow>{close.eyebrow}</Eyebrow>
              <h2
                id="solucoes-fechamento-titulo"
                className="text-h2 text-foreground max-w-content mt-4 font-semibold"
              >
                {close.title}
              </h2>
              <p className="text-body text-muted-foreground max-w-text mt-5">
                {close.text}
              </p>
            </div>
            <div
              data-solutions-brief=""
              className="min-w-0 @min-[58rem]:col-span-5"
            >
              <Eyebrow>{close.next.eyebrow}</Eyebrow>
              <h3
                id="solucoes-fechamento-formulario"
                className="text-h3 text-foreground mt-3 font-semibold"
              >
                {close.next.title}
              </h3>
              <p className="text-body text-muted-foreground max-w-text mt-3">
                {close.next.text}
              </p>
              <SolutionsMiniBriefForm labelledBy="solucoes-fechamento-formulario" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
