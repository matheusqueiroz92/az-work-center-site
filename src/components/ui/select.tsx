"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export const Select = SelectPrimitive.Root;

export function SelectTrigger({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "flex items-center justify-between gap-3 text-left",
        "data-placeholder:text-foreground/80 data-[state=open]:border-foreground",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon aria-hidden="true" className="shrink-0">
        <svg
          viewBox="0 0 12 8"
          className="size-3"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M1.2 1.2 6 6.4 10.8 1.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectValue(
  props: ComponentPropsWithoutRef<typeof SelectPrimitive.Value>,
) {
  return <SelectPrimitive.Value {...props} />;
}

export function SelectContent({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position="popper"
        sideOffset={4}
        data-surface="dark"
        className={cn(
          "bg-background text-foreground border-border z-50",
          "max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width)",
          "overflow-hidden rounded-sm border",
          "shadow-[0_12px_32px_color-mix(in_srgb,var(--az-ink-950)_35%,transparent)]",
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="p-1">
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "text-foreground min-h-touch relative flex cursor-pointer items-center gap-3 px-3 outline-none",
        "data-highlighted:bg-primary data-highlighted:text-primary-foreground",
        "data-[state=checked]:font-semibold",
        "data-disabled:pointer-events-none data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator aria-hidden="true" className="ml-auto">
        <span className="block size-1.5 rounded-full bg-current" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
