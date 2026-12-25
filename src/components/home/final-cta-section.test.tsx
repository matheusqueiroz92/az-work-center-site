/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import path from "node:path";

import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
    className?: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { FinalCtaSection } from "@/components/home/final-cta-section";
import { homeCta } from "@/content/home";

vi.mock("@/app/(marketing)/contato/actions", () => ({
  submitContactAction: vi.fn(),
}));

afterEach(() => {
  cleanup();
});

describe("FinalCtaSection", () => {
  it("usa uma superfície vermelha única, com copy e formulário no container", () => {
    const { container, getAllByRole, getByRole, queryByRole } = render(
      <FinalCtaSection />,
    );
    const section = container.querySelector("section#diagnostico");
    const copy = section?.querySelector("[data-cta-copy]");
    const formPanel = section?.querySelector("[data-cta-form]");
    const headings = getAllByRole("heading", { level: 2 });

    expect(section).toBeTruthy();
    expect(section?.getAttribute("aria-labelledby")).toBe("diagnostico-titulo");
    expect(section?.getAttribute("data-surface")).toBe("brand");
    expect(section?.className).toContain("bg-background");
    expect(section?.querySelector('[data-surface="dark"]')).toBeNull();
    expect(headings).toHaveLength(1);
    expect(headings[0]?.textContent).toBe(homeCta.title);
    expect(copy?.textContent).toContain(homeCta.text);
    expect(copy?.textContent).not.toContain(homeCta.requiredNote);
    expect(copy?.textContent).not.toContain(homeCta.dataUse);
    expect(copy?.textContent).not.toContain(homeCta.alternative.label);
    expect(copy?.querySelector("a")).toBeNull();
    expect(formPanel?.getAttribute("data-surface")).toBeNull();
    expect(formPanel?.className).not.toMatch(/rounded|shadow|bg-background/);
    expect(section?.textContent).not.toContain("Envie seu contexto");
    expect(queryByRole("heading", { level: 3 })).toBeNull();
    expect(
      container.querySelector("form")?.getAttribute("aria-labelledby"),
    ).toBe("diagnostico-titulo");
    expect(getByRole("button", { name: homeCta.submitLabel })).toBeTruthy();
    expect(container.querySelector("#contato-campo-phone")).toBeNull();
    const nativeNeed = container.querySelector("select");
    expect(nativeNeed?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelectorAll('select[name="need"]')).toHaveLength(1);
    expect(getByRole("combobox", { name: "Tipo de necessidade" })).toBeTruthy();
    expect(queryByRole("link", { name: "Solicitar diagnóstico" })).toBeNull();
    expect(container.querySelectorAll("form")).toHaveLength(1);
  });

  it("permanece Server Component e não importa Motion", () => {
    const source = readFileSync(
      path.join(process.cwd(), "src/components/home/final-cta-section.tsx"),
      "utf8",
    );

    expect(source).not.toMatch(/["']use client["']/);
    expect(source).not.toMatch(/from ["']motion/);
    expect(source).not.toMatch(/useEffect|useState/);
    expect(source).toContain('data-surface="brand"');
    expect(source).not.toContain('data-surface="dark"');
    expect(source).toContain("<Container");
    expect(source).toContain('aria-hidden="true"');
    expect(source).toContain("pointer-events-none");
    expect(source).toContain("lg:grid-cols-2");
    expect(source).not.toMatch(/max-w-\[/);
    expect(source.match(/<h2/g)).toHaveLength(1);
    expect(source.match(/<ContactForm/g)).toHaveLength(1);
    expect(source).toContain("<CtaLine />");
  });
});
