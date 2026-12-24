/** @vitest-environment jsdom */

import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import HowWeWorkPage from "@/app/(marketing)/como-trabalhamos/page";
import AboutPage from "@/app/(marketing)/sobre/page";
import { about } from "@/content/about";
import { howWeWork } from "@/content/how-we-work";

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

describe("institutional pages", () => {
  it("explica o método sem inventar SLA, preço ou prazo", () => {
    const { getAllByRole, container } = render(<HowWeWorkPage />);
    const text = container.textContent ?? "";

    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector("main")?.id).toBe("conteudo");
    for (const stage of howWeWork.path.stages) {
      expect(text).toContain(stage.text);
      expect(text).toContain(stage.delivery);
    }
    expect(
      container.querySelectorAll("#caminho-do-projeto ol > li"),
    ).toHaveLength(4);
    for (const item of [
      ...howWeWork.agreements.scope.items,
      ...howWeWork.agreements.items,
    ]) {
      expect(text).toContain(item.title);
      expect(text).toContain(item.description);
    }
    for (const option of howWeWork.contracting.options) {
      expect(text).toContain(option.title);
      expect(text).toContain(option.fit);
      expect(text).toContain(option.flow);
    }
    for (const principle of howWeWork.contracting.principles.items) {
      expect(text).toContain(principle);
    }
    expect(text).not.toMatch(/tabela de preço|em breve/i);
    expect(text).not.toMatch(/\d+\s*dias úteis/i);
  });

  it("conta a história familiar sem currículo ou credencial inventada", () => {
    const { getAllByRole, getByText, container, queryByText } = render(
      <AboutPage />,
    );
    const text = container.textContent ?? "";

    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(getByText(about.history.title)).toBeTruthy();
    expect(text).toContain("abril de 2020");
    expect(text).toContain("Gildásio");
    expect(text).toContain("AZ News");
    expect(text).toContain("não atua na operação tecnológica");
    expect(text).toContain(
      "O AZ News é uma vertente de comunicação e mídia ligada à trajetória da AZ Work Center, conduzida por Gildásio e com operação própria.",
    );
    expect(text).toContain(
      "não integra o portfólio de soluções tecnológicas apresentado neste site",
    );
    expect(text).not.toMatch(/não é cliente da AZ Work Center/i);
    expect(queryByText(/bacharel|certificado|linkedin/i)).toBeNull();
    expect(
      container.querySelectorAll("img:not([alt='']):not([alt^='Foto de '])"),
    ).toHaveLength(0);
    expect(text).not.toMatch(/currículo|especialista número/i);
  });

  it("reúne a apresentação dos dois fundadores em Sobre, sem repetição", () => {
    const { container, getByRole } = render(<AboutPage />);
    const section = container.querySelector("#fundadores");

    expect(section).toBeTruthy();
    expect(
      getByRole("heading", { level: 2, name: about.foundersSection.title }),
    ).toBeTruthy();
    expect(section?.querySelectorAll("article")).toHaveLength(2);

    for (const founder of about.founders) {
      expect(
        getByRole("heading", { level: 3, name: founder.name }),
      ).toBeTruthy();
      expect(section?.textContent).toContain(founder.role);
      expect(section?.textContent).toContain(founder.bio);
      for (const area of founder.areas) {
        expect(section?.textContent).toContain(area);
      }
    }

    expect(
      [...(section?.querySelectorAll("img") ?? [])].map((image) =>
        image.getAttribute("alt"),
      ),
    ).toEqual(about.founders.map((founder) => `Foto de ${founder.name}`));
  });

  it("usa o Header sobreposto em Como trabalhamos e em Sobre", () => {
    const about = render(<AboutPage />);
    const howWeWorkPage = render(<HowWeWorkPage />);
    const aboutMain = about.container.querySelector("main");
    const howWeWorkMain = howWeWorkPage.container.querySelector("main");

    expect(aboutMain?.hasAttribute("data-header-overlay")).toBe(true);
    expect(howWeWorkMain?.hasAttribute("data-header-overlay")).toBe(true);
  });

  it("fecha Como trabalhamos com perguntas, chamada e as quatro soluções", () => {
    const { container } = render(<HowWeWorkPage />);
    const close = container.querySelector("#fechamento");

    expect(close?.getAttribute("data-surface")).toBe("dark");
    expect(close?.textContent).toContain(howWeWork.cta.title);
    for (const faq of howWeWork.faqs) {
      expect(close?.textContent).toContain(faq.question);
    }
    expect(
      close?.querySelectorAll("[data-close='related'] a[href^='/solucoes/']"),
    ).toHaveLength(4);
  });

  it("abre Sobre como página informativa, sem botões", () => {
    const { container } = render(<AboutPage />);
    const opening = container.querySelector("[data-about-opening]");

    expect(opening?.querySelector("h1")?.textContent).toBe(
      about.intro.headline,
    );
    expect(opening?.textContent).toContain("Vitória da Conquista");
    expect(opening?.querySelectorAll("img[alt='']")).toHaveLength(2);
    expect(opening?.querySelector("a[href='/contato'], button")).toBeNull();
  });

  it("conta a história em ordem, da origem até hoje", () => {
    const { container } = render(<AboutPage />);
    const items = [...container.querySelectorAll("#historia ol > li")];

    expect(items).toHaveLength(about.history.moments.length);
    about.history.moments.forEach((moment, index) => {
      expect(items[index]?.textContent).toContain(moment.when);
      expect(items[index]?.querySelector("h3")?.textContent).toBe(moment.title);
    });
  });

  it("reúne princípios e região de atuação em Como pensamos", () => {
    const { container } = render(<AboutPage />);
    const beliefs = container.querySelector("#como-pensamos");

    expect(beliefs?.textContent).toContain(about.beliefs.region.title);
    expect(beliefs?.querySelectorAll("ul > li")).toHaveLength(
      about.beliefs.principles.length,
    );
  });

  it("deixa uma única chamada para contato no fim de Sobre", () => {
    const { container } = render(<AboutPage />);
    const calls = [...container.querySelectorAll("a[href='/contato']")];

    expect(calls).toHaveLength(1);
    expect(calls[0]?.closest("#conversa")).toBeTruthy();
    expect(container.querySelector("main")?.lastElementChild?.id).toBe(
      "conversa",
    );
  });

  it("identifica a página pelo eyebrow, sem breadcrumb", () => {
    for (const [page, name] of [
      [<HowWeWorkPage key="como" />, howWeWork.title],
      [<AboutPage key="sobre" />, about.title],
    ] as const) {
      const { container, unmount } = render(page);

      expect(
        container.querySelector('nav[aria-label="Navegação estrutural"]'),
      ).toBeNull();
      expect(container.querySelector("main p")?.textContent).toBe(name);
      unmount();
    }
  });

  it("não repete a mesma ilustração em Como trabalhamos e em Sobre", () => {
    const { container } = render(
      <>
        <HowWeWorkPage />
        <AboutPage />
      </>,
    );
    const sources = [...container.querySelectorAll("img")].map((image) =>
      image.getAttribute("src"),
    );

    expect(new Set(sources).size).toBe(sources.length);
  });

  it("abre Como trabalhamos com o percurso ilustrado e uma âncora válida", () => {
    const { container, getByRole } = render(<HowWeWorkPage />);
    const hero = container.querySelector(
      "[data-solution-hero='como-trabalhamos']",
    );
    const next = getByRole("link", { name: "Ver como funciona" });

    expect(hero?.querySelector("h1")?.textContent).toBe(
      howWeWork.intro.headline,
    );
    expect(hero?.querySelectorAll("img[alt='']")).toHaveLength(2);
    expect(hero?.textContent).not.toContain("Soluções");
    expect(container.querySelector(next.getAttribute("href")!)).toBeTruthy();
  });
});
