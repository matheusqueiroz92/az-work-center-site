import { describe, expect, it } from "vitest";

import { portfolio } from "@/content/portfolio";
import { listPortfolio, listWebPortfolio } from "@/lib/portfolio";
import type { PortfolioProject } from "@/types/content";

const image = { src: "/x.png", alt: "Tela", width: 16, height: 10 };

function project(
  kind: PortfolioProject["kind"],
  overrides: Partial<PortfolioProject> = {},
): PortfolioProject {
  return {
    slug: kind,
    name: "Cliente",
    kind,
    group: "site",
    summary: "Resumo",
    work: "Site",
    image,
    links: [],
    published: true,
    ...overrides,
  };
}

describe("portfolio", () => {
  it("esconde espaços reservados e projetos sem imagem", () => {
    const list = [
      project("site"),
      project("loja", { published: false }),
      project("saas", { image: undefined }),
    ];

    expect(listPortfolio(list, false).map(({ kind }) => kind)).toEqual([
      "site",
    ]);
    expect(listPortfolio(list, true)).toHaveLength(3);
  });

  it("escolhe um projeto de cada formato para a página Web", () => {
    const list = [
      project("sistema"),
      project("loja"),
      project("site"),
      project("site", { slug: "site-2" }),
      project("campanha"),
    ];

    expect(listWebPortfolio(list, false).map(({ slug }) => slug)).toEqual([
      "site",
      "campanha",
      "loja",
    ]);
  });

  it("não publica texto de espaço reservado", () => {
    for (const { name, published } of portfolio) {
      expect(published && /^Nome do/.test(name)).toBe(false);
    }
  });
});
