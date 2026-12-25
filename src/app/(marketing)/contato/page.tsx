import { connection } from "next/server";

import {
  ContactOpening,
  FirstCall,
} from "@/app/(marketing)/contato/contact-sections";
import { ContactForm } from "@/components/contact/contact-form";
import { contact } from "@/content/contact";
import { createContactAttemptId } from "@/lib/contact-fields";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/contato.css";
import "@/styles/editorial-page.css";
import "@/styles/solution-base.css";

export const metadata = createPageMetadata(
  contact.seo.title,
  contact.seo.description,
  "/contato",
);

async function readContactFormTokens() {
  await connection();
  return {
    startedAt: String(Date.now()),
    attemptId: createContactAttemptId(),
  };
}

export default async function ContactPage() {
  const { startedAt, attemptId } = await readContactFormTokens();

  return (
    <main
      id="conteudo"
      tabIndex={-1}
      data-editorial-page=""
      data-header-overlay=""
    >
      <ContactOpening
        form={<ContactForm startedAt={startedAt} attemptId={attemptId} />}
      />

      <FirstCall />
    </main>
  );
}
