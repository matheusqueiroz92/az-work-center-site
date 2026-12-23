import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { homeProblems } from "@/content/home";

const problemGroupName = "problemas-home";

function ProblemMarker() {
  return (
    <span
      data-problem-marker
      aria-hidden="true"
      className="text-muted-foreground inline-flex size-4 shrink-0 items-center justify-center"
    >
      <svg
        viewBox="0 0 16 16"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M4 6l4 4 4-4" />
      </svg>
    </span>
  );
}

export function ProblemSection() {
  return (
    <Section
      id="problemas"
      surface="light"
      spacing="default"
      aria-labelledby="problemas-titulo"
    >
      <Container>
        <div className="@container">
          <div className="grid gap-12 @min-[58rem]:grid-cols-12 @min-[58rem]:items-start @min-[58rem]:gap-16">
            <div className="min-w-0 @min-[58rem]:col-span-5">
              <SectionHeading
                id="problemas-titulo"
                as="h2"
                size="h2"
                maxWidth="none"
                eyebrow={homeProblems.eyebrow}
                title={homeProblems.title}
                description={homeProblems.description}
              />
            </div>
            <ol
              data-problem-list
              className="border-border min-w-0 border-t @min-[58rem]:col-span-7"
            >
              {homeProblems.items.map((item, index) => {
                return (
                  <li
                    key={item.title}
                    className="border-border min-w-0 border-b"
                  >
                    <details
                      data-problem-item
                      name={problemGroupName}
                      open={index === 0 || undefined}
                    >
                      <summary data-problem-summary>
                        <span
                          role="heading"
                          aria-level={3}
                          className="text-h3 text-foreground min-w-0 flex-1 font-semibold wrap-break-word"
                        >
                          {item.title}
                        </span>
                        <ProblemMarker />
                      </summary>
                      <div data-problem-body>
                        <p className="text-body text-muted-foreground max-w-text">
                          {item.description}
                        </p>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
