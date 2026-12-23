import type { SolutionPage } from "@/types/content";

const concepts = [
  {
    title: "Entradas dispersas",
    description:
      "Planilhas, mensagens, papéis e ferramentas que não conversam.",
  },
  {
    title: "Núcleo operacional",
    description:
      "Processos, dados, permissões e integrações em uma base comum.",
  },
  {
    title: "Resultados conectados",
    description:
      "Atendimento mais ágil, informação disponível e decisões com contexto.",
  },
] as const;

const proofChapters = [
  {
    id: "operation",
    number: "01",
    capture: "dashboard",
    title: "Primeiro, entendemos a rotina da loja.",
    description:
      "Acompanhamos o caminho de uma venda, do primeiro atendimento até a entrega. Foi assim que identificamos onde fichas, planilhas e consultas manuais atrasavam a equipe e espalhavam as informações.",
    flow: [
      "Atendimento",
      "Pedido",
      "Produtos",
      "Laboratório",
      "Pagamento",
      "Entrega",
    ],
  },
  {
    id: "order",
    number: "02",
    capture: "order",
    title: "Depois, reunimos a jornada em um único pedido.",
    description:
      "O pedido se tornou o ponto de encontro entre cliente, produtos, prescrição, laboratório, prazos, valores e pagamentos. Estoque, caixa, relatórios e atendimento passaram a consultar a mesma informação, sem precisar reconstruir a história da venda a cada etapa.",
  },
  {
    id: "whatsapp",
    number: "03",
    capture: "whatsapp",
    title: "O WhatsApp passou a responder com dados do sistema.",
    description:
      "Antes, uma pergunta sobre o andamento dos óculos ou um débito fazia a equipe interromper o atendimento para procurar fichas e planilhas. Agora, o próprio canal consulta o ERP e devolve a resposta em poucos passos.",
    steps: [
      "O cliente escolhe o que deseja consultar.",
      "Informa a ordem de serviço ou o CPF.",
      "O ERP localiza os dados atualizados.",
      "O WhatsApp responde ou chama a equipe quando necessário.",
    ],
  },
] as const;

const accessRoles = [
  {
    title: "Administração",
    description:
      "Acompanha a operação, os pagamentos, a equipe e os relatórios da loja.",
  },
  {
    title: "Equipe",
    description:
      "Cuida de clientes, pedidos, produtos, laboratórios e pagamentos do dia a dia.",
  },
  {
    title: "Clientes",
    description:
      "Consulta as próprias compras e os débitos vinculados ao cadastro.",
  },
] as const;

const steps = [
  {
    title: "Entender",
    description:
      "Conversamos com quem faz o trabalho e acompanhamos como a rotina acontece de verdade.",
  },
  {
    title: "Escolher",
    description:
      "Definimos um primeiro fluxo que resolva algo importante sem tentar abraçar toda a operação de uma vez.",
  },
  {
    title: "Colocar em uso",
    description:
      "Construímos junto com a equipe, testamos no dia a dia e ajustamos o que ainda gera dúvida ou retrabalho.",
  },
  {
    title: "Melhorar",
    description:
      "O uso mostra o que deve ser simplificado, integrado ou desenvolvido em seguida. A partir daí, o ciclo recomeça.",
  },
] as const;

