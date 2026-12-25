import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { homeEngagement } from "@/content/home";

function EngagementCtaArrow() {
  return (
    <svg
      data-engagement-cta-arrow=""
      viewBox="0 0 16 16"
      className="size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function EngagementSection() {
  return (
    <Section
      id="capacidades"
      surface="dark"
      spacing="default"
      aria-labelledby="capacidades-titulo"
    >
      <Container>
        <SectionHeading
          id="capacidades-titulo"
          as="h2"
          size="h2"
          maxWidth="none"
          eyebrow={homeEngagement.eyebrow}
          title={homeEngagement.title}
          description={homeEngagement.description}
          layout="split"
        />
        <div
          data-engagement-entry=""
          className="relative mt-12 grid gap-8 p-7 md:grid-cols-12 md:items-center md:p-9 lg:mt-14"
        >
          <span data-engagement-entry-mark="" aria-hidden="true" />
          <div className="md:col-span-5">
            <p className="text-label text-muted-foreground font-semibold uppercase">
              {homeEngagement.entry.label}
            </p>
            <h3 className="text-h3 text-foreground mt-3 font-semibold">
              {homeEngagement.entry.title}
            </h3>
            <p className="text-small text-foreground mt-3 font-medium">
              {homeEngagement.entry.duration}
            </p>
          </div>
          <p className="text-lead text-muted-foreground max-w-text md:col-span-6 md:col-start-7">
            {homeEngagement.entry.description}
          </p>
        </div>
        <div data-engagement-formats="" className="mt-14 lg:mt-16">
          <h3 className="text-h3 text-foreground font-semibold">
            {homeEngagement.formatsLabel}
          </h3>
          <ul className="border-border mt-6 grid border-b lg:grid-cols-2">
            {homeEngagement.formats.map((format) => (
              <li
                key={format.title}
                className="border-border grid content-start gap-4 border-t py-8 lg:min-h-52 lg:px-8 lg:py-9 lg:odd:pl-0 lg:even:border-l lg:even:pr-0"
              >
                <h4 className="text-body-lg text-foreground font-semibold">
                  {format.title}
                </h4>
                <p className="text-body text-muted-foreground">
                  {format.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div
          data-engagement-commitment=""
          className="relative mt-16 flex flex-col items-start gap-6 p-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
        >
          <span data-engagement-commitment-mark="" aria-hidden="true" />
          <div className="min-w-0">
            <h3 className="text-body-lg text-foreground font-semibold">
              {homeEngagement.commitment.title}
            </h3>
            <p className="text-body text-muted-foreground max-w-text mt-3">
              {homeEngagement.commitment.text}
            </p>
          </div>
          <Link
            href={homeEngagement.cta.href}
            data-engagement-cta=""
            className="text-small min-h-touch border-border inline-flex shrink-0 items-center gap-2 rounded-xs border px-4 py-2 font-semibold"
          >
            <span>{homeEngagement.cta.label}</span>
            <EngagementCtaArrow />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
