import { describe, expect, it } from "vitest";

import {
  listFooterItems,
  listNavigationItems,
  navigation,
} from "@/content/navigation";
import { listSolutions } from "@/lib/solutions";

const expectedHrefs = [
  "/solucoes",
  "/projetos",
  "/como-trabalhamos",
  "/sobre",
  "/contato",
];

describe("navigation", () => {
  it("contém os destinos públicos atuais", () => {
    const hrefs = listNavigationItems().map((item) => item.href);

    for (const href of expectedHrefs) {
      expect(hrefs).toContain(href);
    }
  });

  it("inclui as políticas aprovadas no Footer", () => {
    const hrefs = listNavigationItems().map((item) => item.href);

    expect(hrefs).toContain("/privacidade");
    expect(hrefs).toContain("/cookies");
    expect(hrefs).toContain("/termos");
  });

  it("não usa href vazio nem âncora genérica", () => {
    for (const item of listNavigationItems()) {
      expect(item.href).not.toBe("#");
      expect(item.href).not.toBe("");
      expect(item.href.includes("#")).toBe(false);
      expect(item.label.trim()).not.toBe("");
      expect(
        item.href.startsWith("/") || item.href.startsWith("https://"),
      ).toBe(true);
    }
  });

  it("define o CTA principal para o diagnóstico", () => {
    expect(navigation.cta).toEqual({
      label: "Solicitar diagnóstico",
      href: "/contato",
    });
  });

  it("mostra Projetos na navegação do Header", () => {
    expect(navigation.primary.map((item) => item.href)).toEqual([
      "/solucoes",
      "/projetos",
      "/como-trabalhamos",
      "/sobre",
    ]);
  });

  it("lista em Soluções as mesmas áreas das páginas internas", () => {
    const areas = navigation.primary.find(
      (item) => item.href === "/solucoes",
    )?.children;

    expect(areas?.map(({ label, href }) => ({ label, href }))).toEqual(
      listSolutions().map(({ title, href }) => ({ label: title, href })),
    );
  });

  it("não repete href nem label entre os grupos públicos do Footer", () => {
    const items = listFooterItems();
    const hrefs = items.map((item) => item.href);
    const labels = items.map((item) => item.label);

    expect(hrefs).toEqual([...new Set(hrefs)]);
    expect(labels).toEqual([...new Set(labels)]);
    expect(hrefs).toEqual([
      "/sobre",
      "/contato",
      "/solucoes",
      "/projetos",
      "/como-trabalhamos",
      "https://www.instagram.com/azworkcenter",
      "https://www.linkedin.com/in/az-work-center-214601216/",
      "/privacidade",
      "/cookies",
      "/termos",
    ]);
    expect(navigation.footer.social.map((item) => item.label)).toEqual([
      "Instagram",
      "LinkedIn",
    ]);
    expect(navigation.footer.company.map((item) => item.label)).toEqual([
      "Sobre",
      "Contato",
    ]);
    expect(navigation.footer.work.map((item) => item.label)).toEqual([
      "Soluções",
      "Projetos",
      "Como trabalhamos",
    ]);
    expect(navigation.footer.legal.map((item) => item.label)).toEqual([
      "Política de privacidade",
      "Política de cookies",
      "Termos de uso",
    ]);
  });
});
