/** @vitest-environment jsdom */

import { cleanup, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { navigation } from "@/content/navigation";

afterEach(() => {
  cleanup();
});

describe("menu de Soluções", () => {
  it("abre pelo teclado, mostra as quatro áreas e devolve o foco com Escape", async () => {
    const user = userEvent.setup();
    const { getByRole, container } = render(<DesktopNav />);
    const toggle = getByRole("button", { name: "Áreas de Soluções" });
    const panel = container.querySelector<HTMLElement>("[data-nav-panel]");

    expect(panel?.hidden).toBe(true);
    expect(toggle.getAttribute("aria-controls")).toBe(panel?.id);

    toggle.focus();
    await user.keyboard("{Enter}");
    expect(panel?.hidden).toBe(false);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(
      [...(panel?.querySelectorAll("a") ?? [])].map((link) =>
        link.getAttribute("href"),
      ),
    ).toEqual(navigation.primary[0]?.children?.map((child) => child.href));

    await user.tab();
    expect(panel?.contains(document.activeElement)).toBe(true);
    await user.keyboard("{Escape}");
    expect(panel?.hidden).toBe(true);
    expect(document.activeElement).toBe(toggle);
  });

  it("abre com o mouse e fecha quando o foco ou o clique sai do menu", async () => {
    const user = userEvent.setup();
    const { getByRole, container } = render(<DesktopNav />);
    const link = getByRole("link", { name: "Soluções" });
    const panel = container.querySelector<HTMLElement>("[data-nav-panel]");

    await user.hover(link);
    expect(panel?.hidden).toBe(false);
    expect(link.getAttribute("href")).toBe("/solucoes");

    await user.click(document.body);
    expect(panel?.hidden).toBe(true);
  });

  it("marca a área atual e o item pai", () => {
    const { container, getByRole } = render(
      <DesktopNav currentHref="/solucoes/web-growth" />,
    );

    expect(
      container
        .querySelector('[data-nav-panel] [aria-current="page"]')
        ?.getAttribute("href"),
    ).toBe("/solucoes/web-growth");
    expect(
      getByRole("link", { name: "Soluções" }).hasAttribute(
        "data-nav-parent-current",
      ),
    ).toBe(true);
  });
});
