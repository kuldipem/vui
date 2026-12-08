import { cn } from "cn";

import type { TestimonialCardAvatarProps } from "./types";

/** Circular author avatar for testimonial footers. */
export const TestimonialCardAvatar = ({
  src,
  alt,
  className,
  width = 48,
  height = 48,
  loading = "lazy",
  ...props
}: TestimonialCardAvatarProps) => (
  <img
    data-slot="testimonial-card-avatar"
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading={loading}
    className={cn("size-12 shrink-0 rounded-full object-cover", className)}
    {...props}
  />
);
