/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { solutionOfferArt } from "@/app/(marketing)/solucoes/solution-offer-art";
import { SolutionOffers } from "@/app/(marketing)/solucoes/solution-offers";
import SolutionsIndexPage from "@/app/(marketing)/solucoes/page";
import { SiteHeader } from "@/components/layout/site-header";
import { company } from "@/content/company";
import { contact } from "@/content/contact";
import { navigation } from "@/content/navigation";
import { solutionsIndex } from "@/content/solutions-index";
import SolutionPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/(marketing)/solucoes/[slug]/page";
import { sistemasSobMedida } from "@/content/solutions/sistemas-sob-medida";
import { createRootMetadata } from "@/lib/metadata";
import { listRelatedSolutions, listSolutions } from "@/lib/solutions";
import { renderToStaticMarkup } from "react-dom/server";
import { solutionSlugs } from "@/types/content";

class IntersectionObserverStub {
  observe = vi.fn();
  disconnect = vi.fn();
  unobserve = vi.fn();
  takeRecords = vi.fn(() => []);
  root = null;
  rootMargin = "";
  thresholds = [];

  constructor(callback: IntersectionObserverCallback) {
    void callback;
  }
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);

afterEach(() => {
  cleanup();
});

vi.mock("@/app/(marketing)/contato/actions", () => ({
  submitContactAction: vi.fn(async () => ({ status: "idle" })),
  submitSolutionsBriefAction: vi.fn(async () => ({ status: "idle" })),
}));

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

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

