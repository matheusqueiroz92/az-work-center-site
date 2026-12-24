import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import type { about } from "@/content/about";

type About = typeof about;

export function History({ content }: { content: About["history"] }) {
  const { azNews, image } = content;

  return (
    <Section
      id={content.id}
      surface="light"
      spacing="default"
      aria-labelledby="historia-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="historia-titulo"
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

        <div data-about-history-art="">
          <Image {...image} alt="" sizes="(min-width: 80rem) 76rem, 94vw" />
        </div>

        <ol data-about-timeline="">
          {content.moments.map((moment) => (
            <li key={moment.when}>
              <p className="text-body-lg text-foreground font-semibold">
                {moment.when}
              </p>
              <h3 className="text-h3 text-foreground font-semibold">
                {moment.title}
              </h3>
              <p className="text-body text-muted-foreground">{moment.text}</p>
            </li>
          ))}
        </ol>

        <div data-about-news="">
          <h3 className="text-h3 text-foreground font-semibold">
            {azNews.title}
          </h3>
          {azNews.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
