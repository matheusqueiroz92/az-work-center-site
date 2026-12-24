import { connection } from "next/server";

import { ContactOpening } from "@/app/(marketing)/contato/contact-sections";
import { ContactForm } from "@/components/contact/contact-form";
import { EditorialList } from "@/components/internal/editorial-list";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { contact } from "@/content/contact";
import { createContactAttemptId } from "@/lib/contact-fields";
import { createPageMetadata } from "@/lib/metadata";

import "@/styles/contato.css";
import "@/styles/editorial-page.css";
import "@/styles/solution-base.css";

export const metadata = createPageMetadata(
  contact.seo.title,
  contact.seo.description,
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

      <Section
        surface="dark"
        spacing="default"
        aria-labelledby="expectativa-titulo"
      >
        <Container width="editorial">
          <SectionHeading
            id="expectativa-titulo"
            as="h2"
            size="h2"
            title={contact.expectation.title}
            description={contact.expectation.text}
          />
        </Container>
      </Section>

      <Section
        surface="light"
        spacing="default"
        aria-labelledby="preparar-titulo"
      >
        <Container>
          <SectionHeading
            id="preparar-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title={contact.prepare.title}
          />
          <EditorialList className="mt-12" items={contact.prepare.items} />
        </Container>
      </Section>

      <Section
        surface="light"
        spacing="default"
        aria-labelledby="desafios-titulo"
      >
        <Container>
          <SectionHeading
            id="desafios-titulo"
            as="h2"
            size="h2"
            maxWidth="editorial"
            title={contact.challenges.title}
            description={contact.challenges.description}
          />
          <EditorialList className="mt-12" items={contact.challenges.items} />
        </Container>
      </Section>

      <Section
        surface="dark"
        spacing="narrative"
        aria-labelledby="diagnostico-titulo"
      >
        <Container width="editorial">
          <SectionHeading
            id="diagnostico-titulo"
            as="h2"
            size="h2"
            title={contact.diagnosis.title}
            description={contact.diagnosis.text}
          />
        </Container>
      </Section>
    </main>
  );
}
