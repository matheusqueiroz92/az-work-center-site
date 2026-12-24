import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import type { about } from "@/content/about";

type About = typeof about;

const ancestors = [{ label: "Início", href: "/" }] as const;
const artSizes = "(min-width: 80rem) 42rem, (min-width: 54rem) 54vw, 92vw";

/* Abertura informativa, sem botões: a chamada fica no fim da página. */
export function Opening({
  title,
  intro,
  art,
}: {
  title: string;
  intro: About["intro"];
  art: About["heroArt"];
}) {
  const { base, piece, ...size } = art;

  return (
    <Section
      as="header"
      data-about-opening=""
      surface="dark"
      spacing="default"
      aria-labelledby="sobre-titulo"
    >
      <Container data-solution-frame="">
        <Breadcrumb items={ancestors} current={title} className="max-w-full" />
        <h1 id="sobre-titulo" className="text-foreground">
          {intro.headline}
        </h1>
        <div data-about-opening-body="">
          <div
            data-solution-hero-art=""
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
          >
            <Image
              src={base}
              alt=""
              {...size}
              priority
              fetchPriority="high"
              sizes={artSizes}
            />
            <Image
              data-solution-hero-piece=""
              src={piece}
              alt=""
              {...size}
              priority
              sizes={artSizes}
            />
          </div>
          <div data-about-opening-text="">
            <p className="text-foreground">{intro.lead}</p>
            <p className="text-body-lg text-muted-foreground">{intro.text}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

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

export function Founders({
  content,
  people,
}: {
  content: About["foundersSection"];
  people: About["founders"];
}) {
  return (
    <Section
      id="fundadores"
      surface="dark"
      spacing="default"
      aria-labelledby="fundadores-titulo"
    >
      <Container data-solution-frame="">
        <div data-solution-intro="">
          <SectionHeading
            id="fundadores-titulo"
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

        <div data-about-founders="">
          {people.map((person) => (
            <article key={person.name}>
              <Image
                src={person.art}
                alt=""
                {...content.image}
                sizes="(min-width: 54rem) 24rem, 70vw"
              />
              <h3 className="text-foreground">{person.name}</h3>
              <p className="text-body-lg text-foreground font-semibold">
                {person.role}
              </p>
              <p className="text-body text-muted-foreground">{person.bio}</p>
              <ul
                aria-label={`${content.areasLabel} de ${person.name}`}
                className="text-body text-foreground"
              >
                {person.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Beliefs({ content }: { content: About["beliefs"] }) {
  const { principles, region } = content;

  return (
    <Section
      id={content.id}
      surface="light"
      spacing="default"
      aria-labelledby="como-pensamos-titulo"
    >
      <Container data-solution-frame="">
        <div data-about-beliefs-intro="">
          <SectionHeading
            id="como-pensamos-titulo"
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

        <div data-about-beliefs="">
          <div data-about-region="">
            <Image
              {...region.image}
              alt=""
              sizes="(min-width: 54rem) 32rem, 92vw"
            />
            <h3 className="text-h3 text-foreground font-semibold">
              {region.title}
            </h3>
            <p className="text-body text-muted-foreground">{region.text}</p>
          </div>

          <ul data-about-principles="">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h3 className="text-foreground">{principle.title}</h3>
                <p className="text-body text-muted-foreground">
                  {principle.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

/* Única chamada da página. */
export function Closing({ content }: { content: About["cta"] }) {
  return (
    <Section
      id="conversa"
      surface="dark"
      spacing="default"
      aria-labelledby="conversa-titulo"
    >
      <Container data-solution-frame="">
        <div data-about-closing="">
          <div data-about-closing-copy="">
            <SectionHeading
              id="conversa-titulo"
              as="h2"
              size="h2"
              maxWidth="none"
              eyebrow={content.eyebrow}
              title={content.title}
            />
            <p className="text-body-lg text-muted-foreground max-w-content">
              {content.text}
            </p>
            <ButtonLink href={content.action.href} size="lg">
              {content.action.label}
            </ButtonLink>
          </div>
          <Image
            {...content.image}
            alt=""
            sizes="(min-width: 54rem) 34rem, 92vw"
          />
        </div>
      </Container>
    </Section>
  );
}
