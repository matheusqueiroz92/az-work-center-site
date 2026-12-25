// @vitest-environment jsdom

import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WhatsappButton } from "@/components/layout/whatsapp-button";

vi.mock("next/navigation", () => ({ usePathname: () => "/contato" }));

describe("WhatsappButton", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("abre a conversa com o número da empresa em nova aba", () => {
    render(<WhatsappButton />);

    const link = screen.getByRole("link", { name: /whatsapp/i });
    const url = new URL(link.getAttribute("href")!);

    expect(url.origin + url.pathname).toBe("https://wa.me/5577981257722");
    expect(url.searchParams.get("text")).toBeTruthy();
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("sai da tela enquanto o formulário está visível", () => {
    let notify: IntersectionObserverCallback = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          notify = callback;
        }
        observe() {}
        disconnect() {}
      },
    );

    const { container } = render(
      <>
        <main>
          <form />
        </main>
        <WhatsappButton />
      </>,
    );
    const target = container.querySelector("form")!;
    const button = container.querySelector("[data-whatsapp-button]")!;
    const send = (isIntersecting: boolean) =>
      act(() =>
        notify(
          [{ target, isIntersecting } as unknown as IntersectionObserverEntry],
          {} as IntersectionObserver,
        ),
      );

    send(true);
    expect(button.hasAttribute("data-hidden")).toBe(true);

    send(false);
    expect(button.hasAttribute("data-hidden")).toBe(false);
  });
});
