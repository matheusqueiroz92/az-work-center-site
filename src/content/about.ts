import { founders, foundersNote } from "@/content/team";

export const about = {
  slug: "sobre",
  title: "Sobre",
  intro: {
    headline: "Uma empresa de tecnologia que nasceu em família.",
    text: "Desenvolvemos sites, sistemas e automações para empresas. A AZ Work Center começou em abril de 2020, em Vitória da Conquista, quando uma família juntou o que cada um sabia fazer: tecnologia, design, marketing, vendas, comunicação e pesquisa.",
  },
  heroArt: {
    base: "/media/about/dev-base.webp",
    piece: "/media/about/dev-code.webp",
    width: 1464,
    height: 1166,
  },
  sections: [
    {
      id: "origem",
      title: "Origem familiar em abril de 2020",
      text: "A AZ surgiu da união de competências de uma família empreendedora. Tecnologia e design, marketing e vendas, comunicação, pesquisa e experiência empresarial entraram no mesmo teto — com a ideia de progresso construído com proximidade.",
    },
    {
      id: "pandemia",
      title: "Pandemia, dificuldades e o aprendizado de foco",
      text: "A pandemia, as limitações financeiras e a experiência prática mostraram que um portfólio amplo demais dificultava foco, operação e comunicação. Fazer de tudo ao mesmo tempo diluía o que a empresa sabia entregar bem.",
    },
    {
      id: "evolucao",
      title: "Evolução para tecnologia e crescimento",
      text: "A nova fase concentra o trabalho público em tecnologia aplicada e crescimento digital. O restante da história continua existindo, mas deixa de competir com a oferta principal.",
    },
    {
      id: "gildasio",
      title: "Participação histórica de Gildásio",
      text: "Gildásio faz parte da origem e da formação da empresa. Hoje conduz o AZ News e não atua na operação tecnológica do dia a dia.",
    },
    {
      id: "regiao",
      title: "Vitória da Conquista e região",
      text: "O foco inicial é Vitória da Conquista e região, onde conhecemos de perto a realidade das empresas. Também avaliamos projetos de outras localidades quando o trabalho pode ser conduzido à distância com clareza e proximidade.",
    },
    {
      id: "az-news",
      title: "AZ News",
      text: "O AZ News é uma vertente de comunicação e mídia ligada à trajetória da AZ Work Center, conduzida por Gildásio e com operação própria. Ele faz parte da história da empresa, mas não integra o portfólio de soluções tecnológicas apresentado neste site.",
    },
    {
      id: "outras-frentes",
      title: "Comunicação visual e pesquisas",
      text: "Comunicação visual e pesquisas continuam possíveis, porém de forma ocasional e sob consulta. Não entram na navegação principal nem no mesmo nível das soluções de tecnologia.",
    },
    {
      id: "principios",
      title: "Princípios de trabalho",
      text: "Responsabilidade, clareza, proximidade, evolução, praticidade, qualidade e parceria orientam o que prometemos e o que recusamos. Tecnologia não precisa chegar de fora para transformar empresas daqui: precisa entender a rotina, conversar com as pessoas e resolver o que realmente limita o trabalho.",
    },
  ],
  founders,
  foundersSection: {
    eyebrow: "Quem conduz",
    title:
      "Tecnologia com visão de negócio e gente responsável por cada entrega.",
    note: foundersNote,
  },
  manifesto:
    "A AZ nasceu da união de experiências diferentes e evoluiu fazendo: ouvindo, testando, construindo e aprendendo. Criamos soluções digitais com engenharia, visão de negócio e responsabilidade — próximas o bastante para compreender o contexto e ambiciosas o bastante para preparar o próximo passo.",
  cta: {
    title: "Quer conversar sobre o próximo passo?",
    text: "Conte o contexto. O diagnóstico ajuda a organizar o problema com quem conduz o trabalho.",
    action: {
      label: "Solicitar diagnóstico",
      href: "/contato",
    },
  },
  seo: {
    title: "Sobre",
    description:
      "A origem familiar da AZ Work Center em 2020 e o foco atual em tecnologia e crescimento em Vitória da Conquista.",
  },
} as const;
