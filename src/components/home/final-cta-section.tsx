import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/layout/container";
import { CtaLine } from "@/components/motion/cta-line";
import { homeCta } from "@/content/home";

export function FinalCtaSection() {
  return (
    <section
      id="diagnostico"
      aria-labelledby="diagnostico-titulo"
      data-surface="brand"
      className="bg-background text-foreground"
    >
      <Container className="py-section-compact lg:grid lg:grid-cols-2 lg:items-start">
        <div data-cta-copy="" className="lg:pr-12">
          <CtaLine />
          <h2
            id="diagnostico-titulo"
            className="text-h2 text-foreground font-semibold"
          >
            {homeCta.title}
          </h2>
          <p className="text-lead text-foreground max-w-text mt-6">
            {homeCta.text}
          </p>
        </div>
        <div data-cta-form="" className="relative mt-10 lg:mt-0 lg:pl-12">
          <div
            aria-hidden="true"
            className="bg-border pointer-events-none absolute inset-y-0 left-0 hidden w-px lg:block"
          />
          <ContactForm
            mode="compact"
            submitLabel={homeCta.submitLabel}
            labelledBy="diagnostico-titulo"
            fallback={homeCta.fallback}
          />
        </div>
      </Container>
    </section>
  );
}
