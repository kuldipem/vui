"use client";

import { cn } from "cn";

import { Accordion } from "@/components/ui/accordion";

import { accordionRootVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

type PrimitiveAccordionProps = React.ComponentProps<typeof Accordion>;

/**
 * Props for {@link AccordionRoot}.
 *
 * Inherits all props from `React.ComponentProps<typeof Accordion>`
 * (`PrimitiveAccordionProps`, wrapping Radix UI `AccordionPrimitive.Root` via
 * `@/components/ui/accordion`, including `className` and `children`).
 */
export type AccordionRootProps = PrimitiveAccordionProps & {
  /**
   * Visual style variant passed to {@link accordionRootVariants} and propagated
   * to descendant accordion primitives via `data-variant` on `group/accordion`.
   *
   * Supported values: `"default"` | `"card"` | `"bordered"` | `"surface"`.
   *
   * @default "card"
   */
  variant?: AccordionVariant;
};

/**
 * Styled root container wrapping `Accordion` from `@/components/ui/accordion`
 * (Radix UI `AccordionPrimitive.Root`) and propagating `variant` via
 * `group/accordion` + `data-variant`.
 *
 * Accepts all `React.ComponentProps<typeof Accordion>` props
 * (`PrimitiveAccordionProps`) alongside `variant`, styled with
 * {@link accordionRootVariants} (`"default"` | `"card"` | `"bordered"` |
 * `"surface"`, defaulting to `"card"`).
 *
 * @example
 * ```tsx
 * <AccordionRoot type="single" variant="card">
 *   <div>Accordion items</div>
 * </AccordionRoot>
 * ```
 */
export const AccordionRoot = ({
  variant = "card",
  className,
  children,
  ...props
}: AccordionRootProps): React.JSX.Element => (
  <Accordion
    {...props}
    data-variant={variant}
    className={cn(accordionRootVariants({ variant }), className)}
  >
    {children}
  </Accordion>
);
