"use client";

import { cn } from "cn";

import { AccordionTrigger as PrimitiveAccordionTrigger } from "@/components/ui/accordion";

import { accordionTriggerVariants } from "./types";

import type { AccordionVariant } from "./types";
import type React from "react";

export type AccordionTriggerProps = React.ComponentProps<typeof PrimitiveAccordionTrigger> & {
  variant?: AccordionVariant;
  icon?: React.ReactNode;
  hideIcon?: boolean;
};

/**
 * Styled accordion trigger wrapping `@/components/ui/accordion` `AccordionTrigger`.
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
