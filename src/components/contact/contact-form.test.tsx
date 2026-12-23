/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import path from "node:path";

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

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

import { ContactForm } from "@/components/contact/contact-form";
import { contact, contactNeedOptions } from "@/content/contact";
import type { ContactActionState } from "@/lib/contact-action-state";

const { submitContactAction } = vi.hoisted(() => ({
  submitContactAction: vi.fn(),
}));

vi.mock("@/app/(marketing)/contato/actions", () => ({
  submitContactAction,
}));

beforeAll(() => {
  HTMLElement.prototype.hasPointerCapture = () => false;
  HTMLElement.prototype.setPointerCapture = () => undefined;
  HTMLElement.prototype.releasePointerCapture = () => undefined;
  HTMLElement.prototype.scrollIntoView = () => undefined;
});

afterEach(() => {
  cleanup();
  submitContactAction.mockReset();
  submitContactAction.mockResolvedValue({ status: "unavailable" });
});

const defaultAttemptId = "550e8400-e29b-41d4-a716-446655440000";
const remountAttemptId = "6ba7b810-9dad-41d1-80b4-00c04fd430c8";

const filledValues = {
  name: "Maria Santos",
  company: "Empresa Exemplo",
  email: "maria@empresa.com.br",
  phone: "77988887777",
  need: contactNeedOptions[0]!.kind,
  message:
    "Controlamos pedidos em planilha e o estoque em outro sistema, com conferência manual todo dia.",
};

const validationState = {
  status: "validation",
  fieldErrors: {
    name: ["Informe o nome com 2 a 80 caracteres."],
    email: ["Informe um e-mail válido."],
  },
  formError:
    "Não foi possível validar o envio. Verifique os campos e tente de novo.",
} satisfies ContactActionState;

function fieldValue(container: HTMLElement, field: string) {
  const byId = container.querySelector(`#contato-campo-${field}`);
  if (
    byId instanceof HTMLInputElement ||
    byId instanceof HTMLSelectElement ||
    byId instanceof HTMLTextAreaElement
  ) {
    return byId.value;
  }

  const named = container.querySelector(`[name="${field}"]`);
  if (
    named instanceof HTMLInputElement ||
    named instanceof HTMLSelectElement ||
    named instanceof HTMLTextAreaElement
  ) {
    return named.value;
  }

  return "";
}

function expectPreservedValues(container: HTMLElement) {
  expect(fieldValue(container, "name")).toBe(filledValues.name);
  expect(fieldValue(container, "company")).toBe(filledValues.company);
  expect(fieldValue(container, "email")).toBe(filledValues.email);
  expect(fieldValue(container, "phone")).toBe(filledValues.phone);
  expect(fieldValue(container, "need")).toBe(filledValues.need);
  expect(fieldValue(container, "message")).toBe(filledValues.message);
}

function expectEmptyValues(container: HTMLElement) {
  expect(fieldValue(container, "name")).toBe("");
  expect(fieldValue(container, "company")).toBe("");
  expect(fieldValue(container, "email")).toBe("");
  expect(fieldValue(container, "phone")).toBe("");
  expect(fieldValue(container, "need")).toBe("");
  expect(fieldValue(container, "message")).toBe("");
}

function setValidFormValues(container: HTMLElement) {
  fireEvent.change(container.querySelector("#contato-campo-name")!, {
    target: { value: filledValues.name },
  });
  fireEvent.change(container.querySelector("#contato-campo-company")!, {
    target: { value: filledValues.company },
  });
  fireEvent.change(container.querySelector("#contato-campo-email")!, {
    target: { value: filledValues.email },
  });
  fireEvent.change(container.querySelector("#contato-campo-phone")!, {
    target: { value: filledValues.phone },
  });
  fireEvent.change(container.querySelector("#contato-campo-need")!, {
    target: { value: filledValues.need },
  });
  fireEvent.change(container.querySelector("#contato-campo-message")!, {
    target: { value: filledValues.message },
  });
}

