// @vitest-environment jsdom

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ProjectsPage from "@/app/(marketing)/projetos/page";
import { listPortfolio } from "@/lib/portfolio";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("página de projetos", () => {
  it("publica só projetos aprovados", () => {
    vi.stubEnv("PORTFOLIO_PREVIEW", "");
    const { container } = render(<ProjectsPage />);

    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelectorAll("article")).toHaveLength(12);
    for (const name of [
      "Óticas Queiroz",
      "Déborah Queiroz Advocacia",
      "Rebouças & Bulhões",
      "Flowra Care",
      "Dentyvo",
      "M. Agendy",
      "AgroGestão 360",
      "Robô de demandas",
      "AZ News",
      "AABB Eunápolis",
      "DomiMais",
    ]) {
      expect(container.textContent).toContain(name);
    }
    expect(container.textContent).not.toContain("Espaço reservado");
    expect(container.querySelector('a[href="/contato"]')).toBeTruthy();
  });

  it("mostra cada projeto publicado em um bloco da página", () => {
    const { container } = render(<ProjectsPage />);

    expect(container.querySelectorAll("article")).toHaveLength(
      listPortfolio().length,
    );
    expect(container.querySelectorAll("#produtos article")).toHaveLength(2);
    expect(
      container.querySelectorAll("#reboucas-bulhoes article"),
    ).toHaveLength(4);
  });
});
