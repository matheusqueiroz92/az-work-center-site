import { describe, expect, it } from "vitest";

import { homeFaqs } from "@/content/faqs";
import { homeFaq } from "@/content/home";

const approvedFaqs = [
  {
    question: "Vocês atendem empresas fora de Vitória da Conquista?",
    answer:
      "Sim, dependendo do contexto. Nosso foco é Vitória da Conquista e região, mas também avaliamos projetos de outras localidades quando o trabalho pode ser conduzido à distância com comunicação clara e participação próxima nas decisões.",
  },
  {
    question: "Como vocês definem o valor de um projeto?",
    answer:
      "Consideramos o problema, o escopo, as integrações, as pessoas envolvidas e o que já existe. O diagnóstico organiza essas variáveis. Se ainda não houver clareza suficiente, recomendamos uma etapa de descoberta antes de estimar a construção.",
  },
  {
    question: "Como vocês definem o prazo de um projeto?",
    answer:
      "O prazo depende do escopo, das integrações, das validações e da disponibilidade das pessoas envolvidas. Depois de entender o contexto, organizamos etapas, marcos e uma previsão compatível com o trabalho.",
  },
  {
    question: "Há suporte depois da entrega?",
    answer:
      "Sim. Conforme a solução e a necessidade da operação, podemos acompanhar suporte, análise de dados, melhorias e evolução. O formato e os limites desse acompanhamento são definidos na proposta.",
  },
  {
    question: "Vocês assumem projetos que já foram iniciados?",
    answer:
      "Sim, depois de avaliar o que já existe. Analisamos código, arquitetura, documentação e objetivos para recomendar se faz mais sentido continuar, modernizar, integrar ou reconstruir parte da solução.",
  },
  {
    question: "Como saber o que vale a pena automatizar?",
    answer:
      "Procuramos tarefas repetitivas, retrabalho, transferência manual de dados e pontos em que as ferramentas não se conectam. A prioridade considera impacto, risco e viabilidade — com validação humana quando houver IA.",
  },
  {
    question: "Vocês ajudam a validar novas ideias de produto?",
    answer:
      "Sim. Ajudamos a transformar a ideia em um recorte validável, da descoberta à primeira versão funcional. O objetivo é testar as hipóteses mais importantes com uso real antes de investir na construção completa.",
  },
] as const;

describe("homeFaqs", () => {
  it("preserva o eyebrow e o H2 da seção", () => {
    expect(homeFaq.eyebrow).toBe("Perguntas frequentes");
    expect(homeFaq.title).toBe(
      "Antes do diagnóstico, algumas respostas diretas.",
    );
  });

  it("mantém as sete perguntas e respostas aprovadas, nesta ordem", () => {
    expect(homeFaqs).toHaveLength(7);
    expect(homeFaqs.map((item) => item.question)).toEqual(
      approvedFaqs.map((item) => item.question),
    );
    expect(homeFaqs.map((item) => item.answer)).toEqual(
      approvedFaqs.map((item) => item.answer),
    );
  });

  it("não publica MVP, analytics, preço, prazo fechado, garantia ou métrica", () => {
    const copy = [
      homeFaq.eyebrow,
      homeFaq.title,
      ...homeFaqs.flatMap((item) => [item.question, item.answer]),
    ].join(" ");

    expect(copy).not.toMatch(/\bMVPs?\b/i);
    expect(copy).not.toMatch(/analytics/i);
    expect(copy).not.toMatch(/\bGrowth\b/);
    expect(copy).not.toMatch(/R\$|\d+\s*reais\b/i);
    expect(copy).not.toMatch(/\d+\s*(dias|semanas|meses|horas)\b/i);
    expect(copy).not.toMatch(/garantia/i);
    expect(copy).not.toMatch(/\d+\s*%|métricas?\b/i);
    expect(copy).not.toMatch(/substitui(r)? (integralmente )?pessoas/i);
  });
});