export const sistemasSobMedida = {
  slug: "sistemas-sob-medida",
  title: "Sistemas sob medida",
  shortTitle: "Sistemas",
  href: "/solucoes/sistemas-sob-medida",
  preview: {
    homeSummary:
      "Criamos sistemas que centralizam processos, dados e integrações para reduzir retrabalho e dar mais controle à operação.",
    indexLead:
      "Projetamos sistemas, portais e integrações para centralizar a operação e substituir planilhas, WhatsApp e ferramentas desconectadas.",
    indexDetail:
      "Os projetos podem reunir gestão comercial, estoque, financeiro, dashboards, portais internos e fluxos multiusuário.",
    capabilities: [
      "Sistemas de gestão",
      "Integrações entre ferramentas",
      "Portais e fluxos multiusuário",
    ],
  },
  intro: {
    headline: "Uma operação centralizada, construída para o seu negócio.",
    text: "Projetamos sistemas, portais e integrações para substituir controles dispersos, conectar dados e dar mais visibilidade à rotina da empresa.",
  },
  symptoms: concepts,
  outcomes: concepts,
  capabilities: steps,
  examples: proofChapters,
  process: {
    title: "O sistema começa na rotina e melhora com o uso.",
    text: "Entendemos onde o trabalho trava, escolhemos um recorte que já resolva algo importante, colocamos a solução em uso e acompanhamos o que precisa mudar.",
    steps,
  },
  relatedSlugs: ["automacao-inteligencia-artificial", "produtos-digitais-mvp"],
  faqs: [
    {
      question:
        "Quando um sistema sob medida faz mais sentido do que um software pronto?",
      answer:
        "Quando os processos centrais da empresa não se adaptam bem às ferramentas disponíveis, os dados ficam fragmentados ou a operação depende de integrações, permissões e fluxos muito específicos. O diagnóstico inicial também deve avaliar se configurar ou integrar uma solução existente já seria suficiente.",
    },
    {
      question: "É possível começar por apenas um processo?",
      answer:
        "Sim. Quando a arquitetura permite, o projeto pode começar pelo fluxo mais crítico e evoluir em etapas, evitando concentrar todo o investimento antes da validação do uso real.",
    },
    {
      question: "O sistema pode integrar as ferramentas que já usamos?",
      answer:
        "Depende dos recursos oferecidos por cada ferramenta. Avaliamos APIs, webhooks, arquivos de integração e restrições técnicas antes de definir o escopo.",
    },
    {
      question: "Quanto custa e quanto tempo leva?",
      answer:
        "O investimento e o prazo dependem do escopo, das integrações, da migração de dados, dos perfis de usuário e dos riscos envolvidos. Antes da proposta, organizamos o problema e definimos um primeiro recorte viável.",
    },
  ],
  cta: {
    title: "Qual processo precisa sair da planilha?",
    text: "Conte onde a operação trava. Ajudamos a entender se um sistema sob medida é o próximo passo e por onde começar.",
    action: {
      label: "Solicitar diagnóstico",
      href: "/contato",
    },
  },
  seo: {
    title: "Sistemas sob medida",
    description:
      "Projetamos sistemas, portais e integrações para centralizar processos, conectar dados e substituir planilhas e controles dispersos.",
  },
  composition: "ledger",
  narrative: {
    secondaryAction: {
      label: "Ver projeto em produção",
      href: "#projeto-oticas-queiroz",
    },
    heroStages: [
      "Processos dispersos",
      "Operação centralizada",
      "Decisões com contexto",
    ],
    heroImage: {
      src: "/media/solutions/sistemas-sob-medida/system-orchestration-hero.png",
      width: 1672,
      height: 941,
    },
    operation: {
      eyebrow: "Da fragmentação ao controle",
      title: "Um sistema sob medida conecta o que hoje funciona separado.",
      text: "Quando processos, pessoas e informações deixam de caber nas ferramentas atuais, o problema não é apenas tecnológico. É a falta de um fluxo comum para a operação.",
      image: {
        src: "/media/solutions/sistemas-sob-medida/fragmented-to-connected-editorial-v2.png",
        width: 1696,
        height: 607,
      },
      concepts,
    },
    proof: {
      id: "projeto-oticas-queiroz",
      eyebrow: "Projeto em produção",
      title: "Um sistema feito para a rotina da Óticas Queiroz.",
      lead: "Antes de pensar nas telas, acompanhamos como a loja atendia, vendia, enviava pedidos ao laboratório e recebia pagamentos. O ERP nasceu dessa rotina, com seus gargalos, regras e formas próprias de trabalhar.",
      chapters: proofChapters,
      accessTitle: "A mesma informação, na medida certa para cada pessoa.",
      accessImage: {
        src: "/media/solutions/sistemas-sob-medida/operational-shared-core-v3.png",
        width: 1536,
        height: 1024,
      },
      accessCore: {
        title: "ERP Óticas Queiroz",
        description:
          "Pedidos, clientes, produtos e pagamentos ficam conectados em uma única base.",
      },
      roles: accessRoles,
      payment: {
        title: "Pagamento integrado ao pedido",
        description:
          "Se a venda for paga por boleto, a emissão acontece dentro do próprio pedido por meio do serviço financeiro usado pela loja.",
      },
      support:
        "O sistema continua evoluindo junto com a operação. A AZ Work Center acompanha o uso, presta suporte e desenvolve novos módulos quando a rotina da loja pede.",
      links: [
        {
          label: "Sistema em produção",
          href: "https://app.oticasqueiroz.com.br",
        },
        {
          label: "Site institucional",
          href: "https://oticasqueiroz.com.br",
        },
      ],
      captures: [
        {
          kind: "dashboard",
          src: "/media/projects/oticas-queiroz/erp-dashboard-sanitized.png",
          width: 1917,
          height: 938,
          alt: "Dashboard do ERP das Óticas Queiroz com atalhos para pedidos, clientes, produtos e pagamentos.",
          caption:
            "Visão central da operação, com atalhos para pedidos, clientes, produtos e pagamentos.",
        },
        {
          kind: "order",
          src: "/media/projects/oticas-queiroz/erp-order-detail-sanitized.png",
          width: 1920,
          height: 952,
          alt: "Detalhes de uma ordem de serviço com produtos, pagamento e status do pedido.",
          caption:
            "Cliente, produtos, status, valores e pagamento reunidos na mesma ordem de serviço.",
        },
        {
          kind: "whatsapp",
          src: "/media/projects/oticas-queiroz/whatsapp-order-status.jpeg",
          width: 806,
          height: 1600,
          alt: "Conversa no WhatsApp em que o cliente consulta o status e o saldo de uma ordem de serviço.",
          caption:
            "O cliente consulta status e débitos pelo WhatsApp usando a mesma base da operação.",
        },
      ],
    },
    method: {
      eyebrow: "Do fluxo ao produto",
      image: {
        src: "/media/solutions/sistemas-sob-medida/continuous-product-cycle.png",
        width: 1024,
        height: 1024,
      },
      centerLabel: "Produto em uso",
    },
    technology: {
      eyebrow: "Arquitetura",
      title: "Tecnologia com critério",
      text: "A arquitetura nasce do que a operação precisa sustentar: dados, integrações, segurança, disponibilidade e ritmo de evolução.",
      note: "Escolhemos as tecnologias depois de entender o fluxo, para que o sistema seja simples de manter, seguro para operar e preparado para crescer junto com o negócio.",
    },
    close: {
      faqTitle: "Perguntas frequentes",
      relatedTitle: "Também pode fazer sentido",
      ctaEyebrow: "Próximo passo",
      related: [
        {
          slug: "automacao-inteligencia-artificial",
        },
        {
          slug: "produtos-digitais-mvp",
        },
      ],
    },
  },
} as const satisfies SolutionPage;
