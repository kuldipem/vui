"use client";

import { cn } from "cn";

import { AccordionTrigger as PrimitiveAccordionTrigger } from "@/components/ui/accordion";

import { accordionTriggerVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

/**
 * Props for {@link AccordionTrigger}.
 *
 * Extends `React.ComponentProps<typeof PrimitiveAccordionTrigger>` (wrapping
 * Radix UI `Accordion.Trigger` via `@/components/ui/accordion`) with visual
 * variant styling and trailing icon controls.
 */
export type AccordionTriggerProps = React.ComponentProps<typeof PrimitiveAccordionTrigger> & {
  /**
   * Optional visual variant override for the trigger (`"default" | "card" | "bordered" | "surface"`),
   * mapped through `accordionTriggerVariants`. When omitted, styles inherit
   * from the parent `group/accordion` `data-variant` attribute.
   */
  variant?: AccordionVariant;
  /**
   * Optional custom trailing icon rendered in place of the default chevron
   * when `hideIcon` is `false`. Passing a truthy `icon` suppresses the
   * primitive trigger's default trailing SVG.
   */
  icon?: React.ReactNode;
  /**
   * Suppresses the default primitive chevron icon and prevents `icon` from
   * rendering.
   *
   * @default false
   */
  hideIcon?: boolean;
};

/**
 * Styled accordion trigger wrapping `@/components/ui/accordion` `AccordionTrigger`.
 *
 * Accepts {@link AccordionTriggerProps}, combining inherited
 * `React.ComponentProps<typeof PrimitiveAccordionTrigger>` (Radix
 * `Accordion.Trigger` props) with `variant` (`"default" | "card" | "bordered" | "surface"`
 * via `accordionTriggerVariants`), `icon`, and `hideIcon` (`@default false`).
 *
 * @example
 * ```tsx
 * <AccordionTrigger variant="card" icon={<PlusIcon />}>
 *   How does billing work?
 * </AccordionTrigger>
 * ```
 */
export const AccordionTrigger = ({
  variant,
  icon,
  hideIcon = false,
  className,
  children,
  ...props
}: AccordionTriggerProps): React.JSX.Element => {
  const suppressDefaultChevron = hideIcon || Boolean(icon);

  return (
    <PrimitiveAccordionTrigger
      {...props}
      className={cn(
        "cursor-pointer",
        accordionTriggerVariants({ variant }),
        suppressDefaultChevron && "[&>svg:last-child]:hidden",
        className,
      )}
    >
      <span className="min-w-0 flex-1">{children}</span>
      {!hideIcon && icon ? <span className="shrink-0">{icon}</span> : null}
    </PrimitiveAccordionTrigger>
  );
};
