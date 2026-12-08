import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";

import type { TestimonialCardStampProps } from "./types";

/** Monospace uppercase stamp kicker for a testimonial card. */
export const TestimonialCardStamp = ({
  className,
  children,
  ...props
}: TestimonialCardStampProps) => (
  <span
    data-slot="testimonial-card-stamp"
    className={cn(
      "font-mono text-[11px] font-bold tracking-wider uppercase",
      sectionGroupStyles.accentText,
      className,
    )}
    {...props}
  >
    {children}
  </span>
);
