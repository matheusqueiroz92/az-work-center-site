import { portfolio } from "@/content/portfolio";
import type { PortfolioProject } from "@/types/content";

const webKinds: readonly PortfolioProject["kind"][] = [
  "site",
  "campanha",
  "loja",
];

/* A prévia mostra os espaços reservados enquanto os projetos não chegam. */
function showDrafts() {
  return process.env.PORTFOLIO_PREVIEW === "1";
}

export function listPortfolio(
  list: readonly PortfolioProject[] = portfolio,
  drafts = showDrafts(),
): PortfolioProject[] {
  return list.filter(
    (project) => drafts || (project.published && project.image),
  );
}

export function listPortfolioGroup(
  group: PortfolioProject["group"],
): PortfolioProject[] {
  return listPortfolio().filter((project) => project.group === group);
}

/* Até três projetos, um por formato apresentado na página Web. */
export function listWebPortfolio(
  list?: readonly PortfolioProject[],
  drafts?: boolean,
): PortfolioProject[] {
  const projects = listPortfolio(list, drafts);

  return webKinds.flatMap(
    (kind) => projects.find((project) => project.kind === kind) ?? [],
  );
}
