export const howWeWork = {
  slug: "como-trabalhamos",
  title: "Como trabalhamos",
  intro: {
    headline: "Você acompanha cada etapa do projeto.",
    text: "Primeiro entendemos o problema. Depois definimos com você o que será feito, construímos em partes e seguimos melhorando com o uso.",
  },
  heroArt: {
    base: "/media/process/hero-base.webp",
    piece: "/media/process/hero-top.webp",
    width: 1390,
    height: 1238,
  },
  path: {
    eyebrow: "O caminho do projeto",
    title: "Em cada etapa, você sabe o que vai receber.",
    text: "O projeto passa por até quatro etapas. A descoberta só entra quando ainda falta definição para começar a construir.",
    deliveryLabel: "O que você recebe",
    image: { width: 702, height: 534 },
    stages: [
      {
        title: "Diagnóstico",
        text: "Em uma conversa de 30 a 45 minutos, entendemos o que está travando, qual é a urgência e quem decide.",
        delivery:
          "O problema organizado e a indicação do próximo passo. A proposta e o preço vêm depois.",
        image: "/media/process/stage-brief.webp",
      },
      {
        title: "Descoberta",
        text: "É uma imersão paga para problemas mais complexos, feita antes de começar a construir.",
        delivery:
          "O que entra no projeto, o que fica de fora e o que depende de terceiros.",
        image: "/media/process/stage-plan.webp",
      },
      {
        title: "Construção",
        text: "Construímos em ciclos curtos e testamos com quem vai usar. O que aprendemos em um ciclo orienta o seguinte.",
        delivery:
          "Partes prontas para testar, avaliadas pelos critérios combinados com você.",
        image: "/media/process/stage-build.webp",
      },
      {
        title: "Evolução",
        text: "Depois da entrega, podemos continuar com suporte, acompanhamento dos dados de uso e melhorias.",
        delivery:
          "Um formato de acompanhamento definido na proposta, de acordo com o que foi construído.",
        image: "/media/process/stage-grow.webp",
      },
    ],
  },
  agreements: {
    eyebrow: "O que fica combinado",
    title: "Antes de construir, você sabe o que esperar.",
    text: "Alinhamos cinco pontos com você em cada projeto. Os detalhes ficam na proposta e no contrato.",
    scope: {
      title: "Escopo",
      text: "Se o rumo mudar, conversamos e combinamos de novo antes de seguir.",
      image: { src: "/media/process/scope.webp", width: 1458, height: 884 },
      items: [
        {
          title: "O que entra",
          description: "O que vamos construir e entregar.",
        },
        {
          title: "O que fica de fora",
          description: "O que não faz parte deste projeto.",
        },
        {
          title: "O que depende de terceiros",
          description: "Acessos, sistemas e serviços de outras empresas.",
        },
      ],
    },
    items: [
      {
        title: "Comunicação",
        description:
          "Você fala direto com os fundadores e participa das decisões. A frequência das reuniões e o canal são combinados em cada projeto.",
      },
      {
        title: "Qualidade",
        description:
          "Testamos com quem vai usar. Os critérios para aprovar cada parte são definidos antes de construir.",
      },
      {
        title: "Documentação",
        description:
          "Registramos o que é preciso para usar, manter e evoluir o que foi entregue.",
      },
      {
        title: "Propriedade",
        description:
          "Você entende o que recebe e o que pode usar. As regras de propriedade intelectual ficam no contrato.",
      },
    ],
  },
  contracting: {
    eyebrow: "Formas de contratar",
    title: "Escolhemos o formato pelo que já está definido.",
    text: "O valor sai de uma proposta feita para o seu caso. Não trabalhamos com pacote pronto.",
    fitLabel: "Quando faz sentido",
    flowLabel: "Como avança",
    image: { width: 1146, height: 744 },
    options: [
      {
        title: "Projeto por escopo",
        fit: "Você já sabe o que precisa ser feito, e dá para definir a entrega antes de começar.",
        flow: "Seguimos marcos combinados até a entrega final.",
        image: "/media/process/contract-fixed.webp",
      },
      {
        title: "Time dedicado",
        fit: "O produto muda com frequência, e as prioridades precisam ser revistas ao longo do trabalho.",
        flow: "Definimos com você o que vem primeiro e revisamos essa ordem durante o trabalho.",
        image: "/media/process/contract-team.webp",
      },
    ],
    principles: {
      title: "Nos dois formatos",
      items: [
        "Prometemos só o que podemos entregar.",
        "Explicamos decisões, riscos e limites em linguagem simples.",
        "Você participa das decisões e entende cada passo.",
        "Design, código, segurança e suporte fazem parte da mesma entrega.",
      ],
    },
  },
  faqs: [
    {
      question: "Qual a diferença entre diagnóstico e descoberta?",
      answer:
        "O diagnóstico é a conversa inicial de 30 a 45 minutos para organizar o problema. A descoberta é uma imersão paga quando ainda não há clareza ou escopo suficiente para construir.",
    },
    {
      question: "O que define o valor do trabalho?",
      answer:
        "O problema, o recorte, as integrações, o número de pessoas envolvidas e o que já existe. Sem esse contexto, não há estimativa responsável.",
    },
    {
      question: "Trabalham com projetos já iniciados?",
      answer:
        "Sim, após avaliar o que já existe. Analisamos código, arquitetura, documentação e objetivos para decidir se o melhor caminho é continuar, modernizar, integrar ou reconstruir parte da solução.",
    },
    {
      question: "Há suporte depois da entrega?",
      answer:
        "Sim. Podemos acompanhar suporte, analytics, melhorias e evolução. O formato depende do que foi construído e entra na proposta.",
    },
  ],
  cta: {
    title: "O próximo passo é organizar o problema.",
    text: "Conte o contexto. No diagnóstico, alinhamos se o caminho é conversar, descobrir ou construir.",
    action: {
      label: "Solicitar diagnóstico",
      href: "/contato",
    },
  },
  seo: {
    title: "Como trabalhamos",
    description:
      "Diagnóstico, descoberta, construção e evolução: como a AZ conduz o trabalho com clareza e proximidade.",
  },
} as const;
