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
    slug: "site-1",
    name: "Nome do cliente",
    kind: "site",
    summary: "Uma frase sobre o cliente e o que o site resolve para ele.",
    work: "O que a AZ fez neste projeto",
    links: [{ label: "Visitar o site", href: "/projetos" }],
    published: false,
  },
  {
    slug: "campanha-1",
    name: "Nome do cliente",
    kind: "campanha",
    summary: "Uma frase sobre a oferta e o público da campanha.",
    work: "O que a AZ fez neste projeto",
    links: [{ label: "Visitar a página", href: "/projetos" }],
    published: false,
  },
  {
    slug: "loja-1",
    name: "Nome do cliente",
    kind: "loja",
    summary: "Uma frase sobre o que a loja vende e para quem.",
    work: "O que a AZ fez neste projeto",
    links: [{ label: "Visitar a loja", href: "/projetos" }],
    published: false,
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
