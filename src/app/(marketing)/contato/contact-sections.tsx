import Image from "next/image";
import type { ReactNode } from "react";

import { ContactChannels } from "@/app/(marketing)/contato/_components/contact-channels";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { contact } from "@/content/contact";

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
            <Eyebrow>{contact.eyebrow}</Eyebrow>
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

export function FirstCall() {
  const { firstCall } = contact;
  const { duration, prepare } = firstCall;

  return (
    <Section
      id="primeira-conversa"
      surface="light"
      spacing="default"
      aria-labelledby="primeira-conversa-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <h2 id="primeira-conversa-titulo">{firstCall.title}</h2>
          <p className="text-body-lg text-muted-foreground max-w-content">
            {firstCall.text}
          </p>
        </div>

        <div data-first-call="">
          <div data-first-call-prepare="">
            <h3 className="text-h3 font-semibold">{prepare.title}</h3>
            <ul>
              {prepare.items.map((item) => (
                <li key={item.title}>
                  <h4 className="text-body-lg font-semibold">{item.title}</h4>
                  <p className="text-body text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-body-lg">{prepare.note}</p>
          </div>

          <div data-first-call-duration="">
            <Image
              {...firstCall.image}
              alt=""
              sizes="(min-width: 54rem) 26rem, 80vw"
            />
            <h3>{duration.title}</h3>
            <p className="text-body text-muted-foreground">{duration.text}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
