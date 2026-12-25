import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";
import type { LegalPageContent, LegalSection } from "@/content/legal";
import { isInternalHref } from "@/lib/links";

import "@/styles/editorial-page.css";
import "@/styles/legal.css";

function LegalText({ section }: { section: LegalSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-titulo`}>
      <h2 id={`${section.id}-titulo`}>{section.title}</h2>
      {section.paragraphs?.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {section.items ? (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.after?.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {section.links ? (
        <div data-legal-links="">
          {section.links.map((link) => (
            <TextLink
              key={link.href}
              href={link.href}
              openInNewTab={
                !isInternalHref(link.href) && !link.href.startsWith("mailto:")
              }
              className="min-h-touch inline-flex items-center"
            >
              {link.label}
            </TextLink>
          ))}
        </div>
      ) : null}
    </section>
  );
}

/* Privacidade, cookies e termos usam a mesma página: resumo, índice e texto. */
export function LegalPage({ content }: { content: LegalPageContent }) {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      data-editorial-page=""
      data-header-overlay=""
    >
      <Section
        data-legal-opening=""
        surface="dark"
        spacing="compact"
        aria-labelledby="legal-titulo"
      >
        <Container>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h1 id="legal-titulo">{content.title}</h1>
          <p className="text-lead text-muted-foreground">{content.summary}</p>
          <p className="text-small text-muted-foreground">
            {"Última atualização: "}
            <time dateTime={content.updatedAt.iso}>
              {content.updatedAt.label}
            </time>
          </p>
        </Container>
      </Section>

      <Section surface="light" spacing="compact" as="div">
        <Container data-legal-layout="">
          <nav aria-label="Nesta página" data-legal-index="">
            <p className="text-small font-semibold">Nesta página</p>
            <ul>
              {content.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div data-legal-text="">
            {content.sections.map((section) => (
              <LegalText key={section.id} section={section} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
