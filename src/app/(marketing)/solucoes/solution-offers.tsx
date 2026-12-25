import Image from "next/image";

import {
  solutionOfferArt,
  solutionOfferArtSize,
} from "@/app/(marketing)/solucoes/solution-offer-art";
import { TextLink } from "@/components/ui/text-link";
import type { SolutionPage } from "@/types/content";

import "@/styles/solucoes.css";

export function SolutionOffers({
  solutions,
}: {
  solutions: readonly SolutionPage[];
}) {
  return (
    <div data-offers="">
      <div data-offers-list="">
        {solutions.map((solution) => (
          <article key={solution.slug} data-offer-article="">
            <Image
              src={solutionOfferArt[solution.slug]}
              alt=""
              {...solutionOfferArtSize}
              sizes="(min-width: 80rem) 36rem, (min-width: 48rem) 45vw, 92vw"
              data-offer-art=""
            />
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
            <ul className="border-border mt-6 mb-6 border-l pl-4">
              {solution.preview.capabilities.map((capability) => (
                <li key={capability} className="text-body text-foreground py-1">
                  {capability}
                </li>
              ))}
            </ul>
            <TextLink
              href={solution.href}
              className="min-h-touch mt-auto inline-flex items-center self-start"
            >
              {`Ver solução de ${solution.title}`}
            </TextLink>
          </article>
        ))}
      </div>
    </div>
  );
}
