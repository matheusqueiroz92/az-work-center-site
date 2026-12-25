import { LegalPage } from "@/components/legal/legal-page";
import { legalPages } from "@/content/legal";
import { createPageMetadata } from "@/lib/metadata";

const content = legalPages.cookies;

export const metadata = createPageMetadata(
  content.seo.title,
  content.seo.description,
  "/cookies",
);

export default function CookiesPage() {
  return <LegalPage content={content} />;
}
