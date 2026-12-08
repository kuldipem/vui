import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

export const testimonialCardRootVariants = cva(
  "flex h-full flex-col justify-between border transition-colors group-data-[variant=primary]/page-section:border-current/20 group-data-[variant=primary]/page-section:bg-current/5 group-data-[variant=primary]/page-section:text-current group-data-[variant=primary-dark]/page-section:border-current/20 group-data-[variant=primary-dark]/page-section:bg-current/5 group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=destructive]/page-section:border-current/20 group-data-[variant=destructive]/page-section:bg-current/5 group-data-[variant=destructive]/page-section:text-current",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground",
        muted: "border-border bg-muted/40 text-foreground",
        transparent: "border-current/15 bg-transparent text-inherit",
      },
      padding: {
        compact: "p-5",
        default: "p-6 sm:p-8",
      },
      rounded: {
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "default",
      rounded: "2xl",
    },
  },
);

export const testimonialCardQuoteVariants = cva(
  "my-4 border-l-2 border-primary/40 pl-4 leading-relaxed italic sm:my-5 group-data-[variant=primary]/page-section:border-current/40 group-data-[variant=primary-dark]/page-section:border-current/40 group-data-[variant=destructive]/page-section:border-current/40",
  {
    variants: {
      size: {
        sm: "text-sm",
        default: "text-sm sm:text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export type TestimonialCardRootVariantProps = VariantProps<typeof testimonialCardRootVariants>;
export type TestimonialCardQuoteVariantProps = VariantProps<typeof testimonialCardQuoteVariants>;

export interface TestimonialCardRootProps
  extends React.ComponentPropsWithoutRef<"article">, TestimonialCardRootVariantProps {}

export type TestimonialCardHeaderProps = React.ComponentPropsWithoutRef<"div">;

export type TestimonialCardStampProps = React.ComponentPropsWithoutRef<"span">;

export interface TestimonialCardQuoteProps
  extends React.ComponentPropsWithoutRef<"blockquote">, TestimonialCardQuoteVariantProps {}

export type TestimonialCardFooterProps = React.ComponentPropsWithoutRef<"footer">;

export interface TestimonialCardAvatarProps extends React.ComponentPropsWithoutRef<"img"> {
  readonly src: string;
  readonly alt: string;
}

export interface TestimonialCardAuthorProps extends React.ComponentPropsWithoutRef<"div"> {
  readonly name: string;
  readonly headline?: string | null;
}
