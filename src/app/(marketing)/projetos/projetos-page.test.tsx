// @vitest-environment jsdom

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ProjectsPage from "@/app/(marketing)/projetos/page";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("página de projetos", () => {
  it("publica só projetos aprovados", () => {
    vi.stubEnv("PORTFOLIO_PREVIEW", "");
    const { container } = render(<ProjectsPage />);

    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelectorAll("article")).toHaveLength(4);
    for (const name of [
      "Óticas Queiroz",
      "Déborah Queiroz Advocacia",
      "Rebouças & Bulhões",
      "Flowra Care",
    ]) {
      expect(container.textContent).toContain(name);
    }
    expect(container.textContent).not.toContain("Espaço reservado");
    expect(container.querySelector('a[href="/contato"]')).toBeTruthy();
  });

  it("mostra os espaços reservados na prévia", () => {
    vi.stubEnv("PORTFOLIO_PREVIEW", "1");
    const { container } = render(<ProjectsPage />);

    expect(container.querySelector("#outros-projetos")).toBeTruthy();
    expect(container.textContent).toContain("Espaço reservado");
  });
});
