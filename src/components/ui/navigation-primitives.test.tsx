/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AccordionList } from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { showcaseFaqItems } from "@/content/showcase-faq";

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
    className?: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Breadcrumb", () => {
  it("usa nav, lista e aria-current na página atual", () => {
    const { getByRole, container } = render(
      <Breadcrumb
        items={[
          { label: "Início", href: "/" },
          { label: "Soluções", href: "/solucoes" },
        ]}
        current="Sistemas sob medida"
      />,
    );

    const nav = getByRole("navigation", { name: "Navegação estrutural" });
    const current = container.querySelector('[aria-current="page"]');

    expect(nav.querySelector("ol")).toBeTruthy();
    expect(getByRole("link", { name: "Início" }).getAttribute("href")).toBe(
      "/",
    );
    expect(getByRole("link", { name: "Soluções" }).getAttribute("href")).toBe(
      "/solucoes",
    );
    expect(current?.textContent).toBe("Sistemas sob medida");
    expect(
      [...nav.querySelectorAll('[aria-hidden="true"]')].every(
        (separator) => separator.textContent === "/",
      ),
    ).toBe(true);
  });
});

describe("AccordionList", () => {
  it("mantém a resposta no DOM fechada e atualiza ARIA ao abrir", async () => {
    const user = userEvent.setup();
    const firstItem = showcaseFaqItems[0];

    if (!firstItem) {
      throw new Error("Amostra do Accordion precisa de ao menos um item.");
    }

    const { getByRole, container } = render(
      <AccordionList items={showcaseFaqItems} idPrefix="faq-teste" />,
    );
    const trigger = getByRole("button", {
      name: firstItem.question,
    });
    const content = container.querySelector("[data-accordion-content]");

    expect(trigger.closest("h3")).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(container.textContent).toContain(firstItem.answer);
    expect(content).toBeTruthy();
    expect(content?.getAttribute("data-state")).toBe("closed");
    expect(content?.className).toContain("data-[state=closed]:hidden");
    expect(content?.id).toBe("faq-teste-panel-0");
    expect(trigger.getAttribute("aria-controls")).toBe(content?.id);
    expect(document.getElementById(content?.id ?? "")).toBe(content);

    trigger.focus();
    await user.keyboard("{Enter}");

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const controls = trigger.getAttribute("aria-controls");
    expect(controls).toBe(content?.id);
    expect(document.getElementById(controls ?? "")).toBe(content);
    expect(getByRole("region", { name: firstItem.question })).toBeTruthy();
    expect(content?.getAttribute("data-state")).toBe("open");

    await user.keyboard("{Enter}");

    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(container.textContent).toContain(firstItem.answer);
    expect(content?.isConnected).toBe(true);
    expect(content?.getAttribute("data-state")).toBe("closed");
    expect(trigger.getAttribute("aria-controls")).toBe(content?.id);
    expect(document.getElementById(content?.id ?? "")).toBe(content);
  });

  it("preserva classes e tokens essenciais", () => {
    const { container } = render(
      <AccordionList items={showcaseFaqItems} className="mt-8" />,
    );
    const root = container.firstElementChild as HTMLElement;

    expect(root.className).toContain("border-t");
    expect(root.className).toContain("mt-8");
  });

  it("começa fechado, abre um item por vez e permite fechar o atual", async () => {
    const user = userEvent.setup();
    const { getAllByRole, getByRole } = render(
      <AccordionList items={showcaseFaqItems} idPrefix="faq-exclusivo" />,
    );
    const triggers = getAllByRole("button");

    expect(triggers).toHaveLength(2);
    expect(
      triggers.every(
        (trigger) => trigger.getAttribute("aria-expanded") === "false",
      ),
    ).toBe(true);

    const [first, second] = triggers;

    if (!first || !second) {
      throw new Error("Amostra do Accordion precisa de dois itens.");
    }

    await user.click(first);
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(second.getAttribute("aria-expanded")).toBe("false");

    await user.click(second);
    expect(first.getAttribute("aria-expanded")).toBe("false");
    expect(second.getAttribute("aria-expanded")).toBe("true");

    await user.click(second);
    expect(
      getByRole("button", { name: showcaseFaqItems[1]?.question }).getAttribute(
        "aria-expanded",
      ),
    ).toBe("false");
  });

  it("mantém o marcador decorativo neutro e o vermelho só nos estados do quadrado", async () => {
    const user = userEvent.setup();
    const firstItem = showcaseFaqItems[0];

    if (!firstItem) {
      throw new Error("Amostra do Accordion precisa de ao menos um item.");
    }

    const { getByRole, container } = render(
      <AccordionList items={showcaseFaqItems} idPrefix="faq-marcador" />,
    );
    const trigger = getByRole("button", { name: firstItem.question });
    const marker = trigger.querySelector("[data-accordion-marker]");
    const horizontal = trigger.querySelector(
      "[data-accordion-marker-horizontal]",
    );
    const vertical = trigger.querySelector("[data-accordion-marker-vertical]");
    const question = trigger.querySelector("span.text-pretty");

    expect(marker?.getAttribute("aria-hidden")).toBe("true");
    expect(marker?.getAttribute("role")).toBeNull();
    expect(horizontal?.getAttribute("role")).toBeNull();
    expect(vertical?.getAttribute("role")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    expect(marker?.className).toContain("border-border");
    expect(marker?.className).toContain("bg-transparent");
    expect(marker?.className).not.toMatch(/(?:^|\s)border-primary(?:\s|$)/);
    expect(marker?.className).not.toMatch(/(?:^|\s)bg-primary(?:\s|$)/);
    expect(horizontal?.className).toContain("bg-foreground");
    expect(vertical?.className).toContain("bg-foreground");
    expect(question?.className ?? "").not.toMatch(/primary/);
    expect(trigger.className).toContain("text-foreground");
    expect(trigger.className).toContain("hover:text-foreground");
    expect(trigger.className).toContain("focus-visible:text-foreground");
    expect(trigger.className).toContain("data-[state=open]:text-foreground");
    expect(trigger.className).not.toMatch(
      /text-primary|scale-|rotate-|active:/,
    );

    for (const node of [marker, horizontal, vertical]) {
      expect(node?.className).toMatch(/group-hover:(?:border|bg)-primary/);
      expect(node?.className).toMatch(
        /group-focus-visible:(?:border|bg)-primary/,
      );
      expect(node?.className).toContain("motion-safe:duration-fast");
      expect(node?.className).toContain("motion-safe:ease-standard");
      expect(node?.className).not.toMatch(
        /transition-transform|rotate-|scale-|opacity-|h-auto|w-auto/,
      );
    }

    expect(marker?.className).toContain("group-hover:border-primary");
    expect(marker?.className).toContain("group-focus-visible:border-primary");
    expect(marker?.className).toContain(
      "group-data-[state=open]:border-primary",
    );
    expect(horizontal?.className).toContain(
      "group-data-[state=open]:bg-primary",
    );
    expect(vertical?.className).toContain("group-data-[state=open]:hidden");
    expect(vertical?.className).not.toContain(
      "group-data-[state=open]:bg-primary",
    );

    const content = container.querySelector("[data-accordion-content]");
    expect(content?.className).toContain("data-[state=closed]:hidden");
    expect(content?.className).not.toMatch(
      /transition-\[height|animate-|rotate-|scale-/,
    );

    await user.click(trigger);

    expect(trigger.getAttribute("data-state")).toBe("open");
    expect(vertical?.className).toContain("group-data-[state=open]:hidden");
    expect(trigger.className).toContain("text-foreground");
  });

  it("preserva o fallback sem JavaScript do conteúdo fechado", () => {
    const globalsCss = readFileSync(
      join(process.cwd(), "src/styles/globals.css"),
      "utf8",
    );

    expect(globalsCss).toMatch(
      /@media \(scripting: none\) \{[\s\S]*\[data-accordion-content\][\s\S]*display:\s*block !important/,
    );
  });
});
