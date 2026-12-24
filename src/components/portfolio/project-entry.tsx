import Image from "next/image";

import { TextLink } from "@/components/ui/text-link";
import { portfolioKindLabels, projectsPage } from "@/content/portfolio";
import type { PortfolioProject } from "@/types/content";

import "@/styles/portfolio.css";

export function ProjectEntry({
  project,
  sizes,
  priority = false,
  headingLevel: Heading = "h3",
}: {
  project: PortfolioProject;
  sizes: string;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article data-project={project.kind}>
      <div data-project-shot="">
        {project.image ? (
          <Image
            {...project.image}
            alt={project.image.alt}
            sizes={sizes}
            priority={priority}
          />
        ) : (
          <p data-project-empty="">Espaço reservado para a imagem do projeto</p>
        )}
      </div>
      <div data-project-text="">
        <p data-project-kind="">{portfolioKindLabels[project.kind]}</p>
        <Heading>{project.name}</Heading>
        <p>{project.summary}</p>
        <p data-project-work="">
          <span>{projectsPage.list.workLabel}</span>
          {project.work}
        </p>
        <ul>
          {project.links.map((link) => (
            <li key={link.label}>
              <TextLink
                href={link.href}
                openInNewTab={link.href.startsWith("https://")}
                className="min-h-touch inline-flex items-center"
              >
                {link.label}
                <span className="sr-only">: {project.name}</span>
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
