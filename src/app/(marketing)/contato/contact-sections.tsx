import type { ReactNode } from "react";

import { ContactChannels } from "@/app/(marketing)/contato/_components/contact-channels";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { contact } from "@/content/contact";

const ancestors = [{ label: "Início", href: "/" }] as const;

/* Abertura com o formulário ao lado do título. No celular, os outros canais
   vêm depois do formulário. */
export function ContactOpening({ form }: { form: ReactNode }) {
  return (
    <Section
      data-contact-opening=""
      surface="dark"
      spacing="default"
      aria-labelledby="contato-titulo"
    >
      <Container data-solution-frame="">
        <div data-contact-opening-layout="">
          <header>
            <Breadcrumb
              items={ancestors}
              current="Contato"
              className="max-w-full"
            />
            <h1 id="contato-titulo" className="text-foreground">
              {contact.title}
            </h1>
            <p className="text-body-lg text-muted-foreground">{contact.text}</p>
          </header>

          <div
            data-contact-form=""
            data-surface="light"
            className="bg-background text-foreground @container"
          >
            <h2 id="formulario-titulo">{contact.form.title}</h2>
            <p className="text-body text-muted-foreground">
              {contact.form.text}
            </p>
            {form}
          </div>

          <ContactChannels />
        </div>
      </Container>
    </Section>
  );
}
