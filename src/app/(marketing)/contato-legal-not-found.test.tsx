/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import path from "node:path";

import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ContactPage from "@/app/(marketing)/contato/page";
import MarketingNotFound, {
  metadata as marketingNotFoundMetadata,
} from "@/app/(marketing)/not-found";
import RootNotFound, {
  metadata as rootNotFoundMetadata,
} from "@/app/not-found";
import { LegalPage } from "@/components/legal/legal-page";
import { about } from "@/content/about";
import { company } from "@/content/company";
import { contact, contactChannels } from "@/content/contact";
import { homeCta, homeHero } from "@/content/home";
import { heroMp4Src, heroPosterSrc, heroWebmSrc } from "@/lib/hero-media";
import { howWeWork } from "@/content/how-we-work";
import { legalPages } from "@/content/legal";
import { navigation } from "@/content/navigation";
import { notFoundContent } from "@/content/not-found";
import { listSolutions } from "@/lib/solutions";

afterEach(() => {
  cleanup();
});

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
    className?: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

vi.mock("next/server", () => ({
  connection: () => Promise.resolve(),
}));

const implementationLeak =
  /nesta versão|enquanto o envio|não há formulário|o site não precisa fechar a venda|não são um campo de formulário/i;

const inventedPendingInfo =
  /cnpj|razão social|rua |avenida |cep\b|horário de atendimento|segunda a sexta|24 horas|resposta em \d+/i;

