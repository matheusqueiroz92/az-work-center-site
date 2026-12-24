import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import type { howWeWork } from "@/content/how-we-work";

type HowWeWork = typeof howWeWork;

export function ProjectPath({ content }: { content: HowWeWork["path"] }) {
  return (
    <Section
      id="caminho-do-projeto"
      surface="light"
      spacing="default"
      aria-labelledby="caminho-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="caminho-titulo"
            as="h2"
            size="h2"
            maxWidth="none"
            eyebrow={content.eyebrow}
            title={content.title}
          />
          <p className="text-body-lg text-muted-foreground max-w-content">
            {content.text}
          </p>
        </div>

        <ol data-project-path="">
          {content.stages.map((stage) => (
            <li key={stage.title}>
              <Image
                src={stage.image}
                alt=""
                {...content.image}
                sizes="(min-width: 54rem) 20rem, 80vw"
              />
              <div data-project-path-text="">
                <h3 className="text-h2 text-foreground font-semibold">
                  {stage.title}
                </h3>
                <p className="text-body text-muted-foreground">{stage.text}</p>
              </div>
              <div data-project-path-delivery="">
                <h4 className="text-small text-muted-foreground font-medium">
                  {content.deliveryLabel}
                </h4>
                <p className="text-body-lg text-foreground font-medium">
                  {stage.delivery}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
