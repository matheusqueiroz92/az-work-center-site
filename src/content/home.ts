export const homeSectionIds = [
  "conteudo",
  "problemas",
  "solucoes",
  "metodo",
  "capacidades",
  "faq",
  "diagnostico",
] as const;

export const homeHero = {
  eyebrow: "Disponíveis para novos projetos",
  title: "Tecnologia que elimina gargalos e acelera empresas.",
  text: "Desenvolvemos sistemas sob medida, automações com inteligência artificial e estruturas digitais para empresas que querem operar melhor e crescer com mais controle.",
  primaryCta: {
    label: "Solicitar diagnóstico",
    href: "/contato",
  },
  secondaryCta: {
    label: "Conhecer soluções",
    href: "/solucoes",
  },
} as const;

export const homeProblems = {
  eyebrow: "O problema",
  title: "Quando a empresa cresce, os improvisos começam a custar caro.",
  description:
    "Se a operação digital não acompanhou o crescimento da empresa, esses improvisos costumam aparecer juntos.",
  items: [
    {
      title: "Informações espalhadas",
      description:
        "Dados importantes ficam divididos entre planilhas, mensagens e ferramentas.",
    },
    {
      title: "Tarefas repetitivas",
      description:
        "A equipe perde tempo refazendo rotinas que poderiam ser organizadas ou automatizadas.",
    },
    {
      title: "Sistemas que não conversam",
      description:
        "A mesma informação precisa ser transferida manualmente de um lugar para outro.",
    },
    {
      title: "Decisões sem dados confiáveis",
      description:
        "Indicadores chegam tarde, incompletos ou dependem de conferência manual.",
    },
    {
      title: "Presença digital que não converte",
      description:
        "Site, aquisição e medição funcionam como frentes separadas.",
    },
  ],
} as const;

export const homeServices = {
  eyebrow: "Atuação",
  title:
    "Construímos a estrutura digital que o próximo estágio do seu negócio exige.",
  description:
    "Conectamos software, automação, produtos e presença digital para resolver gargalos agora e sustentar o próximo estágio da operação.",
  ctaLabel: "Conhecer solução",
} as const;

export const homeMethod = {
  eyebrow: "Como trabalhamos",
  title: "Da complexidade à solução, em quatro movimentos.",
  description:
    "Organizamos cada projeto em quatro movimentos, adaptando prioridades, escopo e ritmo ao contexto de cada negócio.",
  resultLabel: "Resultado",
  cta: {
    label: "Conhecer nosso método",
    href: "/como-trabalhamos",
  },
  steps: [
    {
      number: "01",
      title: "Entender",
      description: "Mapeamos contexto, processos, pessoas e objetivos.",
      result: "Diagnóstico compartilhado.",
    },
    {
      number: "02",
      title: "Definir",
      description:
        "Transformamos o diagnóstico em prioridades, escopo e indicadores.",
      result: "Plano de execução.",
    },
    {
      number: "03",
      title: "Construir",
      description:
        "Executamos em ciclos curtos, com validação frequente e qualidade.",
      result: "Entregas validadas.",
    },
    {
      number: "04",
      title: "Evoluir",
      description:
        "Usamos dados, suporte e aprendizado para orientar as próximas melhorias.",
      result: "Evolução priorizada.",
    },
  ],
} as const;

export const homeEngagement = {
  eyebrow: "Formas de trabalhar",
  title: "Começamos pelo problema. O formato vem depois.",
  description:
    "Uma conversa inicial esclarece o contexto. A partir dela, definimos o modelo de trabalho mais adequado — sem encaixar o desafio em um pacote pronto.",
  entry: {
    label: "Ponto de partida",
    title: "Diagnóstico inicial",
    duration: "30 a 45 minutos",
    description:
      "Entendemos o problema, seu impacto e as restrições para recomendar o próximo passo com clareza.",
  },
  formatsLabel: "Depois do diagnóstico",
  formats: [
    {
      title: "Descoberta estratégica",
      description:
        "Organiza hipóteses, riscos e prioridades quando o problema ainda não tem escopo claro.",
    },
    {
      title: "Projeto por escopo",
      description:
        "Organiza entregas previsíveis em marcos claros de construção e validação.",
    },
    {
      title: "Time dedicado",
      description:
        "Oferece capacidade contínua para produtos e operações que mudam com frequência.",
    },
    {
      title: "Evolução contínua",
      description:
        "Combina suporte, dados e melhorias priorizadas para soluções já em operação.",
    },
  ],
  commitment: {
    title: "Em qualquer formato",
    text: "O trabalho mantém atendimento direto com os fundadores, decisões transparentes e tecnologia escolhida a partir do contexto. Software, automação, produto e presença digital entram de forma integrada quando o desafio exige.",
  },
  cta: {
    label: "Começar pelo diagnóstico",
    href: "/contato",
  },
} as const;

export const homeFaq = {
  eyebrow: "Perguntas frequentes",
  title: "Antes do diagnóstico, algumas respostas diretas.",
} as const;

export const homeCta = {
  title: "Qual processo está limitando o crescimento da sua empresa hoje?",
  text: "Conte o contexto. Em uma conversa inicial, ajudamos a organizar o problema e avaliar o próximo passo mais adequado.",
  requiredNote: "Todos os campos são obrigatórios.",
  dataUse:
    "Os dados deste pedido servem apenas para responder ao diagnóstico. Não há cadastro de newsletter.",
  submitLabel: "Enviar contexto",
  alternative: {
    label: "Prefere outro canal? Ver opções de contato",
    href: "/contato",
  },
  fallback: {
    label: "Abrir o formulário de contato",
    href: "/contato",
  },
} as const;
