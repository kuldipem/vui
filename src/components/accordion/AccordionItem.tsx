"use client";

import { cn } from "cn";

import { AccordionItem as PrimitiveAccordionItem } from "@/components/ui/accordion";

import { accordionItemVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

export type AccordionItemProps = React.ComponentProps<typeof PrimitiveAccordionItem> & {
  variant?: AccordionVariant;
};

/**
 * Styled accordion item wrapping `@/components/ui/accordion` `AccordionItem`.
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
