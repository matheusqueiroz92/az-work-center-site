"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

import type { NavItem } from "@/content/navigation";

import "@/styles/nav-dropdown.css";

const closeDelayMs = 180;

export function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 6.25 8 10.25l4-4" />
    </svg>
  );
}

/* O link continua levando à página. O painel abre com o mouse sobre o item ou
   pelo botão ao lado, que atende teclado e toque. */
export function NavDropdown({
  item,
  currentHref,
}: {
  item: NavItem & { children: NonNullable<NavItem["children"]> };
  currentHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const childIsCurrent = item.children.some(({ href }) => href === currentHref);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(closeTimer.current);
    setOpen(false);
  };

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      show();
    }
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => setOpen(false), closeDelayMs);
    }
  };
  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      hide();
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key === "Escape" && open) {
      const focusInside = event.currentTarget.contains(document.activeElement);
      hide();
      if (focusInside) {
        buttonRef.current?.focus();
      }
    }
  };

  /* Com o mouse, o foco pode estar fora do menu: Escape e toque fora também
     precisam fechar o painel. */
  useEffect(() => {
    if (!open) {
      return;
    }

    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onOutside = (event: globalThis.PointerEvent) => {
      const root = buttonRef.current?.closest("li");
      if (event.target instanceof Node && !root?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onEscape);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  return (
    <li
      data-nav-dropdown=""
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <Link
        href={item.href}
        data-nav-link
        data-nav-parent-current={childIsCurrent ? "" : undefined}
        aria-current={item.href === currentHref ? "page" : undefined}
        className="min-h-touch text-body"
        onClick={hide}
      >
        {item.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        data-nav-dropdown-toggle=""
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Áreas de ${item.label}`}
        onClick={() => (open ? hide() : show())}
      >
        <ChevronIcon />
      </button>
      <div id={panelId} data-nav-panel="" hidden={!open}>
        <ul>
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={child.href === currentHref ? "page" : undefined}
                onClick={hide}
              >
                <span data-nav-thumb="">
                  <Image src={child.image} alt="" width={96} height={72} />
                </span>
                <span>
                  <strong>{child.label}</strong>
                  <span data-nav-description="">{child.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
