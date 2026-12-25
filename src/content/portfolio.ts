import type { PortfolioProject } from "@/types/content";

export const portfolioKindLabels = {
  site: "Site institucional",
  campanha: "Página de campanha",
  loja: "Loja virtual",
  portal: "Portal de notícias",
  jogo: "Jogo digital",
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
    group: "destaque",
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
    group: "site",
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
    group: "parceria",
    partnerLabel: "Holding familiar",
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
    group: "site",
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
    slug: "dentyvo",
    name: "Dentyvo",
    kind: "saas",
    group: "produto",
    summary:
      "Plataforma para clínicas odontológicas, em pré-lançamento. Reúne agenda, prontuário e uma secretária virtual que atende pelo WhatsApp.",
    work: "Desenvolvimento da plataforma",
    image: {
      src: "/media/projects/dentyvo/site.webp",
      alt: "Abertura do site do Dentyvo, com a agenda da clínica em um notebook e uma conversa de remarcação no celular.",
      width: 1600,
      height: 1000,
    },
    links: [{ label: "Conhecer o Dentyvo", href: "https://dentyvo.com.br/" }],
    published: true,
  },
  {
    slug: "m-agendy",
    name: "M. Agendy",
    kind: "saas",
    group: "produto",
    summary:
      "Plataforma de agendamento para clínicas e consultórios. O paciente marca pela internet, e a confirmação da consulta sai pelo WhatsApp.",
    work: "Desenvolvimento da plataforma",
    image: {
      src: "/media/projects/m-agendy/site.webp",
      alt: "Abertura do site do M. Agendy, com a confirmação de uma consulta pelo WhatsApp em um celular.",
      width: 1600,
      height: 1000,
    },
    links: [
      { label: "Conhecer o M. Agendy", href: "https://m-agendy.vercel.app/" },
    ],
    published: true,
  },
  {
    slug: "agrogestao-360",
    name: "AgroGestão 360",
    kind: "saas",
    group: "parceria",
    summary:
      "Plataforma de gestão rural. Junta campo, estoque, financeiro e documentos da fazenda, funciona sem internet e avisa antes de cada vencimento.",
    work: "Desenvolvimento da plataforma",
    image: {
      src: "/media/projects/reboucas-bulhoes/agrogestao.webp",
      alt: "Abertura do AgroGestão 360, com o painel de uma fazenda de exemplo: saldo previsto, rebanho, área plantada e avisos de vencimento.",
      width: 1600,
      height: 1000,
    },
    links: [
      {
        label: "Conhecer o AgroGestão 360",
        href: "https://rb-agro.reboucasbulhoes.com/",
      },
    ],
    published: true,
  },
  {
    slug: "reboucas-assessoria",
    name: "Rebouças & Bulhões Assessoria",
    kind: "campanha",
    group: "parceria",
    partnerLabel: "Assessoria empresarial",
    summary:
      "Página que apresenta a assessoria jurídica preventiva do escritório para empresas.",
    work: "Desenvolvimento da página",
    image: {
      src: "/media/projects/reboucas-bulhoes/assessoria.webp",
      alt: "Abertura da página de assessoria empresarial, com um quadro que compara a empresa hoje e com estrutura.",
      width: 1600,
      height: 1000,
    },
    links: [
      {
        label: "Visitar a página",
        href: "https://assessoria.reboucasbulhoes.com/",
      },
    ],
    published: true,
  },
  {
    slug: "reboucas-palestra",
    name: "Fortaleza Patrimonial Summit",
    kind: "campanha",
    group: "parceria",
    partnerLabel: "Palestra sobre holdings",
    summary:
      "Página de uma palestra do escritório sobre holdings, com programação e inscrição.",
    work: "Desenvolvimento da página",
    image: {
      src: "/media/projects/reboucas-bulhoes/palestra.webp",
      alt: "Abertura da página da palestra Arquitetura de Holdings, com data, local e o cartaz do evento.",
      width: 1600,
      height: 1000,
    },
    links: [
      {
        label: "Visitar a página",
        href: "https://palestra-holding.reboucasbulhoes.com/",
      },
    ],
    published: true,
  },
  {
    slug: "az-news",
    name: "AZ News",
    kind: "portal",
    group: "site",
    summary:
      "Portal de notícias da Bahia conduzido por Gildásio. Faz parte da história da AZ Work Center e tem operação própria.",
    work: "Desenvolvimento do portal",
    image: {
      src: "/media/projects/az-news/site.webp",
      alt: "Editoria de saúde do AZ News, com o menu do portal e as notícias em lista.",
      width: 1600,
      height: 1000,
    },
    links: [{ label: "Visitar o portal", href: "https://aznews.com.br/" }],
    published: true,
  },
  {
    slug: "aabb-eunapolis",
    name: "AABB Eunápolis",
    kind: "site",
    group: "site",
    summary:
      "Site da Associação Atlética Banco do Brasil em Eunápolis, na Bahia. Apresenta o clube, os eventos e o caminho para se associar.",
    work: "Desenvolvimento do site",
    image: {
      src: "/media/projects/aabb-eunapolis/site.webp",
      alt: "Página Sobre a AABB Eunápolis, com uma foto aérea do clube e das piscinas.",
      width: 1600,
      height: 1000,
    },
    links: [{ label: "Visitar o site", href: "https://aabbeunapolis.com.br/" }],
    published: true,
  },
  {
    slug: "domimais",
    name: "DomiMais",
    kind: "jogo",
    group: "site",
    summary:
      "Dominó com blefe criado por Cassiano Ribeiro. Dá para jogar no mesmo aparelho, contra o computador ou online com amigos.",
    work: "Desenvolvimento da versão digital",
    image: {
      src: "/media/projects/domimais/site.webp",
      alt: "Tela inicial do DomiMais, com peças de dominó e os modos de jogo.",
      width: 1600,
      height: 1000,
    },
    links: [{ label: "Jogar o DomiMais", href: "https://domimais.com.br/" }],
    published: true,
  },
] as const satisfies readonly PortfolioProject[];

export const projectsPage = {
  hero: {
    eyebrow: "Projetos",
    title: "Veja o que já construímos.",
    text: "Sites, lojas, sistemas e produtos digitais em uso. Em cada projeto, contamos o que foi feito e deixamos o link para você conhecer.",
  },
  workLabel: "O que fizemos",
  products: {
    title: "Produtos digitais",
    text: "Plataformas por assinatura, usadas pelo navegador.",
  },
  partner: {
    eyebrow: "Parceria",
    title: "Rebouças & Bulhões",
    text: "Para este escritório de advocacia, já fizemos plataformas, automação e páginas na internet.",
    systems: [
      {
        name: "Robô de demandas",
        text: "Recebe os pedidos pelo WhatsApp, prepara a minuta com IA e espera a revisão de uma pessoa.",
        link: {
          label: "Ver como funciona",
          href: "/solucoes/automacao-inteligencia-artificial#robo-demandas-titulo",
        },
      },
      {
        name: "Plataforma de educação corporativa",
        text: "Cursos de capacitação jurídica para as empresas atendidas. Acesso restrito.",
      },
      {
        name: "Plataforma interna",
        text: "Gestão, ponto digital e produtividade da equipe do escritório. Acesso restrito.",
      },
    ],
    pagesTitle: "Páginas de campanha",
  },
  sites: { title: "Sites e outros trabalhos" },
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
