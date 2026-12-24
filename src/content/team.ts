import type { TeamMember } from "@/types/content";

export const founders = [
  {
    name: "Matheus Queiroz",
    role: "Engenharia e produto",
    bio: "Planeja e constrói os sites, sistemas e automações. Define como cada solução vai funcionar e acompanha a construção até a entrega.",
    areas: [
      "Engenharia de software",
      "Desenvolvimento web full stack",
      "Produto digital",
      "IA aplicada",
    ],
    art: "/media/about/fundador-engenharia.webp",
  },
  {
    name: "Lucas Queiroz",
    role: "Vendas e crescimento",
    bio: "Conduz a parte comercial, da primeira conversa à estratégia para atrair clientes e vender mais pela internet.",
    areas: [
      "Estratégia comercial",
      "Vendas pela internet",
      "Tráfego",
      "Growth",
    ],
    art: "/media/about/fundador-vendas.webp",
  },
] as const satisfies readonly TeamMember[];
