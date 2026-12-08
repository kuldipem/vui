"use client";

import { cn } from "cn";

import { Accordion } from "@/components/ui/accordion";

import { accordionRootVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

type PrimitiveAccordionProps = React.ComponentProps<typeof Accordion>;

export type AccordionRootProps = PrimitiveAccordionProps & {
  variant?: AccordionVariant;
};

/**
 * Styled root container wrapping the Radix `@/components/ui/accordion` primitive
 * and propagating `variant` via `group/accordion` + `data-variant`.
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
