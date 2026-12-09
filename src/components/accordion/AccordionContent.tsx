"use client";

import { cn } from "cn";

import { AccordionContent as PrimitiveAccordionContent } from "@/components/ui/accordion";

import { accordionContentVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

/**
 * Props for {@link AccordionContent}.
 *
 * Extends all props from `@/components/ui/accordion` `AccordionContent`
 * (`React.ComponentProps<typeof PrimitiveAccordionContent>`, wrapping `AccordionPrimitive.Content` from `radix-ui`)
 * with an optional `variant` override for `accordionContentVariants`.
 */
export type AccordionContentProps = React.ComponentProps<typeof PrimitiveAccordionContent> & {
  /**
   * Visual style variant applied via `accordionContentVariants`.
   *
   * Supported values: `"default"`, `"card"`, `"bordered"`, `"surface"`.
   * When omitted, base `accordionContentVariants` styles apply and adapt to the ancestor `Accordion` root's `data-variant`.
   */
  variant?: AccordionVariant;
};

/**
 * Styled accordion content panel wrapping `@/components/ui/accordion` `AccordionContent`.
 *
 * Accepts all props from `React.ComponentProps<typeof PrimitiveAccordionContent>` (Radix UI `AccordionPrimitive.Content` props such as `forceMount`, `className`, and `children`) plus `variant` (`"default" | "card" | "bordered" | "surface"`) from `AccordionVariant`.
 *
 * @example
 * ```tsx
 * <AccordionContent variant="card">
 *   Detailed answer content for this accordion item.
 * </AccordionContent>
 * ```
 */
export const AccordionContent = ({
  variant,
  className,
  children,
  ...props
}: AccordionContentProps): React.JSX.Element => (
  <PrimitiveAccordionContent
    {...props}
    className={cn(accordionContentVariants({ variant }), className)}
  >
    {children}
  </PrimitiveAccordionContent>
);
