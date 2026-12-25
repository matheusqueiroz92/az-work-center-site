/** @vitest-environment jsdom */

import { readFileSync } from "node:fs";
import path from "node:path";

import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SolutionsMiniBriefForm } from "@/app/(marketing)/solucoes/solutions-mini-brief-form";
import { contact } from "@/content/contact";
import { solutionsIndex } from "@/content/solutions-index";
import {
  contactAttemptField,
  contactHoneypotField,
  contactSourceField,
} from "@/lib/contact-fields";
import type { ContactActionState } from "@/lib/contact-action-state";

const { submitSolutionsBriefAction } = vi.hoisted(() => ({
  submitSolutionsBriefAction: vi.fn(),
}));

vi.mock("@/app/(marketing)/contato/actions", () => ({
  submitSolutionsBriefAction,
}));

const brief = solutionsIndex.close.next;
const context =
  "O estoque e os pedidos ainda não conversam entre si no dia a dia.";

function fill(container: HTMLElement) {
  fireEvent.change(container.querySelector("input[name='name']")!, {
    target: { value: "Lia Souza" },
  });
  fireEvent.change(container.querySelector("input[name='email']")!, {
    target: { value: "lia@empresa.com" },
  });
  fireEvent.change(container.querySelector("textarea[name='message']")!, {
    target: { value: context },
  });
}

