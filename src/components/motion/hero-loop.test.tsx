/** @vitest-environment jsdom */

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HeroLoop } from "@/components/motion/hero-loop";

const sources = { webm: "/ciclo.webm", mp4: "/ciclo.mp4" };
const play = vi.fn(() => Promise.resolve());
const pause = vi.fn();
let intersect: (visible: boolean) => void;

function setup(motion = true) {
  vi.stubGlobal("matchMedia", () => ({
    matches: motion,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));

  return render(<HeroLoop sources={sources} />).container;
}

beforeEach(() => {
  play.mockClear();
  pause.mockClear();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        intersect = (visible) => callback([{ isIntersecting: visible }]);
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ciclo da abertura", () => {
  it("não baixa o vídeo com movimento reduzido", () => {
    expect(setup(false).querySelector("video")).toBeNull();
  });

  it("toca só na tela e mostra o vídeo quando ele começa", () => {
    const container = setup();
    const loop = container.querySelector("[data-hero-loop]");
    const video = container.querySelector("video");

    expect(play).not.toHaveBeenCalled();
    act(() => intersect(true));
    expect(play).toHaveBeenCalledOnce();
    expect(loop?.getAttribute("data-hero-loop")).toBe("loading");
    fireEvent.playing(video as HTMLVideoElement);
    expect(loop?.getAttribute("data-hero-loop")).toBe("ready");
    act(() => intersect(false));
    expect(pause).toHaveBeenCalled();
  });

  it("deixa a pessoa pausar e retomar", () => {
    const container = setup();
    fireEvent.playing(container.querySelector("video") as HTMLVideoElement);

    fireEvent.click(screen.getByRole("button", { name: "Pausar animação" }));
    play.mockClear();
    act(() => intersect(true));
    expect(play).not.toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole("button", { name: "Reproduzir animação" }),
    );
    act(() => intersect(true));
    expect(play).toHaveBeenCalled();
  });
});
