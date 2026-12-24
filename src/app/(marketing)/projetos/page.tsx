import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectEntry } from "@/components/portfolio/project-entry";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { projectsPage } from "@/content/portfolio";
import { createPageMetadata } from "@/lib/metadata";
import { listPortfolio } from "@/lib/portfolio";

import "@/styles/portfolio.css";

const { hero, list, close, seo } = projectsPage;

export const metadata = createPageMetadata(seo.title, seo.description);

export default function ProjectsPage() {
  const [featured, ...others] = listPortfolio();

  if (!featured) {
    notFound();
  }

  return (
    <main id="conteudo" tabIndex={-1} data-header-overlay="">
      <Section
        as="header"
        surface="dark"
        spacing="default"
        aria-labelledby="projetos-titulo"
        data-projects-hero=""
      >
        <Container data-portfolio-frame="">
          <Breadcrumb
            items={[{ label: "Início", href: "/" }]}
            current={hero.eyebrow}
          />
          <div data-projects-intro="">
            <SectionHeading
              id="projetos-titulo"
              as="h1"
              size="display-md"
              maxWidth="none"
              eyebrow={hero.eyebrow}
              title={hero.title}
            />
            <p className="text-lead text-muted-foreground">{hero.text}</p>
          </div>
          <div data-project-featured="">
            <ProjectEntry
              project={featured}
              headingLevel="h2"
              sizes="(min-width: 80rem) 72rem, 92vw"
              priority
            />
          </div>
        </Container>
      </Section>

      {others.length > 0 ? (
        <Section
          id="outros-projetos"
          surface="light"
          spacing="default"
          aria-labelledby="outros-projetos-titulo"
        >
          <Container data-portfolio-frame="">
            <SectionHeading
              id="outros-projetos-titulo"
              as="h2"
              size="h2"
              maxWidth="editorial"
              title={list.title}
            />
            <ul data-project-list="">
              {others.map((project) => (
                <li key={project.slug}>
                  <ProjectEntry
                    project={project}
                    sizes="(min-width: 54rem) 35rem, 92vw"
                  />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section
        id="fechamento"
        surface={others.length > 0 ? "dark" : "light"}
        spacing="default"
        aria-labelledby="projetos-fechamento-titulo"
      >
        <Container data-portfolio-frame="">
          <div data-projects-close="">
            <SectionHeading
              id="projetos-fechamento-titulo"
              as="h2"
              size="h2"
              maxWidth="editorial"
              title={close.title}
            />
            <div>
              <p className="text-body-lg text-muted-foreground max-w-content">
                {close.text}
              </p>
              <ButtonLink href={close.action.href} size="lg" className="mt-6">
                {close.action.label}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
