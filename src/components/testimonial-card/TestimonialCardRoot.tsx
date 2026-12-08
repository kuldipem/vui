import { cn } from "cn";

import { testimonialCardRootVariants, type TestimonialCardRootProps } from "./types";

/** Root container for a composable testimonial or endorsement card. */
export const TestimonialCardRoot = ({
  variant,
  padding,
  rounded,
  className,
  children,
  ...props
}: TestimonialCardRootProps) => (
  <article
    data-slot="testimonial-card"
    className={cn(testimonialCardRootVariants({ variant, padding, rounded }), className)}
    {...props}
  >
    {children}
  </article>
);
