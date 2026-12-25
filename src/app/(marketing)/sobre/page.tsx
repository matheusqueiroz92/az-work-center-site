import {
  Beliefs,
  Closing,
  Founders,
  History,
  Opening,
} from "@/app/(marketing)/sobre/about-sections";
import { about } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/editorial-page.css";
import "@/styles/solution-base.css";
import "@/styles/sobre.css";

export const metadata = createPageMetadata(
  about.seo.title,
  about.seo.description,
  "/sobre",
);

export default function AboutPage() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      data-editorial-page=""
      data-header-overlay=""
    >
      <Opening title={about.title} intro={about.intro} art={about.heroArt} />

      <History content={about.history} />
      <Founders content={about.foundersSection} people={about.founders} />
      <Beliefs content={about.beliefs} />
      <Closing content={about.cta} />
    </main>
  );
}
