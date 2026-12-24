export const heroBuildMotionQuery = "(prefers-reduced-motion: no-preference)";
export const heroBuildLoadLimit = 3000;

/* A montagem toca uma vez, quando a arte aparece na tela e as peças já
   carregaram. Em qualquer falha, a ilustração pronta aparece parada. */
export function bindHeroBuild(art: HTMLElement, src: string) {
  const finish = () => {
    art.dataset.heroBuild = "done";
  };

  const picture = art.querySelector("img");
  const alreadyVisible =
    picture !== null && Number(getComputedStyle(picture).opacity) > 0;

  if (
    !window.matchMedia?.(heroBuildMotionQuery).matches ||
    !("IntersectionObserver" in window) ||
    alreadyVisible
  ) {
    finish();
    return;
  }

  let active = true;
  let observer: IntersectionObserver | undefined;
  art.dataset.heroBuild = "waiting";

  const limit = window.setTimeout(() => {
    active = false;
    finish();
  }, heroBuildLoadLimit);

  const sheet = new Image();
  sheet.src = src;
  sheet
    .decode()
    .then(() => {
      if (!active) {
        return;
      }

      window.clearTimeout(limit);
      art.style.setProperty("--hero-build-sheet", `url("${src}")`);
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            art.dataset.heroBuild = "play";
          }
        },
        { threshold: 0.3 },
      );
      observer.observe(art);
    })
    .catch(() => {
      if (active) {
        window.clearTimeout(limit);
        finish();
      }
    });

  return () => {
    active = false;
    window.clearTimeout(limit);
    observer?.disconnect();
    art.dataset.heroBuild = "idle";
  };
}
