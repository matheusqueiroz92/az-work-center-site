/** @vitest-environment jsdom */

import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { submitContactAction } from "@/app/(marketing)/contato/actions";
import { ContactForm } from "@/components/contact/contact-form";

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof import("react")>("react");

  return {
    ...actual,
    useEffect: () => {},
  };
});

vi.mock("@/app/(marketing)/contato/actions", () => ({
  submitContactAction: vi.fn(),
}));

afterEach(() => {
  cleanup();
});

describe("ContactForm compact antes dos tokens", () => {
  it("não envia enquanto os tokens ainda não existem", () => {
    const { container, getByRole } = render(
      <ContactForm
        mode="compact"
        submitLabel="Enviar contexto"
        labelledBy="diagnostico-titulo"
        fallback={{
          label: "Abrir o formulário de contato",
          href: "/contato",
        }}
      />,
    );

    fireEvent.submit(container.querySelector("form")!);

    expect(submitContactAction).not.toHaveBeenCalled();
    expect(
      getByRole("button", { name: "Enviar contexto" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(
      container.querySelector('input[name="attemptId"]')?.getAttribute("value"),
    ).toBe("");
  });
});
