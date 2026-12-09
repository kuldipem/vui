"use client";

import { cn } from "cn";

import { AccordionItem as PrimitiveAccordionItem } from "@/components/ui/accordion";

import { accordionItemVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

/**
 * Props for {@link AccordionItem}.
 *
 * Inherits all props from `React.ComponentProps<typeof PrimitiveAccordionItem>`
 * (wrapping Radix UI's `Accordion.Item` via `@/components/ui/accordion`, such as
 * `value`, `disabled`, `className`, and `children`).
 */
export type AccordionItemProps = React.ComponentProps<typeof PrimitiveAccordionItem> & {
  /**
   * Optional visual variant override passed to {@link accordionItemVariants}.
   *
   * Supported values: `"default"` | `"card"` | `"bordered"` | `"surface"`.
   * When omitted, styles inherit from the parent `AccordionRoot`'s
   * `group/accordion` `data-variant` attribute.
   */
  variant?: AccordionVariant;
};

/**
 * Styled accordion item wrapping `AccordionItem` from `@/components/ui/accordion`
 * (Radix UI `Accordion.Item`).
 *
 * Accepts all `React.ComponentProps<typeof PrimitiveAccordionItem>` props
 * alongside an optional `variant` prop styled with {@link accordionItemVariants}
 * (`"default"` | `"card"` | `"bordered"` | `"surface"`). When `variant` is not
 * provided, item styling adapts to the ancestor `AccordionRoot`'s `data-variant`
 * attribute via `group-data-[variant=*]/accordion` selectors.
 *
 * @example
 * ```tsx
 * <AccordionItem value="item-1" variant="card">
 *   <div>Accordion item content</div>
 * </AccordionItem>
 * ```
 */
export const AccordionItem = ({
  variant,
  className,
  ...props
}: AccordionItemProps): React.JSX.Element => (
  <PrimitiveAccordionItem
    {...props}
    className={cn(accordionItemVariants({ variant }), className)}
  />
);
