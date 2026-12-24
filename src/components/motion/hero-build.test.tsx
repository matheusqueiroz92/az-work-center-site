/** @vitest-environment jsdom */

import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HeroBuild } from "@/components/motion/hero-build";
import { heroBuildLoadLimit } from "@/components/motion/hero-build-runtime";
import { howWeWork } from "@/content/how-we-work";

const sheet = howWeWork.heroArt.build;
let enterViewport: () => void;

function setup({ motion = true, decode = () => Promise.resolve() } = {}) {
  vi.stubGlobal("matchMedia", () => ({ matches: motion }));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        enterViewport = () => callback([{ isIntersecting: true }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  HTMLImageElement.prototype.decode = decode;

  const { container, unmount } = render(
    <div data-hero-build="idle">
      <HeroBuild sheet={sheet} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" style={{ opacity: 0 }} />
    </div>,
  );
  const art = container.firstElementChild as HTMLElement;

  return { art, unmount, state: () => art.dataset.heroBuild };
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(HTMLImageElement.prototype, "decode");
});

describe("montagem da abertura", () => {
  it("descreve quatro degraus e um bloco para cada um", () => {
    for (const kind of ["step", "block"] as const) {
      const steps = sheet.parts.filter((part) => part.kind === kind);

      expect(steps.map((part) => part.step)).toEqual([0, 1, 2, 3]);
    }
  });

  it("toca só quando as peças carregaram e a arte está na tela", async () => {
    const { art, state } = setup();

    expect(state()).toBe("waiting");
    await vi.advanceTimersByTimeAsync(0);
    expect(state()).toBe("waiting");
    enterViewport();
    expect(state()).toBe("play");
    expect(art.style.getPropertyValue("--hero-build-sheet")).toContain(
      sheet.src,
    );
    await vi.advanceTimersByTimeAsync(heroBuildLoadLimit * 2);
    expect(state()).toBe("play");
  });

  it("mostra a ilustração parada com movimento reduzido", () => {
    expect(setup({ motion: false }).state()).toBe("done");
  });

  it("mostra a ilustração parada se as peças falham ou demoram", async () => {
    const failed = setup({ decode: () => Promise.reject(new Error("falha")) });
    await vi.advanceTimersByTimeAsync(0);
    expect(failed.state()).toBe("done");
    failed.unmount();

    const slow = setup({ decode: () => new Promise<void>(() => {}) });
    await vi.advanceTimersByTimeAsync(heroBuildLoadLimit);
    expect(slow.state()).toBe("done");
  });
});
