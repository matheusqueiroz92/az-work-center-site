import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectEntry } from "@/components/portfolio/project-entry";
import { TextLink } from "@/components/ui/text-link";
import type {
  PortfolioProject,
  SolutionProjectsContent,
} from "@/types/content";

/* Sem projetos publicados, a seção não aparece. */
export function SolutionProjects({
  id,
  content,
  projects,
  lead = false,
}: {
  id: string;
  content: SolutionProjectsContent;
  projects: readonly PortfolioProject[];
  /** O primeiro projeto ocupa a largura toda. */
  lead?: boolean;
}) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <Section
      id={id}
      surface="light"
      spacing="default"
      aria-labelledby={`${id}-titulo`}
      data-solution-projects={lead ? "lead" : "pair"}
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id={`${id}-titulo`}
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

        <ul data-web-projects="">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectEntry
                project={project}
                sizes={
                  lead
                    ? "(min-width: 64rem) 46rem, 92vw"
                    : "(min-width: 42rem) 38rem, 92vw"
                }
              />
            </li>
          ))}
        </ul>

        <p data-web-projects-more="">
          <TextLink
            href="/projetos"
            className="min-h-touch inline-flex items-center font-semibold"
          >
            {content.allLabel}
          </TextLink>
        </p>
      </Container>
    </Section>
  );
}
