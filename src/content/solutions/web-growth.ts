import type { SolutionPage } from "@/types/content";

export const webGrowth = {
  slug: "web-growth",
  title: "Web e vendas digitais",
  shortTitle: "Web e vendas digitais",
  href: "/solucoes/web-growth",
  preview: {
    homeSummary:
      "Criamos sites, lojas online e experiências digitais orientados a demanda, conversão e mensuração.",
    indexLead:
      "Criamos sites, landing pages e lojas virtuais preparados para captar demanda, medir comportamento e transformar visitas em oportunidades.",
    indexDetail:
      "Estruturamos analytics, eventos, SEO técnico e otimização de conversão para que presença digital e mídia trabalhem com dados.",
    capabilities: [
      "Sites, landing pages e lojas virtuais",
      "Mensuração e análise",
      "Otimização de conversão",
    ],
  },
  intro: {
    headline: "Seu site pode trazer contatos, pedidos e vendas.",
    text: "Criamos sites, páginas de campanha e lojas virtuais com um caminho claro para quem visita, e medimos o que acontece em cada etapa.",
  },
  webNarrative: {
    journey: {
      eyebrow: "Da visita ao pedido",
      title: "Veja quantos chegam, quantos seguem e quantos compram.",
      text: "Nem toda visita vira cliente. Com o caminho organizado e medido, você sabe onde as pessoas param e o que vale melhorar.",
      stages: [
        {
          title: "Presença",
          description:
            "A pessoa encontra uma página rápida, entende o que você oferece e vê qual é o próximo passo.",
        },
        {
          title: "Medição",
          description:
            "Com o consentimento de quem visita, registramos ações como cliques no WhatsApp e envios de formulário.",
        },
        {
          title: "Conversão",
          description:
            "A visita vira contato, pedido ou compra. Os dados mostram qual etapa ajustar primeiro.",
        },
      ],
    },
    formats: {
      eyebrow: "O que construímos",
      title: "Um formato para cada objetivo.",
      text: "A mesma empresa pode precisar de um site, de uma página de campanha ou de uma loja. Nas telas abaixo, usamos uma marcenaria fictícia para mostrar a diferença.",
      site: {
        title: "Site da empresa",
        description:
          "Apresenta o que você faz, responde às dúvidas mais comuns e leva a pessoa até o contato certo. As páginas ficam prontas para o Google ler e indexar.",
      },
      campaign: {
        title: "Página de campanha",
        description:
          "Uma oferta e um único pedido. Quem clica no anúncio encontra o que viu nele e deixa o contato ali mesmo.",
      },
      store: {
        title: "Loja virtual",
        description:
          "Catálogo, carrinho e pagamento ligados ao estoque e aos pedidos que a sua equipe acompanha.",
      },
    },
    traffic: {
      eyebrow: "Quando anunciar",
      title: "O anúncio entra quando a base está pronta.",
      text: "Anúncio traz visitas, e visitas custam dinheiro. Por isso, conferimos três coisas antes de investir: a página, a medição e o atendimento.",
      layers: [
        {
          title: "Anúncio",
          description:
            "Começa por último, com objetivo e verba combinados com você.",
        },
        {
          title: "Atendimento",
          description:
            "Quando chega um contato ou pedido, alguém da equipe responde e sabe o que fazer em seguida.",
        },
        {
          title: "Medição",
          description:
            "Contatos e pedidos são registrados, para você saber quais anúncios valem a verba.",
        },
        {
          title: "Página",
          description:
            "Abre rápido, explica a oferta e deixa claro como comprar ou pedir contato.",
        },
      ],
    },
    method: {
      eyebrow: "Como conduzimos",
      title: "Quatro etapas, e cada uma termina com uma entrega.",
      text: "Você acompanha pelo que já dá para ver e usar, e decide com a gente o que entra na etapa seguinte.",
      deliveryLabel: "Você recebe",
      steps: [
        {
          title: "Entender",
          description:
            "Vemos o que o seu site faz hoje, quem chega até ele e o que acontece depois do primeiro contato.",
          delivery: "Um diagnóstico do que manter, corrigir e criar",
        },
        {
          title: "Desenhar",
          description:
            "Definimos as páginas, os textos principais e o que será medido, antes de programar.",
          delivery: "As telas para você aprovar",
        },
        {
          title: "Construir",
          description:
            "Desenvolvemos, testamos no celular e no computador e ligamos a medição.",
          delivery: "O projeto no ar, com a medição funcionando",
        },
        {
          title: "Melhorar",
          description:
            "Com o acompanhamento combinado na proposta, lemos os dados com você e escolhemos o que ajustar primeiro.",
          delivery: "Uma lista curta dos próximos ajustes",
        },
      ],
    },
    projects: {
      eyebrow: "Sites no ar",
      title: "Conheça sites que já entregamos.",
      text: "Projetos reais, em uso pelos clientes. Abra cada um e navegue como um visitante faria.",
      allLabel: "Ver todos os projetos",
    },
    close: {
      faqTitle: "Perguntas frequentes",
      ctaEyebrow: "Próximo passo",
      relatedTitle: "Também pode fazer sentido",
      related: [
        { slug: "sistemas-sob-medida" },
        { slug: "automacao-inteligencia-artificial" },
      ],
    },
  },
  symptoms: [
    {
      title: "Site vitrine",
      description:
        "A presença existe, mas não conduz a uma conversa, um pedido ou uma medição clara.",
    },
    {
      title: "Campanha sem evento",
      description:
        "Há investimento em aquisição, mas não se sabe o que aconteceu depois do clique.",
    },
    {
      title: "E-commerce sem operação atrás",
      description:
        "A loja publica produto, mas estoque, pedido e atendimento não acompanham o canal.",
    },
    {
      title: "SEO tratado como lista de palavras",
      description:
        "A busca é pensada sem performance, estrutura técnica nem página que responde à intenção.",
    },
  ],
  outcomes: [
    {
      title: "Presença que conduz",
      description:
        "O visitante encontra um caminho — não só uma descrição da empresa.",
    },
    {
      title: "Medição no lugar do achismo",
      description:
        "Eventos e analytics mostram o que aconteceu, sem transformar visita em “resultado”.",
    },
    {
      title: "Aquisição com lastro",
      description:
        "Tráfego entra quando há página, oferta e acompanhamento — não como serviço isolado.",
    },
    {
      title: "Conversão acompanhada",
      description:
        "O que se pede ao visitante fica explícito e pode ser melhorado com dado, não com palpite.",
    },
  ],
  capabilities: [
    {
      title: "Sites e landing pages",
      description:
        "Páginas com hierarquia, oferta e próximo passo claros para quem chega.",
    },
    {
      title: "E-commerce",
      description:
        "Loja ligada a catálogo, pedido e a operação que precisa sustentar a venda.",
    },
    {
      title: "Performance e SEO técnico",
      description:
        "Base para a página carregar, ser compreendida e responder a buscas reais.",
    },
    {
      title: "Analytics e eventos",
      description:
        "Medição do que importa no caminho — sem inventar meta que o site não observa.",
    },
    {
      title: "Tráfego pago",
      description:
        "Aquisição quando a estrutura de conversão e mensuração já existe ou entra no mesmo trabalho.",
    },
    {
      title: "Otimização de conversão",
      description:
        "Ajustes no caminho do visitante com base no que a medição mostrou.",
    },
  ],
  examples: [
    {
      title: "Site institucional com um caminho só",
      description:
        "Quem chega entende a oferta e sabe como pedir o próximo passo.",
    },
    {
      title: "Landing page de uma conversa",
      description:
        "Uma campanha aponta para uma página que mede o interesse — não para a Home genérica.",
    },
    {
      title: "E-commerce com operação à vista",
      description:
        "Catálogo e checkout existem junto com o fluxo de pedido que a equipe consegue cumprir.",
    },
    {
      title: "Aquisição depois da medição",
      description:
        "O tráfego começa quando eventos e conversão já têm lugar — não o contrário.",
    },
  ],
  process: {
    title: "Como trabalhamos neste contexto",
    text: "Primeiro a presença e a medição; o tráfego entra quando há o que converter e o que observar. Growth aqui é estrutura, não promessa de venda.",
    steps: [
      {
        title: "Ver a presença atual",
        description:
          "O que a página diz, o que falta e o que acontece depois do clique.",
      },
      {
        title: "Definir o caminho",
        description:
          "Oferta, próximo passo e os eventos que mostram se o caminho funciona.",
      },
      {
        title: "Construir a base",
        description:
          "Site, landing ou loja com performance e SEO técnico no recorte combinado.",
      },
      {
        title: "Só então adquirir",
        description:
          "Tráfego pago entra quando a mensuração e a conversão já têm lugar.",
      },
    ],
  },
  relatedSlugs: ["sistemas-sob-medida", "automacao-inteligencia-artificial"],
  faqs: [
    {
      question: "Já tenho um site. Preciso começar do zero?",
      answer:
        "Nem sempre. No diagnóstico, vemos o que funciona, o que vale corrigir e o que pode ser aproveitado. Só recomendamos refazer quando manter sai mais caro.",
    },
    {
      question: "Vocês também cuidam dos anúncios?",
      answer:
        "Sim, quando a página, a medição e o atendimento estão prontos para receber as visitas. Se faltar uma dessas partes, começamos por ela.",
    },
    {
      question: "Meu site vai aparecer em primeiro no Google?",
      answer:
        "Não dá para garantir posição. Entregamos páginas rápidas, bem estruturadas e fáceis de o Google entender. O resultado também depende do conteúdo, da concorrência e do tempo.",
    },
    {
      question: "Vocês garantem aumento nas vendas?",
      answer:
        "Não. O site facilita o caminho até o contato ou a compra e mostra o que está funcionando. A venda também depende da oferta, do preço e do atendimento.",
    },
  ],
  cta: {
    title: "O que o seu site deveria trazer para você?",
    text: "Conte o que você tem hoje e o que espera do site, da campanha ou da loja. No diagnóstico, mostramos por onde começar.",
    action: {
      label: "Solicitar diagnóstico",
      href: "/contato",
    },
  },
  seo: {
    title: "Web e vendas digitais",
    description:
      "Criação de sites, páginas de campanha e lojas virtuais com medição de contatos e pedidos, da primeira visita à venda.",
  },
  composition: "funnel",
} as const satisfies SolutionPage;