describe("ContactForm", () => {
  it("associa labels, autocomplete e dicas sem checkbox de marketing", () => {
    const { container, queryByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );
    const form = container.querySelector("form");

    expect(form?.getAttribute("aria-labelledby")).toBe("formulario-titulo");
    expect(form?.hasAttribute("method")).toBe(false);
    expect(form?.hasAttribute("encType")).toBe(false);
    expect(container.querySelector("select")?.getAttribute("name")).toBe(
      "need",
    );
    expect(form?.getAttribute("action") ?? "").not.toMatch(
      /[?&](name|email|phone|company|message)=/,
    );
    expect(
      container
        .querySelector("#contato-campo-name")
        ?.getAttribute("autocomplete"),
    ).toBe("name");
    expect(
      container
        .querySelector("#contato-campo-company")
        ?.getAttribute("autocomplete"),
    ).toBe("organization");
    expect(
      container
        .querySelector("#contato-campo-email")
        ?.getAttribute("autocomplete"),
    ).toBe("email");
    expect(
      container.querySelector("#contato-campo-name")?.className,
    ).not.toContain("bg-foreground/[0.06]");
    expect(container.querySelector("#contato-campo-need")?.tagName).toBe(
      "SELECT",
    );
    expect(
      container
        .querySelector("#contato-campo-phone")
        ?.getAttribute("autocomplete"),
    ).toBe("tel");
    expect(
      container.querySelector("#contato-campo-phone")?.hasAttribute("required"),
    ).toBe(false);
    expect(
      container
        .querySelector("#contato-campo-message")
        ?.getAttribute("aria-describedby"),
    ).toContain("contato-dica-message");
    expect(
      container
        .querySelector("#contato-campo-name")
        ?.getAttribute("aria-invalid"),
    ).toBeNull();
    expect(queryByRole("checkbox")).toBeNull();
    expect(container.querySelector('a[href="/privacidade"]')).toBeNull();
    expect(container.querySelector('a[href="/cookies"]')).toBeNull();
    expect(
      container
        .querySelector('input[name="companyWebsite"]')
        ?.getAttribute("tabindex"),
    ).toBe("-1");
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("type"),
    ).toBe("hidden");
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(defaultAttemptId);
  });

  it("não guarda campos em variável mutável de escopo de módulo", () => {
    const formSource = readFileSync(
      path.join(process.cwd(), "src/components/contact/contact-form.tsx"),
      "utf8",
    );

    expect(formSource).not.toMatch(/\blet\s+\w*(draft|memory|values|form)\b/i);
    expect(formSource).not.toMatch(/islandMemory|rememberIslandValues/);
    expect(formSource).not.toMatch(
      /localStorage|sessionStorage|document\.cookie/,
    );
    expect(formSource).not.toMatch(/from ["']resend["']/);
    expect(formSource).not.toMatch(
      /RESEND_API_KEY|contact-resend|contact-provider|contact-schema/,
    );
  });

  it("marca aria-invalid, foca o resumo e preserva os valores depois da validação", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue(validationState);

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        container
          .querySelector("#contato-campo-name")
          ?.getAttribute("aria-invalid"),
      ).toBe("true");
    });

    expect(
      container
        .querySelector("#contato-campo-email")
        ?.getAttribute("aria-invalid"),
    ).toBe("true");
    expect(
      container
        .querySelector("#contato-campo-company")
        ?.getAttribute("aria-invalid"),
    ).toBeNull();
    await waitFor(() => {
      expect(document.activeElement).toBe(
        container.querySelector("#contato-form-erros"),
      );
    });
    expect(
      container
        .querySelector("#contato-campo-name")
        ?.getAttribute("aria-describedby"),
    ).toContain("contato-erro-name");
    expectPreservedValues(container);
    expect(JSON.stringify(validationState)).not.toMatch(
      /Maria Santos|maria@empresa|77988887777|Empresa Exemplo/,
    );

    await user.type(container.querySelector("#contato-campo-name")!, " Silva");
    expect(fieldValue(container, "name")).toBe(`${filledValues.name} Silva`);
  });

  it("preserva os valores em unavailable na mesma instância e descarta no remount", async () => {
    const user = userEvent.setup();
    const { container, getByRole, unmount } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        getByRole("heading", { name: contact.form.unavailableTitle }),
      ).toBeTruthy();
    });
    expectPreservedValues(container);
    await waitFor(() => {
      expect(document.activeElement).toBe(
        container.querySelector("#contato-form-status"),
      );
    });

    unmount();
    const remounted = render(
      <ContactForm startedAt="1800000000000" attemptId={remountAttemptId} />,
    );
    expectEmptyValues(remounted.container);
  });

  it("preserva os valores em blocked na mesma instância", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue({ status: "blocked" });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        getByRole("heading", { name: contact.form.blockedTitle }),
      ).toBeTruthy();
    });
    expectPreservedValues(container);
  });

  it("preserva os valores quando a Action mapeia exceção para unavailable", async () => {
    const user = userEvent.setup();
    submitContactAction.mockImplementation(async () => {
      try {
        throw new Error("falha interna");
      } catch {
        return { status: "unavailable" };
      }
    });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        getByRole("heading", { name: contact.form.unavailableTitle }),
      ).toBeTruthy();
    });
    expectPreservedValues(container);
  });

  it("limpa o formulário e instala nextAttemptId somente depois de sucesso real", async () => {
    const user = userEvent.setup();
    submitContactAction.mockImplementation(async () => ({
      status: "success",
      submissionId: "fake_opaque",
      nextAttemptId: remountAttemptId,
    }));

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        container.querySelector("[data-contact-success-toast]"),
      ).toBeTruthy();
    });
    expect(
      getByRole("status", { name: contact.form.successTitle }),
    ).toBeTruthy();
    expect(document.activeElement).not.toBe(
      container.querySelector("[data-contact-success-toast]"),
    );

    const toast = container.querySelector("[data-contact-success-toast]");
    const submit = getByRole("button", { name: contact.form.submitLabel });
    expect(toast).toBeTruthy();
    expect(
      Boolean(
        toast!.compareDocumentPosition(submit) &
        Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    expect(
      container.querySelector("[data-contact-success-inline]"),
    ).toBeTruthy();

    expectEmptyValues(container);
    expect(container.textContent).not.toContain("fake_opaque");
    expect(container.textContent).not.toContain(filledValues.email);
    expect(container.textContent).not.toContain(remountAttemptId);
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(remountAttemptId);
    expect(remountAttemptId).not.toBe(defaultAttemptId);
  });

  it("permite fechar o toast de sucesso pelo teclado sem limpar o próximo attemptId", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue({
      status: "success",
      submissionId: "fake_opaque",
      nextAttemptId: remountAttemptId,
    });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        getByRole("button", { name: contact.form.successCloseLabel }),
      ).toBeTruthy();
    });

    await user.click(
      getByRole("button", { name: contact.form.successCloseLabel }),
    );

    expect(container.querySelector("[data-contact-success-toast]")).toBeNull();
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(remountAttemptId);
  });

  it("mantém o toast de sucesso até o fechamento explícito", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue({
      status: "success",
      submissionId: "fake_opaque",
      nextAttemptId: remountAttemptId,
    });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        container.querySelector("[data-contact-success-toast]"),
      ).toBeTruthy();
    });

    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });
    expect(
      container.querySelector("[data-contact-success-toast]"),
    ).toBeTruthy();
    expect(
      getByRole("button", { name: contact.form.successCloseLabel }),
    ).toBeTruthy();
  });

  it("permite segundo lead na mesma montagem com chave diferente após sucesso", async () => {
    const user = userEvent.setup();
    const thirdAttemptId = "7c9e6679-7425-40de-944b-e07fc1f90ae7";
    const seenAttemptIds: string[] = [];

    submitContactAction.mockImplementation(async (_prev, formData) => {
      const current = String(formData.get("attemptId") ?? "");
      seenAttemptIds.push(current);

      if (current === defaultAttemptId) {
        return {
          status: "success",
          submissionId: "opaque_1",
          nextAttemptId: remountAttemptId,
        };
      }

      return {
        status: "success",
        submissionId: "opaque_2",
        nextAttemptId: thirdAttemptId,
      };
    });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        container
          .querySelector('input[name="attemptId"]')
          ?.getAttribute("value"),
      ).toBe(remountAttemptId);
    });
    await waitFor(() => {
      expect(
        getByRole("button", { name: contact.form.submitLabel }).getAttribute(
          "aria-busy",
        ),
      ).not.toBe("true");
    });

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(submitContactAction).toHaveBeenCalledTimes(2);
    });
    await waitFor(() => {
      expect(
        container
          .querySelector('input[name="attemptId"]')
          ?.getAttribute("value"),
      ).toBe(thirdAttemptId);
    });

    expect(seenAttemptIds).toEqual([defaultAttemptId, remountAttemptId]);
    expectEmptyValues(container);
  });

  it("conserva attemptId em unavailable e validation", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValueOnce({ status: "unavailable" });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        getByRole("heading", { name: contact.form.unavailableTitle }),
      ).toBeTruthy();
    });
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(defaultAttemptId);
    expectPreservedValues(container);

    submitContactAction.mockResolvedValueOnce(validationState);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(container.querySelector("#contato-form-erros")).toBeTruthy();
    });
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(defaultAttemptId);
  });

  it("não reverte nextAttemptId para A quando o React dispara reset", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue({
      status: "success",
      submissionId: "fake_opaque",
      nextAttemptId: remountAttemptId,
    });

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    await user.click(getByRole("button", { name: contact.form.submitLabel }));

    await waitFor(() => {
      expect(
        container
          .querySelector('input[name="attemptId"]')
          ?.getAttribute("value"),
      ).toBe(remountAttemptId);
    });

    fireEvent.reset(container.querySelector("form")!);

    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(remountAttemptId);
    expectEmptyValues(container);
  });

  it("mantém rascunhos independentes entre duas instâncias", () => {
    const first = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );
    const second = render(
      <ContactForm startedAt="1800000000000" attemptId={remountAttemptId} />,
    );

    setValidFormValues(first.container);

    expectPreservedValues(first.container);
    expectEmptyValues(second.container);
  });

  it("bloqueia reenvio durante pending sem desabilitar o foco do botão", async () => {
    const user = userEvent.setup();
    let resolveAction!: (value: ContactActionState) => void;
    submitContactAction.mockImplementation(
      () =>
        new Promise<ContactActionState>((resolve) => {
          resolveAction = resolve;
        }),
    );

    const { container, getByRole } = render(
      <ContactForm startedAt="1700000000000" attemptId={defaultAttemptId} />,
    );

    setValidFormValues(container);
    const form = container.querySelector("form")!;
    const submit = getByRole("button", { name: contact.form.submitLabel });

    fireEvent.submit(form);
    fireEvent.submit(form);
    fireEvent.click(submit);
    fireEvent.keyDown(submit, { key: "Enter" });
    fireEvent.keyDown(submit, { key: " " });

    await waitFor(() => {
      expect(
        getByRole("button", { name: contact.form.pendingLabel }),
      ).toBeTruthy();
    });

    const pendingButton = getByRole("button", {
      name: contact.form.pendingLabel,
    });
    expect(pendingButton.getAttribute("aria-busy")).toBe("true");
    expect(pendingButton.getAttribute("aria-disabled")).toBe("true");
    expect(pendingButton.hasAttribute("disabled")).toBe(false);
    pendingButton.focus();
    expect(document.activeElement).toBe(pendingButton);
    expect(submitContactAction).toHaveBeenCalledTimes(1);

    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    await user.click(pendingButton);
    expect(submitContactAction).toHaveBeenCalledTimes(1);

    resolveAction({ status: "unavailable" });

    await waitFor(() => {
      expect(
        getByRole("heading", { name: contact.form.unavailableTitle }),
      ).toBeTruthy();
    });
    expectPreservedValues(container);
    await waitFor(() => {
      expect(document.activeElement).toBe(
        container.querySelector("#contato-form-status"),
      );
    });
  });
});

