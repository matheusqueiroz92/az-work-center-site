"use client";

import { useId, useState } from "react";
import Link from "next/link";

import { ChevronIcon } from "@/components/layout/nav-dropdown";
import { ButtonLink } from "@/components/ui/button-link";
import { buttonClassName } from "@/components/ui/button-styles";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem } from "@/content/navigation";

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-5"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 5.5h14M3 10h14M3 14.5h14" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-5"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

function MobileNavItem({
  item,
  currentHref,
  onNavigate,
}: {
  item: NavItem;
  currentHref?: string;
  onNavigate: () => void;
}) {
  const { children } = item;
  const [expanded, setExpanded] = useState(
    () => children?.some(({ href }) => href === currentHref) ?? false,
  );
  const listId = useId();

  return (
    <li className="border-border border-b">
      <div data-mobile-nav-row="">
        <Link
          href={item.href}
          aria-current={item.href === currentHref ? "page" : undefined}
          className="text-foreground min-h-touch text-body-lg flex items-center py-4 font-semibold"
          onClick={onNavigate}
        >
          {item.label}
        </Link>
        {children ? (
          <button
            type="button"
            data-nav-dropdown-toggle=""
            aria-expanded={expanded}
            aria-controls={listId}
            aria-label={`Áreas de ${item.label}`}
            onClick={() => setExpanded((value) => !value)}
          >
            <ChevronIcon />
          </button>
        ) : null}
      </div>
      {children ? (
        <ul id={listId} data-mobile-nav-children="" hidden={!expanded}>
          {children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={child.href === currentHref ? "page" : undefined}
                className="text-foreground min-h-touch text-body flex items-center py-2"
                onClick={onNavigate}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export type MobileNavProps = {
  items: readonly NavItem[];
  cta: NavItem;
  currentHref?: string;
};

export function MobileNav({ items, cta, currentHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={buttonClassName({ variant: "ghost", size: "icon" })}
        aria-label="Abrir menu"
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent>
        <div className="border-border px-gutter flex items-center justify-between gap-4 border-b py-4">
          <SheetTitle className="text-body font-semibold">
            Menu de navegação
          </SheetTitle>
          <SheetDescription className="sr-only">
            Links principais do site da AZ Work Center.
          </SheetDescription>
          <SheetClose
            className={buttonClassName({ variant: "ghost", size: "icon" })}
            aria-label="Fechar menu"
          >
            <CloseIcon />
          </SheetClose>
        </div>
        <nav
          aria-label="Principal"
          className="px-gutter flex flex-1 flex-col overflow-y-auto py-6"
        >
          <ul className="flex flex-col">
            {items.map((item) => (
              <MobileNavItem
                key={item.href}
                item={item}
                currentHref={currentHref}
                onNavigate={() => setOpen(false)}
              />
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink
              href={cta.href}
              className="w-full"
              onClick={() => setOpen(false)}
            >
              {cta.label}
            </ButtonLink>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
