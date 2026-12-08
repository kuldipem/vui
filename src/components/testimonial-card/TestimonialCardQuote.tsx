import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";
import { testimonialCardQuoteVariants, type TestimonialCardQuoteProps } from "./types";

/** Left-accented italic blockquote for testimonial content. */
export const TestimonialCardQuote = ({
  size,
  className,
  children,
  ...props
}: TestimonialCardQuoteProps) => (
  <blockquote
    data-slot="testimonial-card-quote"
    className={cn(
      testimonialCardQuoteVariants({ size }),
      sectionGroupStyles.primaryText,
      className,
    )}
    {...props}
  >
    <div>&ldquo;{children}&rdquo;</div>
  </blockquote>
);