const compactProps = {
  mode: "compact" as const,
  submitLabel: "Enviar contexto",
  labelledBy: "diagnostico-titulo",
  fallback: {
    label: "Abrir o formulário de contato",
    href: "/contato",
  },
};

describe("ContactForm compact", () => {
  it("omite telefone e notice, e só cria tokens depois da hidratação", async () => {
    const { renderToStaticMarkup } = await import("react-dom/server");
    const html = renderToStaticMarkup(<ContactForm {...compactProps} />);

    expect(html).not.toContain("Telefone ou WhatsApp");
    expect(html).not.toContain(contact.form.notice);
    expect(html).not.toContain(contact.form.dataUse);
    expect(html).toContain("sr-only");
    expect(html).toContain('name="attemptId" value=""');
    expect(html).toContain('name="startedAt" value=""');
    expect(html).toContain("disabled");
    expect(html).toContain('href="/contato"');
    expect(html).toContain(compactProps.fallback.label);
    expect(html).toContain("[@media(scripting:none)]:hidden");
    expect(html).toContain("[@media(scripting:enabled)]:hidden");

    const { container, getByRole } = render(<ContactForm {...compactProps} />);

    expect(container.querySelector("#contato-campo-phone")).toBeNull();
    expect(container.querySelector("#contato-campo-name")?.className).toContain(
      "bg-foreground/[0.06]",
    );
    expect(
      container.querySelector("#contato-campo-message")?.className,
    ).toContain("bg-foreground/[0.06]");
    expect(container.querySelector("#contato-campo-need")?.className).toContain(
      "bg-foreground/[0.06]",
    );
    expect(container.textContent).not.toContain(contact.form.notice);
    expect(container.textContent).not.toContain(contact.form.dataUse);
    expect(
      container.querySelector("#contato-dica-message")?.className,
    ).toContain("sr-only");
    expect(
      container.querySelector(
        "[data-compact-row='identity'] #contato-campo-name",
      ),
    ).toBeTruthy();
    expect(
      container.querySelector(
        "[data-compact-row='identity'] #contato-campo-email",
      ),
    ).toBeTruthy();
    expect(
      container.querySelector(
        "[data-compact-row='organization'] #contato-campo-company",
      ),
    ).toBeTruthy();
    expect(
      container.querySelector(
        "[data-compact-row='organization'] #contato-campo-need",
      ),
    ).toBeTruthy();
    expect(
      container.querySelector(
        "[data-compact-row='message'] #contato-campo-message",
      ),
    ).toBeTruthy();
    const nativeNeed = container.querySelector("select");
    expect(nativeNeed?.getAttribute("aria-hidden")).toBe("true");
    expect(nativeNeed?.getAttribute("name")).toBe("need");
    expect(container.querySelectorAll('[name="need"]')).toHaveLength(1);
    expect(
      getByRole("combobox", { name: contact.form.fields.need.label }),
    ).toBeTruthy();
    expect(
      getByRole("button", { name: compactProps.submitLabel }).className,
    ).toContain("bg-primary");
    expect(
      getByRole("button", { name: compactProps.submitLabel }).className,
    ).toContain("lg:w-auto");
    expect(
      getByRole("button", { name: compactProps.submitLabel }).className,
    ).toContain("lg:self-start");
    expect(
      container.querySelector("form")?.getAttribute("aria-labelledby"),
    ).toBe("diagnostico-titulo");
    expect(
      getByRole("link", { name: compactProps.fallback.label }).getAttribute(
        "href",
      ),
    ).toBe("/contato");

    await waitFor(() => {
      const attemptId = container
        .querySelector('input[name="attemptId"]')
        ?.getAttribute("value");
      const startedAt = container
        .querySelector('input[name="startedAt"]')
        ?.getAttribute("value");

      expect(attemptId).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
      expect(startedAt).toMatch(/^[0-9]{10,16}$/);
      expect(Number(startedAt)).toBeGreaterThan(0);
    });

    expect(
      getByRole("button", { name: compactProps.submitLabel }).hasAttribute(
        "disabled",
      ),
    ).toBe(false);
  });

  it("usa a mesma Server Action depois que os tokens existem", async () => {
    submitContactAction.mockResolvedValue({
      status: "validation",
      fieldErrors: {},
      formError: contact.form.errorSummaryTitle,
    });
    const { container } = render(<ContactForm {...compactProps} />);

    await waitFor(() => {
      expect(
        container
          .querySelector('input[name="attemptId"]')
          ?.getAttribute("value"),
      ).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(submitContactAction).toHaveBeenCalled();
    });
    expect(submitContactAction.mock.calls[0]?.[0]).toEqual({ status: "idle" });
  });

  it("preserva valores, foca o resumo e limpa só depois do sucesso", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue(validationState);

    const { container, getByRole } = render(<ContactForm {...compactProps} />);

    await waitFor(() => {
      expect(
        getByRole("button", { name: compactProps.submitLabel }).hasAttribute(
          "disabled",
        ),
      ).toBe(false);
    });

    fireEvent.change(container.querySelector("#contato-campo-name")!, {
      target: { value: filledValues.name },
    });
    fireEvent.change(container.querySelector("#contato-campo-company")!, {
      target: { value: filledValues.company },
    });
    fireEvent.change(container.querySelector("#contato-campo-email")!, {
      target: { value: filledValues.email },
    });
    const needTrigger = getByRole("combobox", {
      name: contact.form.fields.need.label,
    });
    needTrigger.focus();
    await user.keyboard("{Enter}{Enter}");
    expect(fieldValue(container, "need")).toBe(filledValues.need);
    fireEvent.change(container.querySelector("#contato-campo-message")!, {
      target: { value: filledValues.message },
    });

    await user.click(getByRole("button", { name: compactProps.submitLabel }));

    await waitFor(() => {
      expect(document.activeElement).toBe(
        container.querySelector("#contato-form-erros"),
      );
    });
    expect(fieldValue(container, "name")).toBe(filledValues.name);
    expect(fieldValue(container, "email")).toBe(filledValues.email);
    expect(fieldValue(container, "need")).toBe(filledValues.need);
    expect(
      container.querySelector("#contato-form-erros")?.innerHTML,
    ).not.toContain("text-error");
    expect(container.querySelector("#contato-campo-phone")).toBeNull();

    submitContactAction.mockResolvedValue({ status: "blocked" });
    await user.click(getByRole("button", { name: compactProps.submitLabel }));
    await waitFor(() => {
      expect(document.activeElement).toBe(
        container.querySelector("#contato-form-status"),
      );
    });
    expect(fieldValue(container, "company")).toBe(filledValues.company);

    submitContactAction.mockResolvedValue({
      status: "success",
      submissionId: "fake_opaque",
      nextAttemptId: remountAttemptId,
    });
    await user.click(getByRole("button", { name: compactProps.submitLabel }));

    await waitFor(() => {
      expect(fieldValue(container, "name")).toBe("");
    });
    expect(fieldValue(container, "message")).toBe("");
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe(remountAttemptId);
  });

  it("não usa estado mutável de módulo nem storage", () => {
    const formSource = readFileSync(
      path.join(process.cwd(), "src/components/contact/contact-form.tsx"),
      "utf8",
    );

    expect(formSource).toMatch(/useEffect\(/);
    expect(formSource).toMatch(/createContactAttemptId\(/);
    expect(formSource).toMatch(/if \(!tokensReady/);
    expect(formSource).not.toMatch(/^let\s+/m);
    expect(formSource).not.toMatch(
      /localStorage|sessionStorage|document\.cookie/,
    );
    expect(formSource).toMatch(/submitContactAction/);
    expect(formSource).toMatch(/action=\{formAction\}/);
    expect(formSource).not.toMatch(/\smethod=/);
    expect(formSource).not.toMatch(/\sencType=/);
  });

  it("seleciona o tipo de necessidade pelo teclado e envia um único need", async () => {
    const user = userEvent.setup();
    submitContactAction.mockResolvedValue({
      status: "validation",
      fieldErrors: {},
      formError: contact.form.errorSummaryTitle,
    });
    const { container, getByRole } = render(<ContactForm {...compactProps} />);

    await waitFor(() => {
      expect(
        getByRole("button", { name: compactProps.submitLabel }).hasAttribute(
          "disabled",
        ),
      ).toBe(false);
    });

    const trigger = getByRole("combobox", {
      name: contact.form.fields.need.label,
    });
    trigger.focus();
    await user.keyboard("{Enter}");
    const listbox = screen.getByRole("listbox");
    expect(listbox.querySelectorAll("[role='option']")).toHaveLength(
      contactNeedOptions.length,
    );
    expect(listbox.className).toContain("bg-background");
    expect(listbox.className).not.toMatch(/blue|2563eb/i);
    await user.keyboard("{ArrowDown}{ArrowUp}");
    expect(document.querySelector("[data-highlighted]")?.className).toContain(
      "bg-primary",
    );
    await user.keyboard("{Enter}");
    expect(fieldValue(container, "need")).toBe(contactNeedOptions[0]!.kind);
    expect(document.activeElement).toBe(trigger);

    await user.keyboard(" ");
    expect(
      document.querySelector("[data-state='checked']")?.className,
    ).toContain("font-semibold");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(container.querySelectorAll('select[name="need"]')).toHaveLength(1);

    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => {
      expect(submitContactAction).toHaveBeenCalled();
    });
    const formData = submitContactAction.mock.calls[0]?.[1] as FormData;
    expect(formData.getAll("need")).toEqual([contactNeedOptions[0]!.kind]);
  });
});