describe("solutions routes", () => {
  it("prerenderiza somente os slugs aprovados", () => {
    expect(generateStaticParams()).toEqual(
      solutionSlugs.map((slug) => ({ slug })),
    );
  });

  it("gera metadata única por solução", async () => {
    const titles = new Set<string>();

    for (const slug of solutionSlugs) {
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug }),
      });

      expect(typeof metadata.title).toBe("string");
      expect(typeof metadata.description).toBe("string");
      titles.add(String(metadata.title));
    }

    expect(titles.size).toBe(solutionSlugs.length);

    const produtos = await generateMetadata({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });

    expect(produtos.title).toBe("Produtos digitais e SaaS");
    expect(produtos.description).toContain("MVP");
    expect(String(produtos.description)).not.toMatch(/—/);
  });

  it("chama notFound para slug inválido", async () => {
    await expect(
      SolutionPage({ params: Promise.resolve({ slug: "nao-existe" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("renderiza o índice com um H1 e links reais", () => {
    const { getAllByRole, getByRole, queryByRole, container } = render(
      <>
        <SiteHeader currentHref="/solucoes" />
        <SolutionsIndexPage />
      </>,
    );
    const heroCopies = [
      solutionsIndex.eyebrow,
      solutionsIndex.title,
      solutionsIndex.text,
      solutionsIndex.explore.label,
    ];
    const header = container.querySelector("[data-site-header]");

    if (!header) {
      throw new Error("Header ausente na composição de /solucoes");
    }
    const solutionsLink = header.querySelector('a[href="/solucoes"]');
    const hero = container.querySelector("[data-solutions-hero]");
    const art = hero?.querySelector("[data-solutions-art]");
    const picture = art?.querySelector("picture");
    const desktopSource = picture?.querySelector("source");
    const heroImage = picture?.querySelector("img");
    const globals = readFileSync(
      join(process.cwd(), "src/styles/globals.css"),
      "utf8",
    );
    const tokens = readFileSync(
      join(process.cwd(), "design-system/tokens.css"),
      "utf8",
    );
    const heroSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/solutions-hero.tsx"),
      "utf8",
    );
    const pageSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/page.tsx"),
      "utf8",
    );
    const headerSlot = readFileSync(
      join(process.cwd(), "src/app/(marketing)/@header/solucoes/page.tsx"),
      "utf8",
    );

    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      getByRole("heading", { level: 1, name: solutionsIndex.title }),
    ).toBeTruthy();
    expect(container.textContent).toContain(solutionsIndex.eyebrow);
    expect(container.textContent).toContain(solutionsIndex.text);
    expect(hero?.textContent).not.toContain("04");
    expect(container.textContent).not.toContain("frentes de atuação");
    expect(heroSource).not.toContain("frentes de atuação");
    expect(hero?.querySelector("[data-solutions-numeral]")).toBeNull();
    expect(hero?.querySelector("[data-solutions-mark]")).toBeNull();
    expect(hero?.querySelector("[data-solutions-halo]")).toBeNull();
    for (const copy of heroCopies) {
      expect(copy).not.toContain("—");
    }
    expect(container.querySelector("main")?.id).toBe("conteudo");
    expect(
      container.querySelector("main")?.hasAttribute("data-header-surface"),
    ).toBe(false);
    expect(
      container.querySelector("main")?.hasAttribute("data-header-overlay"),
    ).toBe(true);
    expect(hero?.getAttribute("data-surface")).toBe("dark");
    expect(header.getAttribute("data-surface")).toBe("dark");
    expect(globals).toMatch(
      /body:has\(\[data-header-overlay\]\) \[data-site-header\] \{[\s\S]*background-color: transparent;/,
    );
    expect(globals).not.toMatch(/data-header-surface="dark"/);
    expect(
      queryByRole("navigation", { name: "Navegação estrutural" }),
    ).toBeNull();
    expect(header.textContent).not.toContain("Início");
    expect(
      header.querySelector('a[href="/"]')?.getAttribute("aria-label"),
    ).toBe(company.name);
    expect(headerSlot).toContain('currentHref="/solucoes"');
    expect(headerSlot).not.toMatch(/['"]use client['"]/);
    expect(solutionsLink?.getAttribute("aria-current")).toBe("page");
    expect(solutionsLink?.getAttribute("href")).toBe("/solucoes");
    expect(
      getByRole("link", { name: solutionsIndex.explore.label }).getAttribute(
        "href",
      ),
    ).toBe("#ofertas");
    expect(container.querySelector("#ofertas")).toBeTruthy();
    expect(art?.getAttribute("aria-hidden")).toBe("true");
    expect(desktopSource?.getAttribute("media")).toBe("(min-width: 1024px)");
    expect(desktopSource?.getAttribute("srcset")).toBe(
      "/media/solutions/solutions-hero-modules-desktop.webp",
    );
    expect(heroImage?.getAttribute("src")).toBe(
      "/media/solutions/solutions-hero-modules-mobile.webp",
    );
    expect(heroImage?.getAttribute("alt")).toBe("");
    expect(heroImage?.getAttribute("width")).toBe("941");
    expect(heroImage?.getAttribute("height")).toBe("1672");
    expect(desktopSource?.getAttribute("width")).toBe("1672");
    expect(desktopSource?.getAttribute("height")).toBe("941");
    expect(picture?.querySelectorAll("img")).toHaveLength(1);
    expect(picture?.querySelectorAll("source")).toHaveLength(1);
    expect(heroSource).not.toContain("use client");
    expect(heroSource).not.toContain("next/image");
    expect(pageSource).not.toContain("scroll-mt-header");
    expect(globals).not.toMatch(
      /data-solutions-numeral|data-solutions-mark|data-solutions-halo|solutions-mark-in/,
    );
    expect(globals).toMatch(/object-fit:\s*cover/);
    expect(globals).toMatch(
      /@media \(prefers-reduced-motion: no-preference\) \{\s*html \{\s*scroll-behavior: smooth;/,
    );
    expect(tokens).toMatch(/scroll-padding-top:\s*var\(--header-height\)/);
    expect(tokens).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*scroll-behavior:\s*auto !important;/,
    );
    expect(container.textContent).toContain(
      "Quatro frentes, um mesmo ponto de partida",
    );
    expect(container.textContent).not.toContain(
      "Quatro ofertas, um mesmo ponto de partida",
    );
    expect(container.textContent).toContain(solutionsIndex.close.title);
    expect(container.textContent).toContain(solutionsIndex.close.text);
    expect(container.textContent).toContain(solutionsIndex.close.next.title);

    for (const solution of listSolutions()) {
      expect(
        getByRole("link", {
          name: `Ver solução de ${solution.title}`,
        }).getAttribute("href"),
      ).toBe(solution.href);
    }
  });

  it("associa cada frente de #ofertas ao asset e ao href corretos", () => {
    const { container, getAllByRole } = render(<SolutionsIndexPage />);
    const offers = container.querySelector("#ofertas");
    const articles = offers?.querySelectorAll("[data-offer-article]");
    const stageSource = readFileSync(
      join(
        process.cwd(),
        "src/app/(marketing)/solucoes/solution-offers-stage.tsx",
      ),
      "utf8",
    );
    const offersSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/solution-offers.tsx"),
      "utf8",
    );
    const heroSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/solutions-hero.tsx"),
      "utf8",
    );
    const pageSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/page.tsx"),
      "utf8",
    );
    const styles = readFileSync(
      join(process.cwd(), "src/styles/globals.css"),
      "utf8",
    );
    const offersStart = styles.indexOf("[data-offers-layout]");
    const offersCss = styles.slice(
      offersStart,
      styles.indexOf(
        "@media (prefers-reduced-motion: no-preference)",
        offersStart,
      ),
    );
    const stageRules = [
      ...offersCss.matchAll(/\[data-offers-stage\] \{[^}]*\}/g),
    ]
      .map((match) => match[0])
      .join("\n");
    const solutions = listSolutions();

    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(offers).toBeTruthy();
    expect(offers?.querySelector("ol")).toBeNull();
    expect(offers?.innerHTML).not.toContain("lg:grid-cols-12");
    expect(articles).toHaveLength(solutions.length);
    expect(offersSource).not.toContain("use client");
    expect(stageSource).toContain("IntersectionObserver");
    expect(stageSource).not.toContain("addEventListener");
    expect(stageSource).not.toContain("solutionsIndex");
    expect(heroSource).toContain("title={solutionsIndex.title}");
    expect(heroSource).toContain("description={solutionsIndex.text}");
    expect(heroSource).toContain("href={solutionsIndex.explore.href}");
    expect(pageSource).not.toContain("force-dynamic");
    expect(pageSource).not.toContain("cookies(");
    expect(pageSource).not.toContain("headers(");
    expect(solutionOfferArt["sistemas-sob-medida"]).toBe(
      "/media/solutions/solution-sistemas-sob-medida.webp",
    );
    expect(solutionOfferArt["automacao-inteligencia-artificial"]).toBe(
      "/media/solutions/solution-automacao-ia.webp",
    );
    expect(solutionOfferArt["produtos-digitais-mvp"]).toBe(
      "/media/solutions/solution-produtos-digitais.webp",
    );
    expect(solutionOfferArt["web-growth"]).toBe(
      "/media/solutions/solution-web-vendas.webp",
    );
    expect(stageRules).not.toContain("--az-ink-950");
    expect(stageRules).not.toContain("border");
    expect(stageRules).not.toContain("radius");
    expect(offersCss).toContain("object-fit: contain");
    expect(offersCss).toContain("position: sticky");
    expect(offersCss).not.toContain("object-fit: cover");
    expect(offers?.textContent).toContain(
      "Quatro frentes que podem atuar separadamente ou em conjunto, conforme o momento e a necessidade do negócio.",
    );
    expect(offers?.textContent).not.toContain(
      "Cada faixa aponta para a página da solução.",
    );
    expect(offers?.textContent).not.toContain("Não é uma grade de cards");
    expect(offers?.textContent).not.toContain(
      "Sistemas, portais e integrações que organizam o que hoje está em planilha, WhatsApp e ferramentas soltas.",
    );
    expect(offers?.textContent).not.toContain(
      "Automações e inteligência artificial com validação humana",
    );
    expect(offers?.textContent).toContain(
      "Projetamos sistemas, portais e integrações para centralizar a operação e substituir planilhas, WhatsApp e ferramentas desconectadas.",
    );
    expect(offers?.textContent).toContain(
      "Os projetos podem reunir gestão comercial, estoque, financeiro, dashboards, portais internos e fluxos multiusuário.",
    );
    expect(offers?.textContent).toContain(
      "Automatizamos tarefas repetitivas e aplicamos IA em atendimento, documentos, análise e busca de informações, com validação humana nos pontos críticos.",
    );
    expect(offers?.textContent).toContain(
      "As soluções podem conectar ferramentas, organizar bases de conhecimento e acelerar rotinas administrativas e comerciais sem substituir a equipe.",
    );
    expect(offers?.textContent).toContain(
      "Transformamos ideias em produtos digitais validáveis, de MVPs a plataformas SaaS, com uma base técnica preparada para evoluir.",
    );
    expect(offers?.textContent).toContain(
      "Trabalhamos da descoberta à primeira versão funcional, validando a proposta antes de ampliar o investimento.",
    );
    expect(offers?.textContent).toContain(
      "Criamos sites, landing pages e lojas virtuais preparados para captar demanda, medir comportamento e transformar visitas em oportunidades.",
    );
    expect(offers?.textContent).toContain(
      "Estruturamos analytics, eventos, SEO técnico e otimização de conversão para que presença digital e mídia trabalhem com dados.",
    );
    expect(offers?.textContent).toContain("Produtos digitais e SaaS");
    expect(offers?.textContent).toContain(
      "Ver solução de Produtos digitais e SaaS",
    );
    expect(offers?.textContent).not.toContain(
      "Criamos sistemas que centralizam processos, dados e integrações para reduzir retrabalho e dar mais controle à operação.",
    );
    expect(offers?.querySelectorAll("h3").length).toBe(4);
    expect(
      [...(offers?.querySelectorAll("h3") ?? [])].some(
        (heading) => heading.textContent === "SaaS",
      ),
    ).toBe(false);

    articles?.forEach((article, index) => {
      const solution = solutions[index];
      if (!solution) {
        throw new Error("Frente ausente");
      }

      const asset = solutionOfferArt[solution.slug];
      const link = article.querySelector("a");
      const figureSource = article.querySelector("source");
      const stageFrame = offers?.querySelectorAll("[data-offer-frame]")[index];

      expect(article.textContent).toContain(solution.title);
      expect(article.textContent).toContain(solution.preview.indexLead);
      if (solution.preview.indexDetail) {
        expect(article.textContent).toContain(solution.preview.indexDetail);
      }
      expect(article.textContent).not.toContain(solution.preview.homeSummary);
      for (const capability of solution.preview.capabilities) {
        expect(article.textContent).toContain(capability);
      }
      expect(link?.getAttribute("href")).toBe(solution.href);
      expect(link?.textContent).toBe(`Ver solução de ${solution.title}`);
      expect(figureSource?.getAttribute("media")).toBe("(max-width: 1023px)");
      expect(figureSource?.getAttribute("srcset")).toBe(asset);
      expect(article.querySelector("img")?.getAttribute("alt")).toBe("");
      expect(stageFrame?.querySelector("source")?.getAttribute("media")).toBe(
        "(min-width: 1024px)",
      );
      expect(stageFrame?.querySelector("source")?.getAttribute("srcset")).toBe(
        asset,
      );
      expect(stageFrame?.querySelector("img")?.getAttribute("alt")).toBe("");
      expect(stageSource).not.toContain(solution.title);
      expect(stageSource).not.toContain(solution.preview.indexLead);
    });
  });

  it("renderiza cada solução com conteúdo específico e sem formulário", async () => {
    for (const solution of listSolutions()) {
      const page = await SolutionPage({
        params: Promise.resolve({ slug: solution.slug }),
      });
      const { getAllByRole, getByRole, container } = render(page);

      expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        getByRole("heading", { level: 1, name: solution.intro.headline }),
      ).toBeTruthy();
      expect(container.textContent).toContain(
        solution.automationFit?.band.automaticText ??
          solution.productNarrative?.situations.items[0]?.situation ??
          solution.webNarrative?.traffic.layers[0].title ??
          solution.symptoms[0]!.title,
      );
      expect(container.textContent).toContain(solution.faqs[0]!.question);
      expect(container.querySelector("form")).toBeNull();
      expect(container.querySelector("input")).toBeNull();
      expect(
        container.querySelector("main")?.hasAttribute("data-header-overlay"),
      ).toBe(
        [
          "sistemas-sob-medida",
          "automacao-inteligencia-artificial",
          "produtos-digitais-mvp",
          "web-growth",
        ].includes(solution.slug),
      );
      expect(
        container.querySelector("main")?.hasAttribute("data-header-surface"),
      ).toBe(false);
      expect(
        getByRole("navigation", { name: "Navegação estrutural" }),
      ).toBeTruthy();
      expect(getByRole("link", { name: "Início" }).getAttribute("href")).toBe(
        "/",
      );
      expect(getByRole("link", { name: "Soluções" }).getAttribute("href")).toBe(
        "/solucoes",
      );
      const diagnosisLinks = getAllByRole("link", {
        name: "Solicitar diagnóstico",
      });
      expect(diagnosisLinks.length).toBeGreaterThan(0);
      for (const link of diagnosisLinks) {
        expect(link.getAttribute("href")).toBe("/contato");
      }

      const related = listRelatedSolutions(solution.relatedSlugs);

      if (solution.slug === "sistemas-sob-medida") {
        const close = container.querySelector(
          "[data-sistemas-block='fechamento']",
        );
        expect(close).toBeTruthy();
        for (const item of related) {
          expect(close?.textContent).toContain(item.title);
          expect(close?.querySelector(`a[href="${item.href}"]`)).toBeTruthy();
          expect(close?.textContent).not.toContain(item.preview.indexLead);
        }
      } else if (
        solution.slug === "automacao-inteligencia-artificial" ||
        solution.slug === "produtos-digitais-mvp"
      ) {
        const close = container.querySelector(
          "[data-automation-close], [data-solution-close]",
        );
        expect(close).toBeTruthy();
        for (const item of related) {
          expect(close?.textContent).toContain(item.title);
          expect(close?.querySelector(`a[href="${item.href}"]`)).toBeTruthy();
          expect(close?.textContent).not.toContain(item.preview.homeSummary);
        }
      } else {
        const relatedSection = container
          .querySelector("#relacionadas-titulo")
          ?.closest("section");

        expect(relatedSection).toBeTruthy();
        for (const item of related) {
          expect(relatedSection?.textContent).toContain(item.title);
          expect(relatedSection?.textContent).toContain(
            item.preview.homeSummary,
          );
          expect(relatedSection?.textContent).not.toContain(
            item.preview.indexLead,
          );
          if (item.preview.indexDetail) {
            expect(relatedSection?.textContent).not.toContain(
              item.preview.indexDetail,
            );
          }
        }
      }

      cleanup();
    }
  });

  it("fecha a página em uma única seção de argumento e diagnóstico", () => {
    const pageSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/page.tsx"),
      "utf8",
    );
    const closeSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/solutions-close.tsx"),
      "utf8",
    );
    const offersCss = readFileSync(
      join(process.cwd(), "src/styles/globals.css"),
      "utf8",
    );
    const { container, getByRole, getAllByRole, queryByRole } = render(
      <SolutionsIndexPage />,
    );
    const close = container.querySelector("#fechamento");
    const offers = container.querySelector("#ofertas");
    const form = close?.querySelector("form");

    expect(close).toBeTruthy();
    expect(container.querySelectorAll("#fechamento")).toHaveLength(1);
    expect(close?.tagName).toBe("SECTION");
    expect(close?.querySelector("footer")).toBeNull();
    expect(close?.getAttribute("data-surface")).toBe("light");
    expect(close?.querySelector("[data-solutions-close-rule]")).toBeNull();
    expect(close?.querySelector("[data-surface='brand']")).toBeNull();
    expect(close?.textContent).toContain(solutionsIndex.close.eyebrow);
    expect(
      getByRole("heading", { level: 2, name: solutionsIndex.close.title }),
    ).toBeTruthy();
    expect(close?.textContent).toContain(solutionsIndex.close.text);
    expect(close?.textContent).toContain(solutionsIndex.close.next.eyebrow);
    expect(
      getByRole("heading", {
        level: 3,
        name: solutionsIndex.close.next.title,
      }),
    ).toBeTruthy();
    expect(close?.textContent).toContain(solutionsIndex.close.next.text);
    expect(form?.getAttribute("aria-labelledby")).toBe(
      "solucoes-fechamento-formulario",
    );
    expect(close?.textContent).toContain(
      solutionsIndex.close.next.fields.name.label,
    );
    expect(close?.textContent).toContain(
      solutionsIndex.close.next.fields.email.label,
    );
    expect(close?.textContent).toContain(
      solutionsIndex.close.next.fields.message.label,
    );
    expect(
      getByRole("button", { name: solutionsIndex.close.next.submitLabel }),
    ).toBeTruthy();
    expect(close?.textContent).not.toContain(
      "Vamos organizar o próximo passo.",
    );
    expect(queryByRole("link", { name: "Solicitar diagnóstico" })).toBeNull();
    expect(navigation.cta).toEqual({
      label: "Solicitar diagnóstico",
      href: "/contato",
    });
    expect(close?.querySelectorAll("a")).toHaveLength(0);
    expect(close?.textContent).not.toContain(contact.form.dataUse);
    expect(close?.textContent).not.toContain("Política de privacidade");
    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.textContent).not.toContain(
      "Quando as ofertas trabalham juntas",
    );
    expect(container.textContent).not.toContain(
      "Um sistema sem medição vira caixa-preta",
    );
    expect(container.textContent).not.toContain(
      "Qual processo está limitando o crescimento da sua empresa hoje?",
    );
    expect(container.textContent).not.toContain(
      "Conte o contexto. Em uma conversa inicial",
    );
    expect(pageSource).not.toContain("ContextualCta");
    expect(closeSource).not.toContain("use client");
    expect(closeSource).not.toContain("min-h-screen");
    expect(offers?.textContent).toContain(
      "Quatro frentes, um mesmo ponto de partida",
    );
    expect(offers?.querySelectorAll("li")).toHaveLength(12);
    expect(offersCss).toMatch(
      /\[data-offer-article\]:last-child\s*\{[^}]*border-bottom:\s*1px solid var\(--border\)/,
    );
    expect(pageSource).not.toContain("force-dynamic");
    expect(pageSource).not.toContain("cookies(");
    expect(pageSource).not.toContain("headers(");
  });

  it("omite o detalhamento quando indexDetail não existe", () => {
    const solution = listSolutions()[0];
    if (!solution) {
      throw new Error("Frente ausente");
    }

    const withoutDetail = {
      ...solution,
      preview: {
        ...solution.preview,
        indexDetail: undefined,
      },
    };
    const { container } = render(
      <SolutionOffers solutions={[withoutDetail]} />,
    );
    const copy = container.querySelector("[data-offer-copy]");
    const paragraphs = [...(copy?.querySelectorAll("p") ?? [])];

    expect(paragraphs).toHaveLength(2);
    expect(paragraphs.every((paragraph) => paragraph.textContent?.trim())).toBe(
      true,
    );
    expect(copy?.textContent).toContain(solution.preview.indexLead);
    expect(copy?.textContent).not.toContain(solution.preview.indexDetail);
  });

  it("abre produtos digitais com a primeira versão em destaque", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });
    const { container, getAllByRole } = render(page);
    const hero = container.querySelector("[data-solution-hero]");
    const images = [
      ...(hero?.querySelectorAll("[data-solution-hero-art] img") ?? []),
    ];
    const anchor = hero?.querySelector('a[href^="#"]')?.getAttribute("href");

    expect(
      container.querySelector("main")?.hasAttribute("data-header-overlay"),
    ).toBe(true);
    expect(hero?.getAttribute("data-surface")).toBe("dark");
    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(hero?.querySelector('a[href="/contato"]')?.textContent).toBe(
      "Solicitar diagnóstico",
    );
    expect(container.querySelector(anchor ?? "#ausente")).not.toBeNull();
    expect(images).toHaveLength(2);
    expect(images.every((image) => image.getAttribute("alt") === "")).toBe(
      true,
    );
  });

  it("separa o que entra na primeira versão do que fica para depois", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#primeira-versao");
    const stages = [
      ...(section?.querySelectorAll("[data-first-version-stage]") ?? []),
    ];

    expect(section?.getAttribute("data-surface")).toBe("light");
    expect(
      stages.map((stage) => stage.querySelector("h3")?.textContent),
    ).toEqual(["Entra agora", "Fica para depois"]);
    expect(
      stages.every((stage) => stage.querySelectorAll("li").length === 3),
    ).toBe(true);
  });

  it("mostra as três etapas do protótipo ao SaaS", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#do-prototipo-ao-saas");
    const screens = [
      ...(section?.querySelectorAll("[data-product-phase-screen]") ?? []),
    ];

    expect(section?.getAttribute("data-surface")).toBe("dark");
    expect(
      [...(section?.querySelectorAll("ol h3") ?? [])].map(
        (title) => title.textContent,
      ),
    ).toEqual(["Protótipo navegável", "MVP", "Plataforma SaaS"]);
    expect(
      screens.every((screen) => screen.getAttribute("aria-hidden") === "true"),
    ).toBe(true);
    expect(section?.textContent).toContain("produto fictício");
  });

  it("liga cada situação a uma única etapa de partida", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#quando-faz-sentido");
    const items = [...(section?.querySelectorAll("[data-situation]") ?? [])];

    expect(section?.getAttribute("data-surface")).toBe("light");
    expect(items).toHaveLength(4);
    expect(
      items.every(
        (item) => item.querySelectorAll("[data-current]").length === 1,
      ),
    ).toBe(true);
  });

  it("explica o ciclo depois do lançamento em três passos", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#depois-do-lancamento");

    expect(section?.getAttribute("data-surface")).toBe("dark");
    expect(section?.querySelectorAll("ol > li")).toHaveLength(3);
    expect(
      [...(section?.querySelectorAll("img") ?? [])].map((image) =>
        image.getAttribute("alt"),
      ),
    ).toEqual(["", ""]);
    expect(container.textContent).not.toContain("Resultados esperados");
  });

  it("fecha produtos digitais em uma única seção", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "produtos-digitais-mvp" }),
    });
    const { container } = render(page);
    const close = container.querySelector("#fechamento");

    expect(close?.querySelector("[data-close='faq']")).not.toBeNull();
    expect(
      close?.querySelector("[data-close='cta'] a")?.getAttribute("href"),
    ).toBe("/contato");
    expect(close?.querySelectorAll("[data-close='related'] li")).toHaveLength(
      2,
    );
    expect(
      container.querySelectorAll("section[data-surface], header[data-surface]"),
    ).toHaveLength(6);
  });

  it("abre web e vendas com o caminho da visita", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "web-growth" }),
    });
    const { container, getAllByRole } = render(page);
    const hero = container.querySelector('[data-solution-hero="web-growth"]');
    const anchor = hero?.querySelector('a[href^="#"]')?.getAttribute("href");

    expect(hero?.getAttribute("data-surface")).toBe("dark");
    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(hero?.querySelector('a[href="/contato"]')).not.toBeNull();
    expect(container.querySelector(anchor ?? "#ausente")).not.toBeNull();
    expect(hero?.querySelectorAll("[data-solution-hero-art] img")).toHaveLength(
      2,
    );
  });

  it("mostra presença, medição e conversão em uma única seção", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "web-growth" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#da-visita-ao-pedido");

    expect(section?.getAttribute("data-surface")).toBe("light");
    expect(
      [...(section?.querySelectorAll("ol h3") ?? [])].map(
        (title) => title.textContent,
      ),
    ).toEqual(["Presença", "Medição", "Conversão"]);
  });

  it("mostra site, campanha e loja com telas de uma empresa fictícia", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "web-growth" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#o-que-construimos");

    expect(section?.getAttribute("data-surface")).toBe("dark");
    expect(
      [...(section?.querySelectorAll("h3") ?? [])].map(
        (title) => title.textContent,
      ),
    ).toEqual(["Site da empresa", "Página de campanha", "Loja virtual"]);
    expect(section?.textContent).toContain("marcenaria fictícia");

    const screens = section?.querySelectorAll("[data-web-format-screen]") ?? [];
    expect(screens).toHaveLength(3);
    for (const screen of screens) {
      expect(screen.getAttribute("aria-hidden")).toBe("true");
      expect(screen.querySelector("a, button, input")).toBeNull();
    }
  });

  it("explica que o anúncio vem depois da página, da medição e do atendimento", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "web-growth" }),
    });
    const { container } = render(page);
    const section = container.querySelector("#quando-anunciar");

    expect(section?.getAttribute("data-surface")).toBe("light");
    expect(
      [...(section?.querySelectorAll("h3") ?? [])].map(
        (title) => title.textContent,
      ),
    ).toEqual(["Anúncio", "Atendimento", "Medição", "Página"]);
    expect(container.querySelector("#sintomas-titulo")).toBeNull();
  });

  it("apresenta as etapas de web com a entrega de cada uma", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "web-growth" }),
    });
    const { container } = render(page);
    const steps = [...container.querySelectorAll("#como-conduzimos ol > li")];

    expect(steps.map((step) => step.querySelector("h3")?.textContent)).toEqual([
      "Entender",
      "Desenhar",
      "Construir",
      "Melhorar",
    ]);
    for (const step of steps) {
      expect(step.textContent).toContain("Você recebe");
    }
  });

  it("apresenta automação e IA com um fluxo assistido no topo", async () => {
    const page = await SolutionPage({
      params: Promise.resolve({
        slug: "automacao-inteligencia-artificial",
      }),
    });
    const { container, getByRole } = render(page);
    const hero = container.querySelector("[data-automacao-hero]");
    const visual = hero?.querySelector("[data-automacao-visual]");
    const humanFlow = container.querySelector("#fluxo-automacao");
    const automationFit = container.querySelector("[data-automation-fit]");
    const applications = container.querySelector(
      "[data-automation-applications]",
    );
    const proof = container.querySelector("[data-automation-proof]");
    const close = container.querySelector("[data-automation-close]");
    const source = readFileSync(
      join(
        process.cwd(),
        "src/app/(marketing)/solucoes/_compositions/automacao-sections.tsx",
      ),
      "utf8",
    );
    const dialSource = readFileSync(
      join(process.cwd(), "src/components/motion/automation-decision-dial.tsx"),
      "utf8",
    );
    const globals = readFileSync(
      join(process.cwd(), "src/styles/globals.css"),
      "utf8",
    );

    expect(hero?.getAttribute("data-surface")).toBe("dark");
    expect(
      container.querySelector("main")?.hasAttribute("data-header-overlay"),
    ).toBe(true);
    expect(
      getByRole("heading", {
        level: 1,
        name: "Automatize rotinas repetitivas. Ganhe tempo para atender e decidir.",
      }),
    ).toBeTruthy();
    expect(hero?.textContent).not.toContain("—");
    expect(visual?.getAttribute("aria-hidden")).toBe("true");
    expect(visual?.querySelectorAll("[data-automacao-pulse]")).toHaveLength(4);
    expect(visual?.querySelector("[data-automacao-node]")).toBeNull();
    expect(visual?.querySelector("[data-automacao-sequence]")).toBeNull();
    expect(visual?.textContent?.trim()).toBe("");
    expect(visual?.querySelector("img")?.getAttribute("src")).toContain(
      "automation-flow-hero.png",
    );
    expect(
      getByRole("link", { name: "Ver como funciona" }).getAttribute("href"),
    ).toBe("#fluxo-automacao");
    expect(container.querySelector("#fluxo-automacao")).toBeTruthy();
    expect(
      getByRole("heading", {
        level: 2,
        name: "O fluxo só fecha com validação humana",
      }),
    ).toBeTruthy();
    expect(
      humanFlow?.querySelectorAll("[data-human-flow-concepts] > div"),
    ).toHaveLength(3);
    expect(humanFlow?.querySelector("[data-human-flow-layout]")).toBeTruthy();
    expect(
      humanFlow?.querySelectorAll("[data-human-flow-click-icon]"),
    ).toHaveLength(1);
    expect(
      humanFlow
        ?.querySelector("[data-human-flow-click-icon]")
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(humanFlow?.querySelector("ol")).toBeNull();
    expect(humanFlow?.querySelector("img")?.getAttribute("src")).toContain(
      "human-validation-control-v2.png",
    );
    expect(humanFlow?.textContent).toContain("Uma pessoa valida");
    expect(humanFlow?.textContent).not.toContain("Aplicação real");
    expect(humanFlow?.textContent).not.toContain("—");
    expect(
      getByRole("heading", {
        level: 2,
        name: "Automação começa onde a rotina já tem regra.",
      }),
    ).toBeTruthy();
    expect(
      automationFit?.querySelectorAll("[data-automation-fit-band] > div"),
    ).toHaveLength(2);
    expect(automationFit?.textContent).toContain(
      "O fluxo pode seguir sozinho quando",
    );
    expect(automationFit?.textContent).toContain(
      "A regra é conhecida, o volume se repete e o próximo passo está claro.",
    );
    expect(automationFit?.textContent).toContain("Uma pessoa assume quando");
    expect(automationFit?.textContent).toContain(
      "Surge algum risco, aparece uma exceção ou falta uma informação importante.",
    );
    expect(
      automationFit?.querySelector("[data-automation-fit-criteria]"),
    ).toBeNull();
    expect(
      automationFit?.querySelector("[data-automation-fit-boundary]"),
    ).toBeNull();
    expect(automationFit?.textContent).not.toContain("—");
    expect(
      automationFit?.querySelector("[data-automation-fit-principle]"),
    ).toBeTruthy();
    expect(
      automationFit?.querySelector("[data-automation-fit-dial] svg"),
    ).toBeTruthy();
    expect(
      automationFit
        ?.querySelector("[data-automation-fit-dial]")
        ?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(
      automationFit?.querySelector("[data-automation-fit-guardrail]"),
    ).toBeNull();
    expect(automationFit?.textContent).not.toContain("A fronteira");
    expect(automationFit?.querySelector("[class*='divide-y']")).toBeNull();
    expect(source).not.toContain('"use client"');
    expect(source).not.toContain('from "motion');
    expect(globals).toContain("@keyframes automacao-flow-input");
    expect(globals).toContain("@keyframes automacao-flow-core");
    expect(globals).toContain("@keyframes automacao-flow-output");
    expect(globals).not.toContain("@keyframes automation-dial-balance");
    expect(dialSource).toContain('"use client"');
    expect(dialSource).toContain('from "motion/react"');
    expect(dialSource).toContain('from "motion/react-m"');
    expect(dialSource).toContain("useInView");
    expect(dialSource).toContain("useReducedMotion");
    expect(dialSource).toContain("once: true");
    expect(dialSource).toContain("rotate: [0, -40, 42, -26, 18, -8, 0]");
    expect(dialSource).toContain("durationExplanatorySeconds");
    expect(dialSource).toContain("easeInOut");
    expect(dialSource).not.toMatch(
      /gsap|three|setInterval|requestAnimationFrame/,
    );
    expect(globals).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*\[data-automacao-pulse\]/,
    );
    expect(
      getByRole("heading", {
        level: 2,
        name: "A automação entra onde o trabalho se repete.",
      }),
    ).toBeTruthy();
    expect(
      applications?.querySelectorAll("[data-automation-application]"),
    ).toHaveLength(3);
    expect(applications?.querySelector("img, video, svg")).toBeNull();
    expect(applications?.querySelector("[class*='divide-y']")).toBeNull();
    expect(applications?.textContent).toContain("Atendimento e conhecimento");
    expect(applications?.textContent).toContain("Documentos e informações");
    expect(applications?.textContent).toContain("Rotinas e integrações");
    expect(applications?.textContent).toContain(
      "Em todas essas frentes, a automação prepara o caminho.",
    );
    expect(applications?.textContent).not.toContain("Na prática");
    expect(
      applications?.querySelector("[data-automation-application-example]"),
    ).toBeNull();
    expect(
      applications?.querySelector("[data-automation-application-checkpoint]"),
    ).toBeNull();
    expect(
      getByRole("heading", {
        level: 2,
        name: "Um robô de demandas que organiza o trabalho antes da análise jurídica.",
      }),
    ).toBeTruthy();
    expect(
      proof?.querySelectorAll("[data-automation-proof-chapter]"),
    ).toHaveLength(3);
    expect(proof?.querySelector("[data-demand-product]")).toBeTruthy();
    expect(
      proof?.querySelectorAll("[data-demand-product-flow] li"),
    ).toHaveLength(4);
    expect(proof?.textContent).toContain("WhatsApp");
    expect(proof?.textContent).toContain("A revisão continua humana");
    expect(proof?.textContent).not.toMatch(/Rebouças|Bulhões|em produção/i);
    expect(
      getByRole("heading", {
        level: 2,
        name: "Qual rotina ainda toma tempo demais?",
      }),
    ).toBeTruthy();
    expect(close?.querySelectorAll("[data-close='related'] li")).toHaveLength(
      2,
    );
    expect(close?.textContent).toContain("Sistemas sob medida");
    expect(close?.textContent).toContain("Produtos digitais e SaaS");
    expect(close?.textContent).not.toContain("Web e vendas digitais");
    expect(close?.querySelector("[data-close='related'] p")).toBeNull();
    expect(close?.querySelector("[data-close='faq']")?.closest("section")).toBe(
      close,
    );
    expect(close?.querySelector("[data-close='cta']")?.closest("section")).toBe(
      close,
    );
    expect(
      ["Resultados esperados", "Capacidades", "Exemplos de aplicação"].some(
        (title) => close?.ownerDocument.body.textContent?.includes(title),
      ),
    ).toBe(false);
  });

  it("aprofunda sistemas sob medida com a prova das Óticas Queiroz", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "sistemas-sob-medida" }),
    });
    const page = await SolutionPage({
      params: Promise.resolve({ slug: "sistemas-sob-medida" }),
    });
    const { container, getAllByRole, getByRole } = render(page);
    const project = container.querySelector("#projeto-oticas-queiroz");
    const headings = [
      ...container.querySelectorAll("h1, h2, h3, h4, h5, h6"),
    ].map((heading) => Number(heading.tagName.slice(1)));
    const rootTitle = createRootMetadata().title;
    const pageSource = readFileSync(
      join(process.cwd(), "src/app/(marketing)/solucoes/[slug]/page.tsx"),
      "utf8",
    );

    expect(metadata).toMatchObject({
      title: "Sistemas sob medida",
      description:
        "Projetamos sistemas, portais e integrações para centralizar processos, conectar dados e substituir planilhas e controles dispersos.",
    });
    expect(rootTitle).toMatchObject({
      template: `%s | ${company.name}`,
    });
    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(headings[0]).toBe(1);
    let previous = headings[0] ?? 1;
    for (const level of headings.slice(1)) {
      expect(level).toBeLessThanOrEqual(previous + 1);
      previous = level;
    }
    expect(getByRole("link", { name: "Início" }).getAttribute("href")).toBe(
      "/",
    );
    expect(getByRole("link", { name: "Soluções" }).getAttribute("href")).toBe(
      "/solucoes",
    );
    expect(container.textContent).toContain("Sistemas sob medida");
    expect(
      getByRole("link", { name: "Ver projeto em produção" }).getAttribute(
        "href",
      ),
    ).toBe("#projeto-oticas-queiroz");
    expect(container.querySelectorAll("[data-sistemas-block]")).toHaveLength(5);
    for (const id of [
      "quando-faz-sentido",
      "na-pratica",
      "capacidades",
      "tecnologia",
      "perguntas",
    ]) {
      expect(container.querySelector(`#${id}`)).toBeNull();
    }
    expect(container.querySelector("#projeto-oticas-queiroz")).toBeTruthy();
    expect(container.querySelector("#como-construimos")).toBeTruthy();
    const hero = container.querySelector("[data-sistemas-hero]");
    expect(hero?.getAttribute("data-surface")).toBe("dark");
    expect(hero?.getAttribute("data-sistemas-block")).toBe("hero");
    expect(
      container.querySelector("main")?.hasAttribute("data-header-overlay"),
    ).toBe(true);
    const overlayCss = readFileSync(
      join(process.cwd(), "src/styles/globals.css"),
      "utf8",
    );
    expect(overlayCss).toContain(
      "body:has([data-header-overlay]) [data-sistemas-hero]",
    );
    expect(overlayCss).toContain("[data-hero-layout]");
    expect(overlayCss).not.toContain('[data-diagram="convergencia"]');
    expect(overlayCss).not.toContain('[data-diagram="topologia"]');
    expect(overlayCss).not.toContain('[data-diagram="ecossistema"]');
    expect(overlayCss).toMatch(
      /\[data-sistemas-hero\][\s\S]{0,180}min-height:\s*100svh/,
    );
    const narrative = sistemasSobMedida.narrative;
    if (!narrative) {
      throw new Error("Narrativa de sistemas sob medida ausente");
    }
    const operation = container.querySelector(
      "[data-sistemas-block='operacao']",
    );
    expect(operation?.textContent).toContain(narrative.operation.title);
    expect(operation?.textContent).toContain("Entradas dispersas");
    expect(operation?.textContent).toContain("Núcleo operacional");
    expect(operation?.textContent).toContain("Resultados conectados");
    expect(container.querySelector("[data-sistemas-block='mapa']")).toBeNull();
    expect(container.querySelector("[data-diagram]")).toBeNull();
    expect(container.textContent).not.toContain("Sinais de fragmentação");
    expect(container.textContent).not.toContain("Sistema central");
    expect(project?.textContent).toContain("Óticas Queiroz");
    expect(project?.textContent).not.toContain("maio de 2025");
    expect(project?.textContent).not.toContain("janeiro de 2026");
    expect(project?.textContent).not.toContain("Sicredi");
    expect(project?.textContent).toContain("WhatsApp");
    expect(project?.textContent).toContain("boleto");
    expect(project?.textContent).toContain(
      "Primeiro, entendemos a rotina da loja",
    );
    expect(project?.textContent).toContain(
      "Depois, reunimos a jornada em um único pedido",
    );
    expect(project?.textContent).toContain(
      "O WhatsApp passou a responder com dados do sistema",
    );
    expect(project?.textContent).toContain(
      "O ERP nasceu dessa rotina, com seus gargalos, regras e formas próprias de trabalhar",
    );
    expect(project?.textContent).not.toContain("—");
    expect(project?.querySelectorAll("[data-proof-chapter]")).toHaveLength(3);
    expect(project?.querySelectorAll("[data-chatbot-flow] li")).toHaveLength(4);
    expect(
      [...(project?.querySelectorAll("[data-chatbot-flow] span") ?? [])].map(
        (arrow) => arrow.textContent,
      ),
    ).toEqual(["↓", "↓", "↓", "→"]);
    expect(project?.textContent).not.toContain("agendar exame de vista");
    expect(
      project?.querySelector(
        "[data-proof-chapter='operation'] [data-proof-visual] [data-operation-flow]",
      ),
    ).toBeTruthy();
    expect(project?.textContent).toContain("Atendimento");
    expect(project?.textContent).toContain("Laboratório");
    expect(project?.textContent).toContain("Entrega");
    expect(project?.textContent).toContain("Administração");
    expect(project?.textContent).toContain("Equipe");
    expect(project?.textContent).toContain("Clientes");
    expect(project?.querySelector("[data-access-core]")).toBeTruthy();
    expect(project?.textContent).toContain("ERP Óticas Queiroz");
    expect(project?.textContent).toContain(
      "serviço financeiro usado pela loja",
    );
    expect(project?.textContent).toContain(
      "A AZ Work Center acompanha o uso, presta suporte e desenvolve novos módulos",
    );
    expect(project?.textContent).not.toMatch(/\bIA\b|inteligência artificial/i);
    const method = container.querySelector("#como-construimos");
    expect(method?.textContent).toContain("Entender");
    expect(method?.textContent).toContain("Escolher");
    expect(method?.textContent).toContain("Colocar em uso");
    expect(method?.textContent).toContain("Melhorar");
    expect(method?.textContent).not.toContain("Tecnologia com critério");
    const technology = container.querySelector("[data-tech='band']");
    expect(technology?.textContent).toContain("Tecnologia com critério");
    expect(method?.textContent).toContain(
      "O sistema começa na rotina e melhora com o uso.",
    );
    expect(technology?.textContent).toContain(
      "A arquitetura nasce do que a operação precisa sustentar",
    );
    expect(technology?.getAttribute("data-surface")).toBe("dark");
    expect(technology?.textContent).not.toMatch(
      /Next\.js|Node\.js|TypeScript|Express|MongoDB|Docker|Turborepo/,
    );
    expect(container.textContent).not.toMatch(
      /familiar|família|Matheus Queiroz|Lucas Queiroz|primo|parente/i,
    );
    expect(container.innerHTML).not.toMatch(/github\.com/i);
    expect(container.innerHTML).not.toMatch(/\/projetos\/oticas-queiroz/);
    expect(container.textContent).not.toMatch(/%|R\$\s*\d|economia de/i);
    expect(container.querySelector("form")).toBeNull();
    expect(container.querySelector("input")).toBeNull();
    expect(sistemasSobMedida.faqs).toHaveLength(4);
    expect(container.textContent).not.toContain(
      "Quem pode acessar cada informação?",
    );
    expect(container.textContent).not.toContain(
      "A AZ Work Center continua responsável depois da entrega?",
    );
    expect(
      getByRole("heading", { level: 2, name: "Perguntas frequentes" }),
    ).toBeTruthy();
    expect(container.textContent).toContain(
      "Quando um sistema sob medida faz mais sentido do que um software pronto?",
    );
    const systemLink = getByRole("link", { name: /Sistema em produção/ });
    const siteLink = getByRole("link", { name: /Site institucional/ });
    expect(systemLink.getAttribute("href")).toBe(
      "https://app.oticasqueiroz.com.br",
    );
    expect(siteLink.getAttribute("href")).toBe("https://oticasqueiroz.com.br");
    expect(systemLink.getAttribute("target")).toBe("_blank");
    expect(siteLink.getAttribute("target")).toBe("_blank");
    expect(systemLink.getAttribute("rel")).toMatch(/noopener/);
    expect(siteLink.getAttribute("rel")).toMatch(/noreferrer/);
    const close = container.querySelector("[data-sistemas-block='fechamento']");
    expect(close?.textContent).toContain("Também pode fazer sentido");
    expect(close?.textContent).toContain("Automação e IA aplicada");
    expect(close?.textContent).toContain("Produtos digitais e SaaS");
    expect(close?.textContent).not.toContain(
      "Automatize tarefas e decisões sobre uma operação já estruturada.",
    );
    expect(close?.textContent).not.toContain(
      "Transforme um processo validado em um produto digital escalável.",
    );
    expect(close?.textContent).not.toContain("Web e vendas digitais");
    expect(
      close?.querySelector("[data-close='related']")?.textContent,
    ).not.toMatch(/\b01\b|\b02\b/);
    expect(
      close?.querySelector("[data-close='related']")?.textContent,
    ).not.toContain("→");
    expect(close?.getAttribute("data-surface")).toBe("light");
    expect(close?.querySelector("#cta-solucao-titulo")).toBeTruthy();
    expect(
      container
        .querySelector("#cta-solucao-titulo")
        ?.closest("[data-surface='brand']"),
    ).toBeNull();
    const diagnosis = getAllByRole("link", { name: "Solicitar diagnóstico" });
    expect(diagnosis.at(-1)?.getAttribute("href")).toBe("/contato");
    expect(container.textContent).toContain(
      "Qual processo precisa sair da planilha?",
    );
    expect(generateStaticParams()).toContainEqual({
      slug: "sistemas-sob-medida",
    });
    expect(pageSource).toContain("dynamicParams = false");
    const images = [...container.querySelectorAll("img")];
    expect(images).toHaveLength(7);
    expect(images[0]?.getAttribute("alt")).toBe("");
    expect(images[1]?.getAttribute("alt")).toBe("");
    expect(images[0]?.getAttribute("src")).toContain(
      "system-orchestration-hero.png",
    );
    expect(images[1]?.getAttribute("src")).toContain(
      "fragmented-to-connected-editorial-v2.png",
    );
    expect(images[0]?.getAttribute("width")).toBe("1672");
    expect(images[0]?.getAttribute("height")).toBe("941");
    expect(images[1]?.getAttribute("width")).toBe("1696");
    expect(images[1]?.getAttribute("height")).toBe("607");
    expect(images[6]?.getAttribute("src")).toContain(
      "continuous-product-cycle.png",
    );
    expect(images[6]?.getAttribute("width")).toBe("1024");
    expect(images[6]?.getAttribute("height")).toBe("1024");
    expect(images[0]?.getAttribute("loading")).not.toBe("lazy");
    expect(
      images[0]?.getAttribute("fetchpriority") ??
        (images[0] as HTMLImageElement | undefined)?.fetchPriority,
    ).toBe("high");
    for (const image of images.slice(1)) {
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(
        image.getAttribute("fetchpriority") ??
          (image as HTMLImageElement).fetchPriority,
      ).not.toBe("high");
    }
    const projectImages = [...(project?.querySelectorAll("img") ?? [])];
    expect(projectImages).toHaveLength(4);
    expect(projectImages.map((image) => image.getAttribute("alt"))).toEqual([
      "Dashboard do ERP das Óticas Queiroz com atalhos para pedidos, clientes, produtos e pagamentos.",
      "Detalhes de uma ordem de serviço com produtos, pagamento e status do pedido.",
      "Conversa no WhatsApp em que o cliente consulta o status e o saldo de uma ordem de serviço.",
      "",
    ]);
    expect(project?.querySelector("[data-access-core-name]")?.textContent).toBe(
      "ERP Óticas Queiroz",
    );
    expect(project?.innerHTML).toContain("operational-shared-core-v3.png");
    expect(project?.innerHTML).toContain("erp-dashboard-sanitized.png");
    expect(project?.innerHTML).toContain("erp-order-detail-sanitized.png");
    expect(project?.innerHTML).toContain("whatsapp-order-status.jpeg");
    expect(project?.querySelectorAll("[data-browser]")).toHaveLength(2);
    expect(project?.querySelector("[data-order-stage]")).toBeNull();
    expect(project?.textContent).toContain(
      "Cliente, produtos, status, valores e pagamento reunidos",
    );
    expect(project?.textContent).toContain(
      "O cliente consulta status e débitos pelo WhatsApp",
    );
    for (const stage of narrative.heroStages) {
      expect(container.textContent).toContain(stage);
    }
    expect(container.querySelectorAll("[data-pulse='input']")).toHaveLength(7);
    expect(container.querySelectorAll("[data-pulse='output']")).toHaveLength(3);
    expect(container.querySelector("[data-pulse='core']")).toBeTruthy();
    expect(container.querySelector("[data-diagram]")).toBeNull();
    expect(container.querySelector("[data-method-number]")).toBeNull();
    expect(
      container
        .querySelector("[data-method-cycle-center]")
        ?.textContent?.replace(/\s+/g, " ")
        .trim(),
    ).toBe("Produto em uso");
    const closeColumns = container.querySelector(
      "[data-sistemas-block='fechamento'] .grid",
    );
    expect(closeColumns).toBeTruthy();
    expect(container.textContent).toContain(narrative.operation.title);
    expect(container.textContent).toContain(narrative.proof.title);
    expect(
      project?.querySelector("[data-proof-shot='dashboard']"),
    ).toBeTruthy();
    expect(project?.querySelector("form")).toBeNull();
    const html = renderToStaticMarkup(page);
    expect(html).toContain(sistemasSobMedida.intro.headline);
    expect(html).not.toContain("janeiro de 2026");
    expect(html).not.toContain("Sicredi");
    expect(html).toContain("WhatsApp");
    expect(html).not.toContain("<form");
    expect(html).not.toContain("/projetos/oticas-queiroz");
    expect(pageSource).not.toContain("force-dynamic");
    expect(pageSource).not.toContain("cookies(");
    expect(pageSource).not.toContain("headers(");
  });
});
