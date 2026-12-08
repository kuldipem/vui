import { cn } from "cn";

import type { TestimonialCardHeaderProps } from "./types";

/** Header row holding the endorsement stamp and platform/rating badges. */
export const TestimonialCardHeader = ({
  className,
  children,
  ...props
}: TestimonialCardHeaderProps) => (
  <div
    data-slot="testimonial-card-header"
    className={cn("flex flex-wrap items-center justify-between gap-2", className)}
    {...props}
  >
    {children}
  </div>
);
