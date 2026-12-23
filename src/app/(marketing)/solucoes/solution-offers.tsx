import { SolutionOffersStage } from "@/app/(marketing)/solucoes/solution-offers-stage";
import {
  solutionOfferArt,
  solutionOfferArtFallback,
  solutionOfferArtSize,
} from "@/app/(marketing)/solucoes/solution-offer-art";
import { TextLink } from "@/components/ui/text-link";
import type { SolutionPage } from "@/types/content";

export function SolutionOffers({
  solutions,
}: {
  solutions: readonly SolutionPage[];
}) {
  const frames = solutions.map((solution) => ({
    slug: solution.slug,
    src: solutionOfferArt[solution.slug],
  }));

  return (
    <div data-offers-layout="">
      <SolutionOffersStage frames={frames} />
      <div data-offers-list="">
        {solutions.map((solution, index) => (
          <article
            key={solution.slug}
            data-offer-article=""
            data-offer-index={index}
            {...(index === 0 ? { "data-offer-active": "" } : {})}
          >
            <figure data-offer-figure="" aria-hidden="true">
              <picture>
                <source
                  media="(max-width: 1023px)"
                  srcSet={solutionOfferArt[solution.slug]}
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
            </figure>
            <div data-offer-copy="">
              <p data-offer-numeral="">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="text-h3 text-foreground font-semibold">
                {solution.title}
              </h3>
              <p className="text-body-lg text-foreground mt-4">
                {solution.preview.indexLead}
              </p>
              {solution.preview.indexDetail ? (
                <p className="text-body text-muted-foreground mt-3">
                  {solution.preview.indexDetail}
                </p>
              ) : null}
              <ul className="mt-6">
                {solution.preview.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="text-body text-foreground border-border border-l py-2 pl-4"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
              <TextLink
                href={solution.href}
                className="min-h-touch mt-6 inline-flex items-center"
              >
                {`Ver solução de ${solution.title}`}
              </TextLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