describe("contato, legal e 404", () => {
  it("centraliza os canais oficiais confirmados", () => {
    const [whatsapp, email] = contactChannels;

    expect(contactChannels).toHaveLength(2);
    expect(whatsapp).toMatchObject({
      type: "whatsapp",
      actionLabel: "Conversar pelo WhatsApp",
      displayValue: "(77) 98125-7722",
      href: "https://wa.me/5577981257722",
      openInNewTab: true,
    });
    expect(email).toMatchObject({
      type: "email",
      actionLabel: "Enviar e-mail",
      displayValue: "contato@azworkcenter.com.br",
      href: "mailto:contato@azworkcenter.com.br",
      openInNewTab: false,
    });
    expect(whatsapp.href).not.toMatch(/[?&]text=/);
  });

  it("oferece formulário acessível com canais reais de fallback", async () => {
    const page = await ContactPage();
    const { getAllByRole, getByRole, container, queryByRole } = render(page);
    const text = container.textContent ?? "";
    const whatsapp = getByRole("link", { name: /Conversar pelo WhatsApp/ });
    const email = getByRole("link", { name: "Enviar e-mail" });
    const form = container.querySelector("form");
    const pageSource = readFileSync(
      path.join(process.cwd(), "src/app/(marketing)/contato/page.tsx"),
      "utf8",
    );

    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(getByRole("heading", { level: 1 }).textContent).toBe(contact.title);
    expect(
      container.querySelector("main")?.hasAttribute("data-header-overlay"),
    ).toBe(true);
    expect(form).not.toBeNull();
    expect(form?.hasAttribute("method")).toBe(false);
    expect(form?.getAttribute("action") ?? "").not.toMatch(
      /[?&](name|email|phone|company|message)=/,
    );
    expect(form?.getAttribute("aria-labelledby")).toBe("formulario-titulo");
    expect(container.querySelector("#contato-campo-name")).toBeTruthy();
    expect(container.querySelector("#contato-campo-company")).toBeTruthy();
    expect(container.querySelector("#contato-campo-email")).toBeTruthy();
    expect(container.querySelector("#contato-campo-phone")).toBeTruthy();
    expect(container.querySelector("#contato-campo-need")).toBeTruthy();
    expect(container.querySelector('input[name="attemptId"]')).toBeTruthy();
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("type"),
    ).toBe("hidden");
    expect(
      container.querySelector("#contato-campo-phone")?.hasAttribute("required"),
    ).toBe(false);
    expect(queryByRole("checkbox")).toBeNull();
    expect(form?.querySelector('a[href="/privacidade"]')?.textContent).toBe(
      "Política de privacidade",
    );
    expect(container.querySelector('a[href="/cookies"]')).toBeNull();
    expect(pageSource).not.toMatch(/^["']use client["']/m);
    expect(pageSource).not.toMatch(/from ["']motion/);
    expect(pageSource).not.toMatch(/az-hero-transformacao/);
    expect(pageSource).not.toMatch(
      /HeroInteractiveGlow|HeroMedia|ServiceStory/,
    );

    const formSource = readFileSync(
      path.join(process.cwd(), "src/components/contact/contact-form.tsx"),
      "utf8",
    );
    expect(formSource).not.toMatch(/from ["']zod["']/);
    expect(formSource).not.toMatch(/contact-schema/);
    expect(formSource).not.toMatch(/contact-submit/);
    expect(formSource).not.toMatch(/from ["']resend["']/);
    expect(formSource).not.toMatch(
      /contact-resend|contact-provider|RESEND_API_KEY/,
    );
    expect(formSource).not.toMatch(
      /localStorage|sessionStorage|document\.cookie/,
    );

    const actionStateSource = readFileSync(
      path.join(process.cwd(), "src/lib/contact-action-state.ts"),
      "utf8",
    );
    expect(actionStateSource).not.toMatch(
      /name:|company:|email:|phone:|message:/,
    );

    expect(whatsapp.getAttribute("href")).toBe("https://wa.me/5577981257722");
    expect(whatsapp.getAttribute("target")).toBe("_blank");
    expect(whatsapp.getAttribute("rel")?.split(/\s+/)).toEqual(
      expect.arrayContaining(["noopener", "noreferrer"]),
    );
    expect(text).toContain("(77) 98125-7722");

    expect(email.getAttribute("href")).toBe(
      "mailto:contato@azworkcenter.com.br",
    );
    expect(email.getAttribute("target")).toBeNull();
    expect(text).toContain("contato@azworkcenter.com.br");

    expect(text).toContain(contact.form.title);
    expect(text).toContain(contact.channels.title);
    expect(text).toContain(contact.firstCall.title);
    for (const item of contact.firstCall.prepare.items) {
      expect(text).toContain(item.title);
    }
    expect(text).toContain("30 a 45 minutos");
    expect(text).not.toMatch(implementationLeak);
    expect(text).not.toMatch(inventedPendingInfo);
    expect(container.querySelector(`img[src="${heroPosterSrc}"]`)).toBeNull();
    expect(container.querySelector(`source[src="${heroWebmSrc}"]`)).toBeNull();
    expect(container.querySelector(`source[src="${heroMp4Src}"]`)).toBeNull();
  });

  it("não coloca o formulário de contato nas demais rotas", () => {
    const sources = [
      "src/app/(marketing)/page.tsx",
      "src/app/(marketing)/sobre/page.tsx",
      "src/app/(marketing)/como-trabalhamos/page.tsx",
      "src/app/(marketing)/solucoes/page.tsx",
      "src/app/(marketing)/solucoes/[slug]/page.tsx",
      "src/app/not-found.tsx",
    ].map((relative) =>
      readFileSync(path.join(process.cwd(), relative), "utf8"),
    );

    for (const source of sources) {
      expect(source).not.toMatch(/contact-form/);
      expect(source).not.toMatch(/submitContactAction/);
      expect(source).not.toMatch(/from ["']resend["']/);
      expect(source).not.toMatch(/contact-resend|RESEND_API_KEY/);
    }
  });

  it("mantém os CTAs de diagnóstico apontando para /contato", () => {
    const diagnosisHrefs = [
      navigation.cta.href,
      homeHero.primaryCta.href,
      homeCta.alternative.href,
      about.cta.action.href,
      howWeWork.cta.action.href,
      ...listSolutions().map((solution) => solution.cta.action.href),
    ];

    expect(diagnosisHrefs.length).toBeGreaterThan(6);
    expect(diagnosisHrefs.every((href) => href === "/contato")).toBe(true);
  });

  it("publica privacidade, cookies e termos com índice e dados da empresa", () => {
    const footerHrefs = navigation.footer.legal.map((item) => item.href);
    const pages = Object.values(legalPages);

    expect(pages.map((page) => page.href)).toEqual(footerHrefs);

    for (const content of pages) {
      const { container, getByRole, unmount } = render(
        <LegalPage content={content} />,
      );
      const ids = content.sections.map((section) => section.id);

      expect(getByRole("heading", { level: 1 }).textContent).toBe(
        content.title,
      );
      expect(new Set(ids).size).toBe(ids.length);
      for (const link of container.querySelectorAll('nav a[href^="#"]')) {
        expect(
          container.querySelector(link.getAttribute("href") ?? ""),
        ).not.toBeNull();
      }
      expect(container.textContent).not.toMatch(/—|aprovação jurídica/);
      unmount();
    }

    for (const content of [legalPages.privacy, legalPages.terms]) {
      expect(JSON.stringify(content)).toContain(company.cnpj);
    }
  });

  it("uniformiza metadata noindex das 404 do grupo e da raiz", () => {
    expect(rootNotFoundMetadata).toEqual(marketingNotFoundMetadata);
    expect(rootNotFoundMetadata).toEqual({
      title: notFoundContent.seo.title,
      description: notFoundContent.seo.description,
      robots: { index: false, follow: false },
    });
    expect(notFoundContent.seo.title).toBe("Página não encontrada");
    expect(notFoundContent.seo.description).toBe(
      "O endereço pode ter mudado ou não existir. Volte ao início ou conheça as soluções da AZ Work Center.",
    );
  });

  it("renderiza 404 raiz com shell, skip target e ações reais", () => {
    const { getAllByRole, getByRole, container } = render(<RootNotFound />);

    expect(getAllByRole("banner")).toHaveLength(1);
    expect(getByRole("contentinfo")).toBeTruthy();
    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector("main")?.id).toBe("conteudo");
    expect(
      getByRole("link", {
        name: notFoundContent.actions[0]!.label,
      }).getAttribute("href"),
    ).toBe("/");
    expect(
      getByRole("link", {
        name: notFoundContent.actions[1]!.label,
      }).getAttribute("href"),
    ).toBe("/solucoes");
    expect(container.querySelector("form")).toBeNull();
    expect(container.querySelector(`img[src="${heroPosterSrc}"]`)).toBeNull();
    expect(container.querySelector(`source[src="${heroWebmSrc}"]`)).toBeNull();
    expect(container.querySelector(`source[src="${heroMp4Src}"]`)).toBeNull();
  });

  it("renderiza 404 do grupo sem duplicar Header ou Footer", () => {
    const { getAllByRole, queryByRole, container } = render(
      <MarketingNotFound />,
    );

    expect(queryByRole("banner")).toBeNull();
    expect(queryByRole("contentinfo")).toBeNull();
    expect(getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector("main")?.id).toBe("conteudo");
  });
});
