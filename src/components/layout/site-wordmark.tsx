import type { ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { company } from "@/content/company";
import { cn } from "@/lib/utils";

export type SiteWordmarkProps = Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "href" | "children"
> & {
  href?: "/";
};

export function SiteWordmark({
  href = "/",
  className,
  ...props
}: SiteWordmarkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "min-h-touch group inline-flex shrink-0 cursor-pointer items-center",
        className,
      )}
      aria-label={company.name}
      {...props}
    >
      <Image
        src="/media/brand/logo-az-work-center-vermelho-branco-horizontal.png"
        alt=""
        width={1988}
        height={616}
        sizes="(max-width: 640px) 142px, 158px"
        className="h-11 w-auto group-hover:hidden sm:h-12"
        priority
      />

      <Image
        src="/media/brand/logo-az-work-center-branco-vermelho-horizontal.png"
        alt=""
        width={1988}
        height={616}
        sizes="(max-width: 640px) 142px, 158px"
        className="hidden h-11 w-auto group-hover:block sm:h-12"
        priority
      />
    </Link>
  );
}
