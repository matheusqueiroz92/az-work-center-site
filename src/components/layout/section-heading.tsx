import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

export const headingLevels = ["h1", "h2", "h3", "h4"] as const;
export const headingSizes = {
  "display-lg": "text-display-lg font-bold",
  "display-md": "text-display-md font-bold",
  h1: "text-h1 font-bold",
  h2: "text-h2 font-semibold",
  h3: "text-h3 font-semibold",
} as const;
export const headingMaxWidths = {
  text: "max-w-text",
  editorial: "max-w-content",
  container: "max-w-container",
  none: "max-w-none",
} as const;

export type HeadingLevel = (typeof headingLevels)[number];
export type HeadingSize = keyof typeof headingSizes;
export type HeadingAlign = "start" | "center";
export type HeadingMaxWidth = keyof typeof headingMaxWidths;
export type HeadingLayout = "stacked" | "split";

export type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: HeadingAlign;
  maxWidth?: HeadingMaxWidth;
  id?: string;
  as?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  layout?: HeadingLayout;
};

const defaultSizeByLevel: Record<HeadingLevel, HeadingSize> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h3",
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  maxWidth = "text",
  id,
  as: Heading = "h2",
  size,
  className,
  layout = "stacked",
}: SectionHeadingProps) {
  const visualSize = size ?? defaultSizeByLevel[Heading];

  if (layout === "split") {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-x-12",
          headingMaxWidths[maxWidth],
          className,
        )}
        data-section-heading="split"
      >
        {eyebrow ? (
          <div className="lg:col-span-12">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        ) : null}
        <Heading
          id={id}
          className={cn(
            "text-foreground lg:col-span-7",
            headingSizes[visualSize],
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p className="text-lead text-muted-foreground max-w-text lg:col-span-4 lg:col-start-9 lg:self-start">
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        align === "start" && "items-start text-left",
        headingMaxWidths[maxWidth],
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading
        id={id}
        className={cn("text-foreground", headingSizes[visualSize])}
      >
        {title}
      </Heading>
      {description ? (
        <p className="text-lead text-muted-foreground max-w-text">
          {description}
        </p>
      ) : null}
    </div>
  );
}
