import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";

import type { TestimonialCardFooterProps } from "./types";

/** Footer row for avatar, author details, and profile actions. */
export const TestimonialCardFooter = ({
  className,
  children,
  ...props
}: TestimonialCardFooterProps) => (
  <footer
    data-slot="testimonial-card-footer"
    className={cn(
      "flex items-start gap-3 border-t pt-4",
      sectionGroupStyles.dividerBorder,
      className,
    )}
    {...props}
  >
    {children}
  </footer>
);