describe("SolutionsMiniBriefForm", () => {
  afterEach(() => {
    cleanup();
    submitSolutionsBriefAction.mockReset();
  });

  it("associa labels e tipos sem aviso de dados nem origem no cliente", () => {
    const { container, getByLabelText, getByRole } = render(
      <SolutionsMiniBriefForm labelledBy="solucoes-fechamento-formulario" />,
    );
    const source = readFileSync(
      path.join(
        process.cwd(),
        "src/app/(marketing)/solucoes/solutions-mini-brief-form.tsx",
      ),
      "utf8",
    );

    expect(
      container.querySelector("form")?.getAttribute("aria-labelledby"),
    ).toBe("solucoes-fechamento-formulario");
    expect(
      getByLabelText(brief.fields.name.label).getAttribute("autocomplete"),
    ).toBe("name");
    expect(
      getByLabelText(brief.fields.name.label).getAttribute("placeholder"),
    ).toBe("Como chamar você?");
    expect(getByLabelText(brief.fields.email.label).getAttribute("type")).toBe(
      "email",
    );
    expect(
      getByLabelText(brief.fields.email.label).getAttribute("autocomplete"),
    ).toBe("email");
    expect(getByLabelText(brief.fields.message.label).tagName).toBe("TEXTAREA");
    expect(container.textContent).not.toContain(contact.form.dataUse);
    expect(container.querySelector("a")).toBeNull();
    expect(container.querySelector("input[name='company']")).toBeNull();
    expect(container.querySelector("input[name='phone']")).toBeNull();
    expect(container.querySelector("[name='need']")).toBeNull();
    expect(
      container.querySelector(`input[name='${contactHoneypotField}']`),
    ).toBeTruthy();
    expect(
      container.querySelector(`input[name='${contactSourceField}']`),
    ).toBeNull();
    expect(
      getByLabelText(brief.fields.message.label).getAttribute("rows"),
    ).toBe("3");
    expect(source).not.toMatch(/analytics|gtag|plausible|posthog/i);
    expect(getByRole("button", { name: brief.submitLabel })).toBeTruthy();
  });

  it("envia só nome, e-mail e contexto, com a origem validada no servidor", async () => {
    const user = userEvent.setup();
    submitSolutionsBriefAction.mockImplementation(async (_prev, formData) => {
      expect(formData.get("name")).toBe("Lia Souza");
      expect(formData.get("email")).toBe("lia@empresa.com");
      expect(formData.get("message")).toBe(context);
      expect(formData.get(contactSourceField)).toBeNull();
      expect(formData.get("company")).toBeNull();
      expect(formData.get("need")).toBeNull();
      expect(String(formData.get(contactAttemptField))).toMatch(
        /^[0-9a-f-]{36}$/i,
      );
      return {
        status: "success",
        submissionId: "brief_ok",
        nextAttemptId: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      } satisfies ContactActionState;
    });

    const { container, getByRole } = render(
      <SolutionsMiniBriefForm labelledBy="solucoes-fechamento-formulario" />,
    );

    fill(container);
    await user.click(getByRole("button", { name: brief.submitLabel }));

    await waitFor(() => {
      expect(container.textContent).toContain(brief.successTitle);
      expect(container.textContent).toContain(brief.successText);
    });
    expect(
      (container.querySelector("input[name='name']") as HTMLInputElement).value,
    ).toBe("");
    expect(
      (container.querySelector("input[name='email']") as HTMLInputElement)
        .value,
    ).toBe("");
    expect(
      (
        container.querySelector(
          "textarea[name='message']",
        ) as HTMLTextAreaElement
      ).value,
    ).toBe("");
    expect(container.textContent).not.toContain("lia@empresa.com");
    expect(submitSolutionsBriefAction).toHaveBeenCalledTimes(1);
  });

  it("mostra erros do servidor e conserva o que foi digitado", async () => {
    const user = userEvent.setup();
    submitSolutionsBriefAction.mockResolvedValue({
      status: "validation",
      fieldErrors: {
        name: ["Informe o nome com 2 a 80 caracteres."],
        email: ["Informe um e-mail válido."],
        message: ["Descreva o contexto com 20 a 2.000 caracteres."],
      },
      formError:
        "Não foi possível validar o envio. Verifique os campos e tente de novo.",
    } satisfies ContactActionState);

    const { container, getByRole, getByLabelText } = render(
      <SolutionsMiniBriefForm labelledBy="solucoes-fechamento-formulario" />,
    );

    fill(container);
    await user.click(getByRole("button", { name: brief.submitLabel }));

    await waitFor(() => {
      expect(getByRole("alert").textContent).toContain(
        "Informe um e-mail válido.",
      );
    });
    expect(
      getByLabelText(brief.fields.name.label).getAttribute("aria-invalid"),
    ).toBe("true");
    expect(
      getByLabelText(brief.fields.email.label).getAttribute("aria-describedby"),
    ).toBe("fechamento-erro-email");
    expect(
      (getByLabelText(brief.fields.message.label) as HTMLTextAreaElement).value,
    ).toBe(context);
  });

  it("anuncia falha geral e não apaga os campos", async () => {
    const user = userEvent.setup();
    submitSolutionsBriefAction.mockResolvedValue({ status: "unavailable" });

    const { container, getByRole, getByLabelText } = render(
      <SolutionsMiniBriefForm labelledBy="solucoes-fechamento-formulario" />,
    );

    fill(container);
    await user.click(getByRole("button", { name: brief.submitLabel }));

    await waitFor(() => {
      expect(getByRole("alert").textContent).toContain(brief.errorText);
    });
    expect(
      (getByLabelText(brief.fields.email.label) as HTMLInputElement).value,
    ).toContain("lia@empresa.com");
  });

  it("impede um segundo envio enquanto o primeiro está pendente", async () => {
    const user = userEvent.setup();
    let release: (() => void) | undefined;
    submitSolutionsBriefAction.mockImplementation(
      () =>
        new Promise((resolve) => {
          release = () =>
            resolve({
              status: "success",
              submissionId: "brief_pending",
              nextAttemptId: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
            });
        }),
    );

    const { container, getByRole } = render(
      <SolutionsMiniBriefForm labelledBy="solucoes-fechamento-formulario" />,
    );

    fill(container);
    const button = getByRole("button", { name: brief.submitLabel });
    await user.click(button);
    await user.click(button);

    expect(submitSolutionsBriefAction).toHaveBeenCalledTimes(1);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.textContent).toContain(brief.pendingLabel);
    release?.();
    await waitFor(() => {
      expect(container.textContent).toContain(brief.successTitle);
    });
  });
});
