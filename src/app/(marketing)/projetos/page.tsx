import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectEntry } from "@/components/portfolio/project-entry";
import { ButtonLink } from "@/components/ui/button-link";
import { TextLink } from "@/components/ui/text-link";
import { projectsPage } from "@/content/portfolio";
import { createPageMetadata } from "@/lib/metadata";
import { listPortfolioGroup } from "@/lib/portfolio";
import type { PortfolioProject } from "@/types/content";

import "@/styles/portfolio.css";

const { hero, products, partner, sites, close, seo } = projectsPage;

export const metadata = createPageMetadata(
  seo.title,
  seo.description,
  "/projetos",
);

export default function ProjectsPage() {
  const [featured] = listPortfolioGroup("destaque");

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

      <Section
        id="produtos"
        surface="light"
        spacing="default"
        aria-labelledby="produtos-titulo"
      >
        <Container data-portfolio-frame="">
          <div data-projects-intro="">
            <SectionHeading
              id="produtos-titulo"
              as="h2"
              size="h2"
              maxWidth="editorial"
              title={products.title}
            />
            <p className="text-body-lg text-muted-foreground max-w-content">
              {products.text}
            </p>
          </div>
          <ProjectList projects={listPortfolioGroup("produto")} layout="pair" />
        </Container>
      </Section>

      <Partner />

      <Section
        id="sites"
        surface="light"
        spacing="default"
        aria-labelledby="sites-titulo"
      >
        <Container data-portfolio-frame="">
          <SectionHeading
            id="sites-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title={sites.title}
          />
          <ProjectList projects={listPortfolioGroup("site")} />
        </Container>
      </Section>

      <Section
        id="fechamento"
        surface="dark"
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

function ProjectList({
  projects,
  layout,
}: {
  projects: readonly PortfolioProject[];
  layout?: "pair";
}) {
  return (
    <ul data-project-list={layout ?? ""}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectEntry
            project={project}
            sizes="(min-width: 54rem) 35rem, 92vw"
          />
        </li>
      ))}
    </ul>
  );
}

/* Um cliente com vários trabalhos: a plataforma abre o bloco, os sistemas de
   acesso restrito vão em lista e as páginas públicas mostram a tela. */
function Partner() {
  const projects = listPortfolioGroup("parceria");
  const lead = projects.find((project) => project.kind === "saas");
  const pages = projects.filter((project) => project.kind === "campanha");

  return (
    <Section
      id="reboucas-bulhoes"
      surface="dark"
      spacing="default"
      aria-labelledby="parceria-titulo"
    >
      <Container data-portfolio-frame="">
        <div data-projects-intro="">
          <SectionHeading
            id="parceria-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            eyebrow={partner.eyebrow}
            title={partner.title}
          />
          <p className="text-body-lg text-muted-foreground max-w-content">
            {partner.text}
          </p>
        </div>

        {lead ? (
          <div data-partner-lead="">
            <ProjectEntry
              project={lead}
              sizes="(min-width: 54rem) 46rem, 92vw"
            />
          </div>
        ) : null}

        <ul data-partner-systems="">
          {partner.systems.map((system) => (
            <li key={system.name}>
              <h3>{system.name}</h3>
              <p>{system.text}</p>
              {"link" in system ? (
                <TextLink
                  href={system.link.href}
                  className="min-h-touch inline-flex items-center justify-self-start"
                >
                  {system.link.label}
                </TextLink>
              ) : null}
            </li>
          ))}
        </ul>

        <div data-partner-pages="">
          <h3>{partner.pagesTitle}</h3>
          <ul>
            {pages.map((project) => (
              <li key={project.slug}>
                <ProjectEntry
                  project={project}
                  title={project.partnerLabel}
                  headingLevel="h4"
                  sizes="(min-width: 54rem) 22rem, 92vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
