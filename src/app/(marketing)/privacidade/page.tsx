import { LegalPage } from "@/components/legal/legal-page";
import { legalPages } from "@/content/legal";
import { createPageMetadata } from "@/lib/metadata";

const content = legalPages.privacy;

export const metadata = createPageMetadata(
  content.seo.title,
  content.seo.description,
  "/privacidade",
);

export default function PrivacyPage() {
  return <LegalPage content={content} />;
}
