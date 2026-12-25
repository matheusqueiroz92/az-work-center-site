import Link from "next/link";

import { NavDropdown } from "@/components/layout/nav-dropdown";
import { ButtonLink } from "@/components/ui/button-link";
import { headerCtaClassName } from "@/components/ui/button-styles";
import { navigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

export type DesktopNavProps = {
  className?: string;
  currentHref?: string;
};

export function DesktopNav({ className, currentHref }: DesktopNavProps) {
  return (
    <nav
      aria-label="Principal"
      data-desktop-nav
      className={cn("flex items-center gap-3", className)}
    >
      <ul className="flex items-center gap-1">
        {navigation.primary.map(({ children, ...item }) =>
          children ? (
            <NavDropdown
              key={item.href}
              item={{ ...item, children }}
              currentHref={currentHref}
            />
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                data-nav-link
                aria-current={item.href === currentHref ? "page" : undefined}
                className="min-h-touch text-body"
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
      <ButtonLink
        href={navigation.cta.href}
        size="md"
        data-nav-cta=""
        className={headerCtaClassName}
      >
        <span>{navigation.cta.label}</span>
      </ButtonLink>
    </nav>
  );
}
