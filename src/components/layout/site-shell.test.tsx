/** @vitest-environment jsdom */

import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { company } from "@/content/company";
import { listFooterItems } from "@/content/navigation";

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

describe("SiteHeader", () => {
  it("usa semântica de header e navegação principal", () => {
    const { getByRole } = render(<SiteHeader />);

    expect(getByRole("banner")).toBeTruthy();
    expect(getByRole("navigation", { name: "Principal" })).toBeTruthy();
  });

  it("expõe o wordmark acessível para a Home", () => {
    const { getByRole } = render(<SiteHeader />);
    const wordmark = getByRole("link", { name: company.name });

    expect(wordmark.getAttribute("href")).toBe("/");
    const images = [...wordmark.querySelectorAll("img")];
    expect(images).toHaveLength(2);
    expect(images[0]?.getAttribute("src")).toContain(
      "logo-az-work-center-vermelho-branco-horizontal",
    );
    expect(images[1]?.getAttribute("src")).toContain(
      "logo-az-work-center-branco-vermelho-horizontal",
    );
    expect(images.every((image) => image.getAttribute("alt") === "")).toBe(
      true,
    );
    expect(
      images.every((image) => image.getAttribute("width") === "1988"),
    ).toBe(true);
    expect(
      images.every((image) => image.getAttribute("height") === "616"),
    ).toBe(true);
  });

  it("aponta o CTA para o diagnóstico", () => {
    const { getByRole } = render(<SiteHeader />);
    const cta = getByRole("link", { name: "Solicitar diagnóstico" });

    expect(cta.getAttribute("href")).toBe("/contato");
  });

  it("preserva classes essenciais do chrome", () => {
    const { getByRole } = render(<SiteHeader className="mt-8" />);
    const className = getByRole("banner").className;

    expect(className).toContain("sticky");
    expect(className).toContain("mt-8");
    expect(className).toContain("bg-transparent");
    expect(className).not.toContain("border-b");
    expect(className).not.toContain("shadow");
    expect(className).not.toContain("bg-background");
    expect(className).not.toContain("fixed");
    expect(getByRole("banner").hasAttribute("data-site-header")).toBe(true);
    expect(getByRole("banner").hasAttribute("data-header-overlay")).toBe(false);
  });

  it("mantém o CTA, a moldura única e o menu mobile", () => {
    const { getByRole, container } = render(<SiteHeader />);
    const cta = getByRole("link", { name: "Solicitar diagnóstico" });
    const frame = container.querySelector("[data-header-frame]");
    const wordmark = getByRole("link", { name: company.name });
    const desktopNav = container.querySelector("[data-desktop-nav]");
    const header = getByRole("banner");

    expect(cta.getAttribute("href")).toBe("/contato");
    expect(cta.hasAttribute("data-nav-cta")).toBe(true);
    expect(cta.className).toContain("hover:bg-primary");
    expect(frame).toBeTruthy();
    expect(frame?.className).toContain("rounded-md");
    expect(frame?.className).toContain("border");
    expect(frame?.contains(wordmark)).toBe(true);
    expect(frame?.contains(desktopNav)).toBe(true);
    expect(frame?.contains(cta)).toBe(true);
    expect(header.contains(frame)).toBe(true);
    expect(header.className).not.toContain("border-b");
    expect(desktopNav?.className).not.toContain("rounded-md");
    expect(desktopNav?.className).not.toMatch(/(?:^|\s)border(?:\s|$)/);
    expect(container.querySelector("[data-header-desktop]")).toBeTruthy();
    expect(container.querySelector("[data-header-mobile]")).toBeTruthy();
    expect(getByRole("button", { name: "Abrir menu" })).toBeTruthy();
  });
});

describe("SiteHeader current page", () => {
  it("marca somente o href explícito como página atual", () => {
    const { getByRole } = render(<SiteHeader currentHref="/solucoes" />);
    const header = getByRole("banner");
    const current = header.querySelector('a[href="/solucoes"]');

    expect(current?.getAttribute("aria-current")).toBe("page");
    expect(current?.textContent).toBe("Soluções");
    expect(
      header.querySelector('a[href="/"]')?.getAttribute("aria-label"),
    ).toBe(company.name);
    expect(header.textContent).not.toContain("Início");
    expect(
      header.querySelector('a[href="/sobre"]')?.hasAttribute("aria-current"),
    ).toBe(false);
  });
});

