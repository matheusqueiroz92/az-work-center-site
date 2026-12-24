import type { PortfolioProject } from "@/types/content";

export const portfolioKindLabels = {
  site: "Site da empresa",
  campanha: "Página de campanha",
  loja: "Loja virtual",
  sistema: "Sistema sob medida",
  saas: "Plataforma SaaS",
  automacao: "Automação",
} as const satisfies Record<PortfolioProject["kind"], string>;

/* `published: false` é um espaço reservado: só aparece com PORTFOLIO_PREVIEW=1.
   Publique apenas com nome, texto e imagem aprovados e autorização do cliente. */
export const portfolio = [
  {
    slug: "oticas-queiroz",
    name: "Óticas Queiroz",
    kind: "sistema",
    summary:
      "Sistema que reúne vendas, pedidos, laboratório e pagamentos da loja. O cliente consulta o andamento do pedido pelo WhatsApp.",
    work: "Levantamento da rotina, desenvolvimento, suporte e novos módulos",
    image: {
      src: "/media/projects/oticas-queiroz/erp-dashboard-sanitized.png",
      alt: "Painel do sistema da Óticas Queiroz, com atalhos para pedidos, clientes, produtos e pagamentos. Os dados da loja estão ocultos.",
      width: 1917,
      height: 938,
    },
    links: [
      {
        label: "Ver como foi feito",
        href: "/solucoes/sistemas-sob-medida#projeto-oticas-titulo",
      },
      { label: "Abrir o sistema", href: "https://app.oticasqueiroz.com.br" },
    ],
    published: true,
  },
  {
    slug: "deborah-queiroz",
    name: "Déborah Queiroz Advocacia",
    kind: "site",
    summary:
      "Site de uma advogada que atua em Direito Cível, com foco em Família e Sucessões. Apresenta a trajetória, as áreas de atuação e as dúvidas mais comuns, com contato pelo WhatsApp.",
    work: "Desenvolvimento do site",
    image: {
      src: "/media/projects/deborah-queiroz/site.webp",
      alt: "Abertura do site de Déborah Queiroz, com o retrato da advogada, a marca do escritório e o botão Fale comigo.",
      width: 1600,
      height: 1000,
    },
    links: [
      { label: "Visitar o site", href: "https://deborahqueiroz.adv.br/" },
    ],
    published: true,
  },
  {
    slug: "reboucas-bulhoes",
    name: "Rebouças & Bulhões",
    kind: "campanha",
    summary:
      "Página de uma assessoria empresarial sobre holding familiar. Compara a sucessão com e sem a estrutura e leva a um único pedido: agendar uma conversa.",
    work: "Desenvolvimento da página",
    image: {
      src: "/media/projects/reboucas-bulhoes/site.webp",
      alt: "Abertura da página da Rebouças & Bulhões sobre holding familiar, com um comparativo da sucessão e o botão Agendar uma conversa.",
      width: 1600,
      height: 1000,
    },
    links: [
      {
        label: "Visitar a página",
        href: "https://sucessoes.reboucasbulhoes.com/",
      },
    ],
    published: true,
  },
  {
    slug: "flowra-care",
    name: "Flowra Care",
    kind: "loja",
    summary:
      "Loja de meias de compressão para o público dos Estados Unidos, em inglês. A compra pode começar pelo tipo de uso, pelo modelo ou pelos kits.",
    work: "Desenvolvimento da loja",
    image: {
      src: "/media/projects/flowra-care/site.webp",
      alt: "Abertura da loja Flowra Care, com a foto de meias de compressão e botões para escolher pelo tipo de uso.",
      width: 1600,
      height: 1000,
    },
    links: [{ label: "Visitar a loja", href: "https://flowracare.com/" }],
    published: true,
  },
  {
    slug: "saas-1",
    name: "Nome do produto",
    kind: "saas",
    summary: "Uma frase sobre quem usa a plataforma e para quê.",
    work: "O que a AZ fez neste projeto",
    links: [{ label: "Conhecer a plataforma", href: "/projetos" }],
    published: false,
  },
] as const satisfies readonly PortfolioProject[];

export const projectsPage = {
  hero: {
    eyebrow: "Projetos",
    title: "Veja o que já construímos.",
    text: "Sites, lojas, sistemas e produtos digitais em uso. Em cada projeto, contamos o que foi feito e deixamos o link para você conhecer.",
  },
  list: { title: "Outros projetos", workLabel: "O que fizemos" },
  close: {
    title: "O próximo projeto pode ser o seu.",
    text: "Conte o que você precisa resolver. No diagnóstico, mostramos por onde começar.",
    action: { label: "Solicitar diagnóstico", href: "/contato" },
  },
  seo: {
    title: "Projetos",
    description:
      "Conheça sites, lojas virtuais, sistemas e produtos digitais desenvolvidos pela AZ Work Center.",
  },
} as const;
