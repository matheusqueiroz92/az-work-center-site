import { describe, expect, it } from "vitest";

import {
  homeCta,
  homeEngagement,
  homeHero,
  homeMethod,
  homeProblems,
  homeSectionIds,
} from "@/content/home";

describe("home copy", () => {
  it("mantém a ordem e os IDs aprovados", () => {
    expect(homeSectionIds).toEqual([
      "conteudo",
      "problemas",
      "solucoes",
      "metodo",
      "capacidades",
      "faq",
      "diagnostico",
    ]);
    expect(homeSectionIds).not.toContain("projetos");
  });

  it("preserva a headline, os CTAs e as contagens de conteúdo", () => {
    expect(homeHero.eyebrow).toBe("Disponíveis para novos projetos");
    expect(homeHero.title).toBe(
      "Tecnologia que elimina gargalos e acelera empresas.",
    );
    expect(homeHero.text).toBe(
      "Desenvolvemos sistemas sob medida, automações com inteligência artificial e estruturas digitais para empresas que querem operar melhor e crescer com mais controle.",
    );
    expect(homeHero.primaryCta.label).toBe("Solicitar diagnóstico");
    expect(homeHero.secondaryCta.label).toBe("Conhecer soluções");
    expect(homeHero.eyebrow).not.toMatch(/Tecnologia aplicada a negócios/);
    expect(homeHero.eyebrow).not.toMatch(/Vitória da Conquista/);
    expect(homeHero.eyebrow).not.toMatch(/•/);
    expect(homeHero.primaryCta.href).toBe("/contato");
    expect(homeHero.secondaryCta.href).toBe("/solucoes");
    expect(homeProblems.items).toHaveLength(5);
    expect(homeMethod.steps).toHaveLength(4);
    expect(homeMethod.description).toBe(
      "Organizamos cada projeto em quatro movimentos, adaptando prioridades, escopo e ritmo ao contexto de cada negócio.",
    );
    expect(homeMethod.resultLabel).toBe("Resultado");
    expect(homeMethod.cta).toEqual({
      label: "Conhecer nosso método",
      href: "/como-trabalhamos",
    });
    expect(homeMethod.steps.map((step) => step.title)).toEqual([
      "Entender",
      "Definir",
      "Construir",
      "Evoluir",
    ]);
    expect(homeMethod.steps.map((step) => step.result)).toEqual([
      "Diagnóstico compartilhado.",
      "Plano de execução.",
      "Entregas validadas.",
      "Evolução priorizada.",
    ]);
    expect(homeEngagement.formats).toHaveLength(4);
    expect(homeEngagement.formatsLabel).toBe("Depois do diagnóstico");
    expect(homeEngagement.formats[1]?.description).toBe(
      "Organiza entregas previsíveis em marcos claros de construção e validação.",
    );
    expect(homeEngagement.commitment.title).toBe("Em qualquer formato");
    expect(homeEngagement.cta).toEqual({
      label: "Começar pelo diagnóstico",
      href: "/contato",
    });
    expect(homeCta.submitLabel).toBe("Enviar contexto");
    expect(homeCta.requiredNote).toBe("Todos os campos são obrigatórios.");
    expect(homeCta.alternative.href).toBe("/contato");
    expect(homeCta.fallback.href).toBe("/contato");
  });

  it("não usa linguagem de placeholder ou prova não aprovada", () => {
    const serialized = JSON.stringify({
      homeHero,
      homeProblems,
      homeMethod,
      homeEngagement,
      homeCta,
    });

    expect(serialized).not.toMatch(/em breve|provisório|placeholder|lorem/i);
    expect(serialized).not.toMatch(/líder|referência|premiada/i);
    expect(serialized).not.toMatch(/%|\+300|depoimento/i);
    expect(serialized).not.toMatch(
      /óticas queiroz|m\.agendy|dentyvo|rebouças/i,
    );
  });
});
