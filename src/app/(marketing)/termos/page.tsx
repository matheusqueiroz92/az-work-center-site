import { LegalPage } from "@/components/legal/legal-page";
import { legalPages } from "@/content/legal";
import { createPageMetadata } from "@/lib/metadata";

const content = legalPages.terms;

export const metadata = createPageMetadata(
  content.seo.title,
  content.seo.description,
  "/termos",
);

export default function TermsPage() {
  return <LegalPage content={content} />;
}
