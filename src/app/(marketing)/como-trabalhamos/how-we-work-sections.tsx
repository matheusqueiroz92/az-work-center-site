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

export function Agreements({ content }: { content: HowWeWork["agreements"] }) {
  const { scope } = content;

  return (
    <Section
      id="o-que-fica-combinado"
      surface="dark"
      spacing="default"
      aria-labelledby="combinado-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="combinado-titulo"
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

        <div data-agreement-scope="">
          <div data-agreement-scope-text="">
            <h3 className="text-h2 text-foreground font-semibold">
              {scope.title}
            </h3>
            <ul data-agreement-scope-items="">
              {scope.items.map((item) => (
                <li key={item.title}>
                  <h4 className="text-body-lg text-foreground font-semibold">
                    {item.title}
                  </h4>
                  <p className="text-body text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-body text-foreground">{scope.text}</p>
          </div>
          <Image
            {...scope.image}
            alt=""
            sizes="(min-width: 54rem) 42rem, 92vw"
          />
        </div>

        <ul data-agreement-list="">
          {content.items.map((item) => (
            <li key={item.title}>
              <h3 className="text-h3 text-foreground font-semibold">
                {item.title}
              </h3>
              <p className="text-body text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function ContractOptions({
  content,
}: {
  content: HowWeWork["contracting"];
}) {
  const { principles } = content;

  return (
    <Section
      id="formas-de-contratar"
      surface="light"
      spacing="default"
      aria-labelledby="contratar-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="contratar-titulo"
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

        <ul data-contract-options="">
          {content.options.map((option) => (
            <li key={option.title}>
              <Image
                src={option.image}
                alt=""
                {...content.image}
                sizes="(min-width: 38rem) 34rem, 92vw"
              />
              <h3 className="text-h2 text-foreground font-semibold">
                {option.title}
              </h3>
              <div data-contract-detail="">
                <h4 className="text-small text-muted-foreground font-medium">
                  {content.fitLabel}
                </h4>
                <p className="text-body-lg text-foreground">{option.fit}</p>
              </div>
              <div data-contract-detail="">
                <h4 className="text-small text-muted-foreground font-medium">
                  {content.flowLabel}
                </h4>
                <p className="text-body-lg text-foreground">{option.flow}</p>
              </div>
            </li>
          ))}
        </ul>

        <div data-contract-principles="">
          <h3 className="text-h3 text-foreground font-semibold">
            {principles.title}
          </h3>
          <ul>
            {principles.items.map((item) => (
              <li key={item} className="text-body-lg text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
