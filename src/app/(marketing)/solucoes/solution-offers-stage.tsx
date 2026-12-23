"use client";

import { useEffect, useState } from "react";

import {
  solutionOfferArtFallback,
  solutionOfferArtSize,
} from "@/app/(marketing)/solucoes/solution-offer-art";

export type SolutionOfferFrame = {
  slug: string;
  src: string;
};

const readingLineRatio = 0.42;
const thresholds = Array.from({ length: 21 }, (_, index) => index / 20);

function articleIndexAtReadingLine(
  articles: readonly HTMLElement[],
): number | null {
  const line = window.innerHeight * readingLineRatio;

  for (let index = articles.length - 1; index >= 0; index -= 1) {
    const rect = articles[index]?.getBoundingClientRect();
    if (!rect) {
      continue;
    }
    if (rect.top <= line && rect.bottom > line) {
      return index;
    }
  }

  return null;
}

export function SolutionOffersStage({
  frames,
}: {
  frames: readonly SolutionOfferFrame[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const articles = [
      ...document.querySelectorAll<HTMLElement>("[data-offer-article]"),
    ];
    if (articles.length === 0) {
      return;
    }

    const syncActive = () => {
      const next = articleIndexAtReadingLine(articles);
      if (next === null) {
        return;
      }
      setActive((current) => (current === next ? current : next));
    };

    const observer = new IntersectionObserver(syncActive, {
      root: null,
      rootMargin: "-20% 0px -35% 0px",
      threshold: thresholds,
    });

    for (const article of articles) {
      observer.observe(article);
    }
    syncActive();

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const articles = document.querySelectorAll<HTMLElement>(
      "[data-offer-article]",
    );

    articles.forEach((article, index) => {
      if (index === active) {
        article.setAttribute("data-offer-active", "");
      } else {
        article.removeAttribute("data-offer-active");
      }
    });
  }, [active]);

  return (
    <div data-offers-stage="" aria-hidden="true">
      {frames.map((frame, index) => (
        <div
          key={frame.slug}
          data-offer-frame=""
          data-active={index === active ? "true" : "false"}
        >
          <picture>
            <source
              media="(min-width: 1024px)"
              srcSet={frame.src}
              width={solutionOfferArtSize.width}
              height={solutionOfferArtSize.height}
            />
            <img
              src={solutionOfferArtFallback}
              alt=""
              width={solutionOfferArtSize.width}
              height={solutionOfferArtSize.height}
              decoding="async"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </picture>
        </div>
      ))}
    </div>
  );
}
