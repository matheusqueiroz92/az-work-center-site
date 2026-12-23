import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import {
  Breadcrumb,
  type BreadcrumbAncestor,
} from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import type { ButtonVariant } from "@/components/ui/button-styles";

export type InternalPageAction = {
  label: string;
  href: string;
  variant?: ButtonVariant;
};

export type InternalPageIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  current: string;
  ancestors: readonly [BreadcrumbAncestor, ...BreadcrumbAncestor[]];
  titleId: string;
  actions?: readonly InternalPageAction[];
  aside?: ReactNode;
};

export function InternalPageIntro({
  eyebrow,
  title,
  description,
  current,
  ancestors,
  titleId,
  actions,
  aside,
}: InternalPageIntroProps) {
  const copy = (
    <>
      <Breadcrumb items={ancestors} current={current} className="max-w-full" />
      <SectionHeading
        id={titleId}
        as="h1"
        size="display-md"
        maxWidth="editorial"
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="mt-10"
      />
      {actions && actions.length > 0 ? (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {actions.map((action) => (
            <ButtonLink
              key={`${action.href}-${action.label}`}
              href={action.href}
              variant={action.variant ?? "primary"}
              size="lg"
              className="w-full sm:w-auto"
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      ) : null}
    </>
  );

  return (
    <Section
      as="header"
      surface="dark"
      spacing="default"
      aria-labelledby={titleId}
    >
      <Container>
        {aside ? (
          <div className="@container">
            <div className="grid items-start gap-12 @min-[58rem]:grid-cols-12 @min-[58rem]:gap-16">
              <div className="min-w-0 @min-[58rem]:col-span-7">{copy}</div>
              <div className="min-w-0 @min-[58rem]:col-span-5">{aside}</div>
            </div>
          </div>
        ) : (
          copy
        )}
      </Container>
    </Section>
  );
}
