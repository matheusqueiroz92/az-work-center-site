import { founders } from "@/content/team";

export const about = {
  title: "Sobre",
  intro: {
    headline: "Uma empresa de tecnologia que nasceu em família.",
    lead: "Desenvolvemos sites, sistemas e automações para empresas.",
    text: "A AZ Work Center começou em abril de 2020, em Vitória da Conquista, quando uma família juntou o que cada um sabia fazer: tecnologia, design, marketing, vendas, comunicação e pesquisa.",
  },
  heroArt: {
    base: "/media/about/dev-base.webp",
    piece: "/media/about/dev-code.webp",
    width: 1464,
    height: 1166,
  },
  history: {
    id: "historia",
    eyebrow: "A história",
    title: "De muitas frentes para um foco.",
    text: "No começo, a empresa oferecia tudo o que a família sabia fazer. A prática mostrou que era melhor escolher.",
    image: {
      src: "/media/about/historia-cabos.webp",
      width: 2172,
      height: 614,
    },
    moments: [
      {
        when: "Abril de 2020",
        title: "A família se junta",
        text: "Cada um trouxe a própria experiência. A AZ Work Center abriu com muitos serviços ao mesmo tempo.",
      },
      {
        when: "Pandemia",
        title: "Os anos mais difíceis",
        text: "Com pouco dinheiro e serviços demais, ficou difícil manter o foco, organizar o trabalho e explicar o que a empresa fazia.",
      },
      {
        when: "Mudança",
        title: "A escolha pela tecnologia",
        text: "O trabalho passou a se concentrar em tecnologia e crescimento digital. Comunicação visual e pesquisas continuam de forma ocasional, sob consulta.",
      },
      {
        when: "Hoje",
        title: "Matheus e Lucas na condução",
        text: "Os dois cuidam da empresa e dos projetos, do primeiro contato à entrega.",
      },
    ],
    azNews: {
      title: "Gildásio e o AZ News",
      paragraphs: [
        "Gildásio faz parte da origem e da formação da empresa. Hoje conduz o AZ News e não atua na operação tecnológica do dia a dia.",
        "O AZ News é uma vertente de comunicação e mídia ligada à trajetória da AZ Work Center, conduzida por Gildásio e com operação própria. Ele faz parte da história da empresa, mas não integra o portfólio de soluções tecnológicas apresentado neste site.",
      ],
    },
  },
  beliefs: {
    id: "como-pensamos",
    eyebrow: "Como pensamos",
    title:
      "Tecnologia não precisa vir de fora para melhorar as empresas daqui.",
    text: "Ela precisa entender a rotina, conversar com as pessoas e resolver o que realmente atrapalha o trabalho.",
    principles: [
      {
        title: "Clareza",
        text: "Você sabe o que vai ser feito e o que ficou de fora.",
      },
      {
        title: "Proximidade",
        text: "Conversamos com quem usa a solução no dia a dia.",
      },
      {
        title: "Praticidade",
        text: "Começamos pelo que mais atrapalha o trabalho hoje.",
      },
      {
        title: "Responsabilidade",
        text: "Só prometemos o que conseguimos entregar. Quando a ideia não faz sentido, dizemos.",
      },
    ],
    region: {
      title: "Vitória da Conquista e região",
      text: "Começamos por aqui, onde conhecemos de perto a realidade das empresas. Também atendemos outras cidades quando o projeto funciona bem à distância.",
      image: {
        src: "/media/about/regiao-mapa.webp",
        width: 1390,
        height: 896,
      },
    },
  },
  founders,
  foundersSection: {
    eyebrow: "Quem conduz",
    title: "Você fala direto com quem faz.",
    text: "Matheus e Lucas atendem os clientes e conduzem os projetos. Cada um cuida de uma parte do trabalho.",
    areasLabel: "Áreas de atuação",
    image: { width: 934, height: 756 },
  },
  cta: {
    eyebrow: "Vamos conversar",
    title: "Conte o que você quer melhorar na sua empresa.",
    text: "A primeira conversa é com Matheus e Lucas. Ela serve para entender o problema e definir por onde começar.",
    image: {
      src: "/media/about/conversa-cafe.webp",
      width: 1290,
      height: 752,
    },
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
