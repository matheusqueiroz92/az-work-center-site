"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type HeroLoopSources = {
  webm: string;
  mp4: string;
};

export const heroLoopMotionQuery = "(prefers-reduced-motion: no-preference)";

function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia?.(heroLoopMotionQuery);
  media?.addEventListener("change", onChange);

  return () => media?.removeEventListener("change", onChange);
}

function allowsLoop() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };

  return (
    window.matchMedia?.(heroLoopMotionQuery).matches === true &&
    "IntersectionObserver" in window &&
    connection?.saveData !== true
  );
}

/* O ciclo só substitui a imagem parada depois que começa a tocar. Fora da tela
   ou com a aba oculta, ele para. O botão atende quem quer pausar. */
export function HeroLoop({ sources }: { sources: HeroLoopSources }) {
  const allowed = useSyncExternalStore(
    subscribeToMotion,
    allowsLoop,
    () => false,
  );

  return allowed ? <LoopPlayer sources={sources} /> : null;
}

function LoopPlayer({ sources }: { sources: HeroLoopSources }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    let inView = false;
    const sync = () => {
      if (inView && !paused && !document.hidden) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver((entries) => {
      inView = entries.at(-1)?.isIntersecting ?? false;
      sync();
    });

    observer.observe(video);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  return (
    <div data-hero-loop={ready ? "ready" : "loading"}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setReady(true)}
      >
        <source src={sources.webm} type="video/webm" />
        <source src={sources.mp4} type="video/mp4" />
      </video>
      {ready ? (
        <button
          type="button"
          aria-label={paused ? "Reproduzir animação" : "Pausar animação"}
          onClick={() => setPaused((value) => !value)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            {paused ? (
              <path d="M5 3v10l8-5z" />
            ) : (
              <path d="M4 3h3v10H4zM9 3h3v10H9z" />
            )}
          </svg>
        </button>
      ) : null}
    </div>
  );
}
