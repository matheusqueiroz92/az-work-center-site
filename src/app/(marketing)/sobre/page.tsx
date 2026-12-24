import {
  Beliefs,
  Founders,
  History,
  Opening,
} from "@/app/(marketing)/sobre/about-sections";
import { ContextualCta } from "@/components/internal/contextual-cta";
import { about } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/solution-base.css";
import "@/styles/sobre.css";

export const metadata = createPageMetadata(
  about.seo.title,
  about.seo.description,
);

export default function AboutPage() {
  return (
    <main id="conteudo" tabIndex={-1} data-about="" data-header-overlay="">
      <Opening title={about.title} intro={about.intro} art={about.heroArt} />

      <History content={about.history} />
      <Founders content={about.foundersSection} people={about.founders} />
      <Beliefs content={about.beliefs} />

      <ContextualCta
        title={about.cta.title}
        text={about.cta.text}
        action={about.cta.action}
        titleId="cta-sobre-titulo"
      />
    </main>
  );
}