describe("DesktopNav", () => {
  it("lista os destinos principais sem âncora vazia", () => {
    const { getByRole, container } = render(<DesktopNav />);
    const nav = getByRole("navigation", { name: "Principal" });
    const hrefs = [...nav.querySelectorAll("a")]
      .filter((link) => !link.closest("[data-nav-panel]"))
      .map((link) => link.getAttribute("href"));

    expect(hrefs).toEqual([
      "/solucoes",
      "/projetos",
      "/como-trabalhamos",
      "/sobre",
      "/contato",
    ]);
    expect(container.querySelector('a[href="#"]')).toBeNull();
    expect(nav.hasAttribute("data-desktop-nav")).toBe(true);
    expect(nav.className).not.toContain("rounded-md");
    expect(nav.className).not.toMatch(/(?:^|\s)border(?:\s|$)/);
    expect(nav.querySelectorAll("[data-nav-link]")).toHaveLength(4);
    expect(nav.querySelector("[aria-current]")).toBeNull();
    expect(nav.textContent).not.toContain("Início");
    expect(nav.querySelector("[data-nav-cta]")).toBeTruthy();
    expect(nav.querySelector("[data-nav-cta]")?.className).toContain(
      "hover:bg-primary",
    );
  });
});

describe("SiteFooter", () => {
  it("mostra assinatura oficial e informações aprovadas", () => {
    const { getByRole, getByText, queryByText } = render(<SiteFooter />);
    const footer = getByRole("contentinfo");

    expect(footer.tagName).toBe("FOOTER");
    const brand = getByRole("link", { name: company.name });
    expect(brand.getAttribute("href")).toBe("/");
    const brandImage = brand.querySelector("img");
    expect(brandImage?.getAttribute("src")).toContain(
      "logo-az-work-center-vermelho-branco-horizontal",
    );
    expect(brandImage?.getAttribute("alt")).toBe("");
    expect(brandImage?.getAttribute("width")).toBe("1988");
    expect(brandImage?.getAttribute("height")).toBe("616");
    expect(brand.querySelector('img[src*="slogan"]')).toBeNull();
    expect(getByText(company.descriptor)).toBeTruthy();
    expect(queryByText(company.regionLabel)).toBeNull();
    expect(queryByText(/soluções que transformam/i)).toBeNull();
    expect(footer.textContent).toContain(
      `© ${new Date().getFullYear()} ${company.name}. Todos os direitos reservados. · CNPJ: ${company.cnpj}`,
    );
  });

  it("agrupa Empresa, Atuação e políticas com os hrefs aprovados", () => {
    const { getByRole } = render(<SiteFooter />);
    const socialNav = getByRole("navigation", {
      name: "Navegação das redes sociais",
    });
    const companyNav = getByRole("navigation", {
      name: "Navegação da empresa",
    });
    const workNav = getByRole("navigation", { name: "Áreas de atuação" });
    const legalNav = getByRole("navigation", { name: "Políticas e termos" });

    expect(
      [...socialNav.querySelectorAll("a")].map((link) => [
        link.textContent?.replace(" (abre em nova aba)", "").trim(),
        link.getAttribute("href"),
        link.getAttribute("target"),
        link.getAttribute("rel"),
      ]),
    ).toEqual([
      [
        "Instagram",
        "https://www.instagram.com/azworkcenter",
        "_blank",
        "noopener noreferrer",
      ],
      [
        "LinkedIn",
        "https://www.linkedin.com/in/az-work-center-214601216/",
        "_blank",
        "noopener noreferrer",
      ],
    ]);
    expect(
      [...companyNav.querySelectorAll("a")].map((link) => [
        link.textContent?.trim(),
        link.getAttribute("href"),
      ]),
    ).toEqual([
      ["Sobre", "/sobre"],
      ["Contato", "/contato"],
    ]);
    expect(
      [...workNav.querySelectorAll("a")].map((link) => [
        link.textContent?.trim(),
        link.getAttribute("href"),
      ]),
    ).toEqual([
      ["Soluções", "/solucoes"],
      ["Projetos", "/projetos"],
      ["Como trabalhamos", "/como-trabalhamos"],
    ]);
    expect(
      [...legalNav.querySelectorAll("a")].map((link) => [
        link.textContent?.trim(),
        link.getAttribute("href"),
      ]),
    ).toEqual([
      ["Política de privacidade", "/privacidade"],
      ["Política de cookies", "/cookies"],
      ["Termos de uso", "/termos"],
    ]);
    expect(socialNav.querySelectorAll('a[href*="linkedin.com"]')).toHaveLength(
      1,
    );
    expect(
      socialNav.querySelector('a[href*="instagram.com"] svg'),
    ).toBeTruthy();
    expect(
      socialNav.querySelector('a[href*="instagram.com"] [aria-hidden="true"]'),
    ).toBeTruthy();
    expect(socialNav.querySelector('a[href*="linkedin.com"] svg')).toBeTruthy();
    expect(
      socialNav.querySelector('a[href*="linkedin.com"] [aria-hidden="true"]'),
    ).toBeTruthy();
    expect(companyNav.querySelector("svg")).toBeNull();
    expect(companyNav.querySelector("ul")).toBeTruthy();
    expect(workNav.querySelector("ul")).toBeTruthy();
    expect(legalNav.querySelector("ul")).toBeTruthy();
  });

  it("mantém a ordem semântica marca, empresa, atuação, copyright e políticas", () => {
    const { getByRole } = render(<SiteFooter />);
    const footer = getByRole("contentinfo");
    const brand = getByRole("link", { name: company.name });
    const socialNav = getByRole("navigation", {
      name: "Navegação das redes sociais",
    });
    const companyNav = getByRole("navigation", {
      name: "Navegação da empresa",
    });
    const workNav = getByRole("navigation", { name: "Áreas de atuação" });
    const legalNav = getByRole("navigation", { name: "Políticas e termos" });
    const copyright = footer.querySelector("[data-footer-bottom] p");

    expect(
      brand.compareDocumentPosition(companyNav) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      companyNav.compareDocumentPosition(workNav) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      workNav.compareDocumentPosition(socialNav) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      socialNav.compareDocumentPosition(copyright!) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      copyright!.compareDocumentPosition(legalNav) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(footer.querySelector("[tabindex]")).toBeNull();
  });

  it("agrupa a navegação à direita e mantém duas colunas em todos os breakpoints", () => {
    const { getByRole } = render(<SiteFooter />);
    const footer = getByRole("contentinfo");
    const top = footer.querySelector("[data-footer-top]");
    const navigation = footer.querySelector("[data-footer-navigation]");
    const bottom = footer.querySelector("[data-footer-bottom]");
    const legalList = footer.querySelector(
      '[aria-label="Políticas e termos"] ul',
    );

    expect(top?.className).toContain("md:grid-cols-[minmax(0,1fr)_auto]");
    expect(top?.className).not.toContain("lg:grid-cols-3");
    expect(navigation?.className).toContain("grid-cols-3");
    expect(navigation?.className).toContain("w-full");
    expect(navigation?.className).not.toMatch(
      /overflow-x-hidden|overflow-x-clip/,
    );
    expect(navigation?.className).toContain(
      "md:grid-cols-[max-content_max-content_max-content]",
    );
    expect(navigation?.className).toContain("md:justify-self-end");
    expect(bottom?.className).toContain("lg:justify-between");
    expect(legalList?.className).toContain("flex-col");
    expect(legalList?.className).toContain("md:flex-row");
    expect(legalList?.className).toContain("md:justify-end");
  });

  it("permanece no fluxo, visível e sem altura ou overflow que corte o conteúdo", () => {
    const { getByRole } = render(<SiteFooter />);
    const footer = getByRole("contentinfo");
    const className = footer.className;

    expect(className).not.toMatch(
      /hidden|h-screen|max-h-|overflow-hidden|overflow-y-hidden/,
    );
    expect(footer.getAttribute("hidden")).toBeNull();
    expect(className).not.toContain("absolute");
    expect(className).not.toContain("fixed");
  });

  it("não exibe cidade, slogan antigo nem canais não aprovados", () => {
    const { container, queryByRole } = render(<SiteFooter />);
    const text = container.textContent ?? "";

    expect(text).not.toMatch(/vitória da conquista/i);
    expect(text).not.toMatch(/soluções que transformam/i);
    expect(text).not.toMatch(/whatsapp/i);
    expect(text).not.toMatch(/facebook/i);
    expect(text).not.toMatch(/@/);
    expect(text).not.toMatch(/\(\d{2}\)\s*\d/);
    expect(
      queryByRole("link", { name: /e-mail|telefone|endereço/i }),
    ).toBeNull();
  });

  it("não repete destinos nem labels de navegação", () => {
    const { getByRole } = render(<SiteFooter />);
    const footer = getByRole("contentinfo");
    const hrefs = [...footer.querySelectorAll("a")]
      .map((link) => link.getAttribute("href"))
      .filter((href): href is string => href !== null && href !== "/");
    const labels = [...footer.querySelectorAll("a")]
      .map((link) => link.textContent?.trim())
      .filter(
        (label): label is string => Boolean(label) && label !== company.name,
      );

    expect(hrefs).toEqual([...new Set(hrefs)]);
    expect(labels).toEqual([...new Set(labels)]);
    expect(hrefs).toEqual(listFooterItems().map((item) => item.href));
  });

  it("não apresenta preferências de cookies", () => {
    const { queryByRole, queryByText } = render(<SiteFooter />);

    expect(queryByText("Preferências de cookies")).toBeNull();
    expect(
      queryByRole("button", { name: /preferências de cookies/i }),
    ).toBeNull();
  });
});
