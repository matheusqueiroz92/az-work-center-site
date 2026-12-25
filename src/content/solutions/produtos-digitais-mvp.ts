import type { SolutionPage } from "@/types/content";

export const produtosDigitaisMvp = {
  slug: "produtos-digitais-mvp",
  title: "Produtos digitais e SaaS",
  shortTitle: "Produtos digitais e SaaS",
  href: "/solucoes/produtos-digitais-mvp",
  preview: {
    homeSummary:
      "Transformamos ideias em MVPs, produtos digitais e plataformas SaaS preparados para validar, lançar e evoluir.",
    indexLead:
      "Transformamos ideias em produtos digitais validáveis, de MVPs a plataformas SaaS, com uma base técnica preparada para evoluir.",
    indexDetail:
      "Trabalhamos da descoberta à primeira versão funcional, validando a proposta antes de ampliar o investimento.",
    capabilities: [
      "Descoberta e validação",
      "MVP e primeira versão funcional",
      "Plataformas SaaS e evolução contínua",
    ],
  },
  intro: {
    headline: "Tire seu produto do papel sem construir tudo de uma vez.",
    text: "Criamos MVPs e plataformas SaaS a partir de uma primeira versão enxuta, pronta para uso real e preparada para crescer.",
  },
  productNarrative: {
    firstVersion: {
      eyebrow: "A primeira versão",
      title: "Comece pelo que alguém já consegue usar.",
      text: "A primeira versão resolve um problema por inteiro, para um público definido. O restante fica planejado e entra quando o uso mostrar que faz falta.",
      now: {
        title: "Entra agora",
        items: [
          "O caminho principal, do primeiro acesso ao resultado",
          "Os dados e os acessos que esse caminho exige",
          "Uma base técnica preparada para receber o que vem depois",
        ],
      },
      later: {
        title: "Fica para depois",
        items: [
          "Funções que ainda não têm quem use",
          "Relatórios, perfis e integrações que não impedem o primeiro uso",
          "Versões para outros públicos e plataformas",
        ],
      },
    },
    phases: {
      eyebrow: "Do protótipo ao SaaS",
      title: "O produto cresce quando o uso pede.",
      text: "Nem toda ideia precisa passar pelas três etapas. Começamos pela que responde à sua dúvida de agora.",
      prototype: {
        question: "A ideia faz sentido?",
        title: "Protótipo navegável",
        description:
          "Definimos o problema e o público e desenhamos as telas. Você percorre o caminho e ajusta o que for preciso antes de desenvolver.",
      },
      mvp: {
        question: "As pessoas usam?",
        title: "MVP",
        description:
          "A primeira versão funciona de verdade, com poucas funções. A arquitetura já considera o que pode vir depois.",
      },
      saas: {
        question: "O produto está pronto para crescer?",
        title: "Plataforma SaaS",
        description:
          "Com o uso confirmado, entram contas, níveis de acesso e operação contínua. Correções, melhorias e novas funções seguem depois do lançamento.",
      },
      caption: "Telas de demonstração de um produto fictício de agendamento.",
    },
    situations: {
      eyebrow: "Quando faz sentido",
      title: "Talvez você esteja em uma destas situações.",
      text: "O ponto de partida muda, e nenhuma delas exige que o produto inteiro já esteja definido.",
      items: [
        {
          situation: "A ideia é boa, mas tenta resolver tudo de uma vez.",
          phase: "prototype",
          start: "Comece pelo protótipo",
          description:
            "Escolhemos um problema e um público e mostramos o caminho em telas.",
        },
        {
          situation: "Cada pessoa do time imagina um produto diferente.",
          phase: "prototype",
          start: "Comece pelo protótipo",
          description:
            "Todos percorrem as mesmas telas e decidem antes de investir no desenvolvimento.",
        },
        {
          situation: "O plano é lançar só quando tudo estiver pronto.",
          phase: "mvp",
          start: "Comece pelo MVP",
          description:
            "Separamos o que já resolve o problema e colocamos essa parte em uso primeiro.",
        },
        {
          situation: "O sistema que a empresa usa poderia atender outras.",
          phase: "saas",
          start: "Comece pela plataforma",
          description:
            "Avaliamos o que já existe e preparamos contas, acessos e estrutura para novos clientes.",
        },
      ],
    },
    afterLaunch: {
      eyebrow: "Depois do lançamento",
      title: "O lançamento mostra o que fazer em seguida.",
      text: "Podemos continuar com você depois da estreia. Cada ciclo parte do uso real do produto e termina com uma versão melhor.",
      steps: [
        {
          title: "Observar o uso",
          description:
            "Vemos por onde as pessoas passam, onde param e o que pedem.",
        },
        {
          title: "Corrigir e ajustar",
          description:
            "Falhas e pontos de dúvida são resolvidos antes de entrar algo novo.",
        },
        {
          title: "Acrescentar a próxima função",
          description:
            "Ela entra na mesma base, sem refazer o que já funciona. E o ciclo recomeça.",
        },
      ],
      note: "O formato do acompanhamento é combinado na proposta.",
    },
    projects: {
      eyebrow: "Produtos no ar",
      title: "Conheça plataformas que já desenvolvemos.",
      text: "Duas plataformas por assinatura, feitas para a rotina de clínicas e consultórios.",
      allLabel: "Ver todos os projetos",
    },
    close: {
      faqTitle: "Perguntas frequentes",
      ctaEyebrow: "Próximo passo",
      relatedTitle: "Também pode fazer sentido",
      related: [{ slug: "sistemas-sob-medida" }, { slug: "web-growth" }],
    },
  },
  symptoms: [
    {
      title: "Ideia ampla demais",
      description:
        "O produto tenta resolver vários problemas ao mesmo tempo e não tem um primeiro uso claro.",
    },
    {
      title: "Construir tudo antes de conversar",
      description:
        "O plano é entregar o aplicativo inteiro sem um recorte que alguém possa usar.",
    },
    {
      title: "Medo da “versão incompleta”",
      description:
        "O time evita lançar o que teria critério de aprendizado por achar que MVP é produto sem cuidado.",
    },
    {
      title: "Sistema que ainda não é produto",
      description:
        "Existe uma operação interna, mas falta o recorte, a arquitetura e o caminho de evolução para outras pessoas.",
    },
  ],
  outcomes: [
    {
      title: "Recorte testável",
      description:
        "Fica claro o que o primeiro release precisa provar — e o que fica de fora de propósito.",
    },
    {
      title: "Base técnica evolutiva",
      description:
        "A arquitetura aguenta o próximo ciclo sem jogar fora o que acabou de ser construído.",
    },
    {
      title: "Aprendizado com uso real",
      description:
        "O produto encontra usuários reais o quanto antes, sem fingir que o mercado já validou o negócio.",
    },
    {
      title: "Caminho depois do lançamento",
      description:
        "Manutenção e evolução entram como continuação, não como surpresa.",
    },
  ],
  capabilities: [
    {
      title: "Descoberta de produto",
      description:
        "Problema, público, restrições e o que o primeiro recorte precisa responder.",
    },
    {
      title: "Protótipo navegável",
      description:
        "Um caminho que se percorre para alinhar o produto antes de construir o que ainda não está claro.",
    },
    {
      title: "Arquitetura",
      description:
        "Decisões técnicas que sustentam o MVP e deixam espaço para evoluir.",
    },
    {
      title: "MVP",
      description:
        "A menor versão com critério: alguém usa, alguém observa, o próximo passo se apoia nisso.",
    },
    {
      title: "Desenvolvimento SaaS",
      description:
        "Produto com contas, papéis e operação contínua — quando o recorte já pede essa forma.",
    },
    {
      title: "Manutenção e evolução",
      description:
        "Correções, melhorias e novos recortes depois que o primeiro release existe.",
    },
  ],
  examples: [
    {
      title: "Ideia que vira um primeiro fluxo",
      description:
        "Em vez de um aplicativo completo, o recorte entrega um caminho que um usuário real consegue percorrer.",
    },
    {
      title: "Protótipo para alinhar o time",
      description:
        "Quem decide vê o produto em telas navegáveis antes de comprometer o ciclo de construção.",
    },
    {
      title: "SaaS a partir de um recorte",
      description:
        "O primeiro release serve um uso; cadastro, papéis e o restante entram quando o uso se confirma.",
    },
    {
      title: "Evolução depois do lançamento",
      description:
        "O que o uso mostrou vira o próximo ciclo — não uma lista infinita no primeiro contrato.",
    },
  ],
  process: {
    title: "Como trabalhamos neste contexto",
    text: "O primeiro compromisso é o recorte. Construímos o que permite aprender; o produto inteiro não é a unidade de entrega inicial.",
    steps: [
      {
        title: "Nomear o problema",
        description:
          "Quem sente, o que trava hoje e o que o primeiro uso precisa mostrar.",
      },
      {
        title: "Desenhar o recorte",
        description:
          "Dentro e fora do primeiro release, com critério visível para quem decide.",
      },
      {
        title: "Construir o caminho",
        description:
          "Protótipo ou MVP, conforme a clareza — sempre com validação de quem vai usar.",
      },
      {
        title: "Combinar a evolução",
        description:
          "O que acontece depois do lançamento: suporte, correção e próximo recorte.",
      },
    ],
  },
  relatedSlugs: ["sistemas-sob-medida", "web-growth"],
  faqs: [
    {
      question: "MVP é um produto inacabado?",
      answer:
        "Não. É uma versão pequena, mas completa: resolve um problema do começo ao fim para um público definido. O que fica de fora é decidido com você antes de começar.",
    },
    {
      question: "Vocês entregam o produto inteiro na primeira etapa?",
      answer:
        "Não. A primeira etapa coloca em uso a parte que já resolve o problema. O restante entra depois, conforme o uso mostrar o que faz falta.",
    },
    {
      question: "O MVP garante que a ideia vai dar certo?",
      answer:
        "Não. Ele mostra cedo como as pessoas reagem ao produto, antes de um investimento maior. O resultado comercial também depende do mercado, da divulgação e das decisões de vocês.",
    },
    {
      question: "E depois do lançamento?",
      answer:
        "Podemos acompanhar a manutenção e a evolução do produto. O formato depende do que foi construído e é combinado na proposta.",
    },
  ],
  cta: {
    title: "Qual problema seu produto vai resolver primeiro?",
    text: "Conte a ideia e para quem ela é. No diagnóstico, ajudamos a separar a primeira versão do que pode esperar.",
    action: {
      label: "Solicitar diagnóstico",
      href: "/contato",
    },
  },
  seo: {
    title: "Produtos digitais e SaaS",
    description:
      "Criação de MVPs, produtos digitais e plataformas SaaS a partir de uma primeira versão enxuta, pronta para uso real e preparada para crescer.",
  },
  composition: "scope",
} as const satisfies SolutionPage;
