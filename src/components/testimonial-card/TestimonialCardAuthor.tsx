import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";

import type { TestimonialCardAuthorProps } from "./types";

/** Author name and optional role/headline block for testimonial footers. */
export const TestimonialCardAuthor = ({
  name,
  headline,
  className,
  children,
  ...props
}: TestimonialCardAuthorProps) => (
  <div
    data-slot="testimonial-card-author"
    className={cn("min-w-0 flex-1 space-y-0.5", className)}
    {...props}
  >
    <p className={cn("truncate text-sm font-semibold", sectionGroupStyles.primaryText)}>{name}</p>
    {headline ? (
      <p className={cn("truncate text-xs", sectionGroupStyles.mutedText)}>{headline}</p>
    ) : null}
    {children}
  </div>
);
