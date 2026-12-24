import { z } from "zod";

const navHrefSchema = z
  .string()
  .min(1)
  .regex(/^\/(?!\/)[a-z0-9\-/]*[a-z0-9]$|^\/$/, "href interno obrigatório")
  .refine(
    (href) => href !== "#" && !href.includes("#"),
    "href não pode ser âncora vazia",
  );

const navChildSchema = z.object({
  label: z.string().trim().min(1),
  href: navHrefSchema,
  description: z.string().trim().min(1),
  image: z.string().startsWith("/media/"),
});

const navItemSchema = z.object({
  label: z.string().trim().min(1),
  href: navHrefSchema,
  children: z.array(navChildSchema).min(1).optional(),
});

const socialHrefSchema = z
  .string()
  .trim()
  .refine((href) => {
    try {
      const url = new URL(href);

      return url.protocol === "https:" && !href.includes("#");
    } catch {
      return false;
    }
  }, "href social deve ser https, sem âncora");

const socialItemSchema = z.object({
  label: z.string().trim().min(1),
  href: socialHrefSchema,
});

export type NavItem = z.infer<typeof navItemSchema>;

const footerGroupsSchema = z
  .object({
    social: z.array(socialItemSchema).min(1),
    company: z.array(navItemSchema).min(1),
    work: z.array(navItemSchema).min(1),
    legal: z.array(navItemSchema).min(1),
  })
  .superRefine((groups, context) => {
    const hrefs = [
      ...groups.social,
      ...groups.company,
      ...groups.work,
      ...groups.legal,
    ].map((item) => item.href);
    const seen = new Set<string>();

    for (const href of hrefs) {
      if (seen.has(href)) {
        context.addIssue({
          code: "custom",
          message: "href duplicado entre os grupos públicos do Footer",
        });
        return;
      }

      seen.add(href);
    }
  });

const navigationSchema = z.object({
  primary: z.array(navItemSchema).min(1),
  footer: footerGroupsSchema,
  cta: navItemSchema,
});

export type FooterNavigation = z.infer<typeof footerGroupsSchema>;
export type Navigation = z.infer<typeof navigationSchema>;

const instagram = {
  label: "Instagram",
  href: "https://www.instagram.com/azworkcenter",
};
const linkedin = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/az-work-center-214601216/",
};
const solucoes = { label: "Soluções", href: "/solucoes" };
/* O menu fica no pacote do navegador: só os textos curtos entram aqui, não o
   conteúdo completo das soluções. O teste confere nomes e endereços. */
const areas = [
  {
    label: "Sistemas sob medida",
    href: "/solucoes/sistemas-sob-medida",
    description: "Gestão, portais e integrações para a rotina da empresa.",
    image: "/media/solutions/indice-sistemas-sob-medida.webp",
  },
  {
    label: "Automação e IA aplicada",
    href: "/solucoes/automacao-inteligencia-artificial",
    description: "Tarefas repetidas no automático, com revisão humana.",
    image: "/media/solutions/indice-automacao-inteligencia-artificial.webp",
  },
  {
    label: "Produtos digitais e SaaS",
    href: "/solucoes/produtos-digitais-mvp",
    description: "Da ideia à primeira versão em uso.",
    image: "/media/solutions/indice-produtos-digitais-mvp.webp",
  },
  {
    label: "Web e vendas digitais",
    href: "/solucoes/web-growth",
    description: "Sites, páginas de campanha e lojas virtuais.",
    image: "/media/solutions/indice-web-growth.webp",
  },
];
const projetos = { label: "Projetos", href: "/projetos" };
const comoTrabalhamos = {
  label: "Como trabalhamos",
  href: "/como-trabalhamos",
};
const sobre = { label: "Sobre", href: "/sobre" };
const contato = { label: "Contato", href: "/contato" };
const privacidade = { label: "Política de privacidade", href: "/privacidade" };
const cookies = { label: "Política de cookies", href: "/cookies" };
const termos = { label: "Termos de uso", href: "/termos" };

export const navigation = navigationSchema.parse({
  primary: [{ ...solucoes, children: areas }, projetos, comoTrabalhamos, sobre],
  footer: {
    social: [instagram, linkedin],
    company: [sobre, contato],
    work: [solucoes, projetos, comoTrabalhamos],
    legal: [privacidade, cookies, termos],
  },
  cta: {
    label: "Solicitar diagnóstico",
    href: "/contato",
  },
});

export function listNavigationItems(
  nav: Navigation = navigation,
): readonly NavItem[] {
  return [
    ...nav.primary,
    ...nav.footer.company,
    ...nav.footer.work,
    ...nav.footer.social,
    ...nav.footer.legal,
    nav.cta,
  ];
}

export function listFooterItems(
  nav: Navigation = navigation,
): readonly NavItem[] {
  return [
    ...nav.footer.company,
    ...nav.footer.work,
    ...nav.footer.social,
    ...nav.footer.legal,
  ];
}
