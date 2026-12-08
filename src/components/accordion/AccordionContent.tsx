"use client";

import { cn } from "cn";

import { AccordionContent as PrimitiveAccordionContent } from "@/components/ui/accordion";

import { accordionContentVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

export type AccordionContentProps = React.ComponentProps<typeof PrimitiveAccordionContent> & {
  variant?: AccordionVariant;
};

/**
 * Styled accordion content panel wrapping `@/components/ui/accordion` `AccordionContent`.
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
