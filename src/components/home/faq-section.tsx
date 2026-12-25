import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AccordionList } from "@/components/ui/accordion";
import { homeFaqs } from "@/content/faqs";
import { homeFaq } from "@/content/home";

export function FAQSection() {
  return (
    <Section
      id="faq"
      surface="light"
      spacing="default"
      aria-labelledby="faq-titulo"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:col-span-4">
            <SectionHeading
              id="faq-titulo"
              as="h2"
              size="h2"
              maxWidth="none"
              eyebrow={homeFaq.eyebrow}
              title={homeFaq.title}
            />
          </div>
          <div className="min-w-0 lg:col-span-7 lg:col-start-6">
            <AccordionList items={homeFaqs} idPrefix="faq-home" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
