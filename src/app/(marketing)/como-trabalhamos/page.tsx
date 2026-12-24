import {
  Agreements,
  ContractOptions,
  ProjectPath,
} from "@/app/(marketing)/como-trabalhamos/how-we-work-sections";
import { SolutionHero } from "@/app/(marketing)/solucoes/_compositions/solution-hero";
import { ContextualCta } from "@/components/internal/contextual-cta";
import { FaqBlock } from "@/components/internal/faq-block";
import { howWeWork } from "@/content/how-we-work";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/como-trabalhamos.css";

const ancestors = [{ label: "Início", href: "/" }] as const;

export const metadata = createPageMetadata(
  howWeWork.seo.title,
  howWeWork.seo.description,
);

export default function HowWeWorkPage() {
  return (
    <main id="conteudo" tabIndex={-1} data-header-overlay="">
      <SolutionHero
        solution={howWeWork}
        layers={howWeWork.heroArt}
        nextHref="#caminho-do-projeto"
        ancestors={ancestors}
      />
      <ProjectPath content={howWeWork.path} />
      <Agreements content={howWeWork.agreements} />
      <ContractOptions content={howWeWork.contracting} />
      <FaqBlock
        title="Perguntas frequentes comerciais"
        items={howWeWork.faqs}
        idPrefix="faq-como-trabalhamos"
        titleId="faq-como-titulo"
      />
      <ContextualCta
        title={howWeWork.cta.title}
        text={howWeWork.cta.text}
        action={howWeWork.cta.action}
        titleId="cta-como-titulo"
      />
    </main>
  );
}
