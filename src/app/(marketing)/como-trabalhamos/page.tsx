import {
  Agreements,
  ContractOptions,
  ProjectPath,
} from "@/app/(marketing)/como-trabalhamos/how-we-work-sections";
import { SolutionClose } from "@/app/(marketing)/solucoes/_compositions/solution-close";
import { SolutionHero } from "@/app/(marketing)/solucoes/_compositions/solution-hero";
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
      <SolutionClose
        solution={howWeWork}
        content={howWeWork.close}
        surface="dark"
      />
    </main>
  );
}
