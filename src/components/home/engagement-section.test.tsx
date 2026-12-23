/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import HomePage from "@/app/(marketing)/page";
import { homeEngagement } from "@/content/home";

afterEach(() => {
  cleanup();
});

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const pageSource = readFileSync(
  join(process.cwd(), "src/app/(marketing)/page.tsx"),
  "utf8",
);
const sectionSource = readFileSync(
  join(process.cwd(), "src/components/home/engagement-section.tsx"),
  "utf8",
);
const globalsCss = readFileSync(
  join(process.cwd(), "src/styles/globals.css"),
  "utf8",
);

const removedCopy = [
  "Atuação regional, estrutura expansível",
  "Construção, suporte e evolução",
  "Clareza do diagnóstico à evolução.",
  "Formas de entrega",
  "O que permanece em qualquer formato",
] as const;

describe("EngagementSection", () => {
  it("é a única seção em #capacidades e a Home não renderiza TrustSection", () => {
    const { container } = render(<HomePage />);
    const sections = container.querySelectorAll("#capacidades");

    expect(sections).toHaveLength(1);
    expect(pageSource).not.toMatch(/TrustSection/);
    expect(pageSource).not.toMatch(/trust-section/);
    expect(container.querySelector("#confianca-titulo")).toBeNull();
  });

  it("expõe diagnóstico, quatro linhas, um compromisso e um CTA na ordem aprovada", () => {
    const { container, getAllByRole, getByRole } = render(<HomePage />);
    const section = container.querySelector("#capacidades");
    const headings = [...(section?.querySelectorAll("h2, h3, h4") ?? [])].map(
      (heading) => heading.textContent,
    );

    expect(headings).toEqual([
      homeEngagement.title,
      homeEngagement.entry.title,
      homeEngagement.formatsLabel,
      ...homeEngagement.formats.map((format) => format.title),
      homeEngagement.commitment.title,
    ]);
    expect(
      getAllByRole("heading", { name: homeEngagement.title }),
    ).toHaveLength(1);
    expect(section?.textContent).toContain(homeEngagement.eyebrow);
    expect(section?.textContent).toContain(homeEngagement.description);
    expect(section?.textContent).toContain(homeEngagement.entry.label);
    expect(section?.textContent).toContain(homeEngagement.entry.duration);
    expect(section?.textContent).toContain(homeEngagement.entry.description);
    expect(homeEngagement.formats[1]?.description).toBe(
      "Organiza entregas previsíveis em marcos claros de construção e validação.",
    );
    expect(
      section?.querySelectorAll("[data-engagement-formats] li"),
    ).toHaveLength(4);
    expect(
      section?.querySelectorAll("[data-engagement-formats] h4"),
    ).toHaveLength(4);
    expect(
      section?.querySelector("[data-engagement-commitment] p")?.textContent,
    ).toBe(homeEngagement.commitment.text);
    expect(
      section?.querySelector("[data-engagement-commitment] ul"),
    ).toBeNull();
    expect(section?.querySelector("ol")).toBeNull();
    expect(
      section?.querySelector("[data-engagement-formats]")?.textContent,
    ).not.toMatch(/\b0[1-4]\b/);

    const cta = getByRole("link", { name: homeEngagement.cta.label });

    expect(cta.closest("[data-engagement-commitment]")).toBeTruthy();
    expect(
      section?.querySelectorAll("[data-engagement-commitment-mark]"),
    ).toHaveLength(1);
    expect(
      section?.querySelectorAll("[data-engagement-entry-mark]"),
    ).toHaveLength(1);
    expect(cta.getAttribute("href")).toBe("/contato");
    expect(cta.getAttribute("data-engagement-cta")).toBe("");
    expect(cta.querySelector("[data-engagement-cta-arrow]")).toBeTruthy();
    expect(cta.className).toContain("min-h-touch");
    expect(container.querySelector('a[href="#"]')).toBeNull();
  });

  it("não renderiza ramificação, marcadores nem conteúdo duplicado", () => {
    const { container } = render(<HomePage />);
    const section = container.querySelector("#capacidades");

    expect(section?.querySelectorAll("[data-engagement-entry]")).toHaveLength(
      1,
    );
    expect(section?.querySelector("[data-engagement-pathway]")).toBeNull();
    expect(section?.querySelector("[data-engagement-marker]")).toBeNull();
    expect(section?.querySelectorAll("[data-engagement-formats]")).toHaveLength(
      1,
    );
    expect(sectionSource).not.toMatch(/EngagementPathway|engagement-pathway/);
    expect(sectionSource).not.toMatch(/['"]use client['"]/);
    expect(sectionSource).not.toMatch(/useEffect|useState|addEventListener\(/);
    expect(globalsCss).not.toMatch(/data-engagement-pathway|engagement-branch/);
    expect(globalsCss).toMatch(
      /\[data-engagement-cta\]:focus-visible \{[\s\S]*outline:\s*3px/,
    );

    for (const format of homeEngagement.formats) {
      expect(
        [...(section?.querySelectorAll("h4") ?? [])].filter(
          (heading) => heading.textContent === format.title,
        ),
      ).toHaveLength(1);
    }
  });

  it("não republica a copy removida da confiança", () => {
    const { container } = render(<HomePage />);
    const text = container.textContent ?? "";

    for (const copy of removedCopy) {
      expect(text).not.toContain(copy);
    }

    expect(text).not.toMatch(/\bConfiança\b/);
  });
});
