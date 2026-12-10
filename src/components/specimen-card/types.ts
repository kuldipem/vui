import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";

export const specimenCardRootVariants = cva(
  "group/specimen-card flex overflow-hidden border transition-all duration-300 group-data-[variant=destructive]/page-section:border-current/20 group-data-[variant=destructive]/page-section:bg-current/5 group-data-[variant=destructive]/page-section:text-current group-data-[variant=primary]/page-section:border-current/20 group-data-[variant=primary]/page-section:bg-current/5 group-data-[variant=primary]/page-section:text-current group-data-[variant=primary-dark]/page-section:border-current/20 group-data-[variant=primary-dark]/page-section:bg-current/5 group-data-[variant=primary-dark]/page-section:text-current",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground shadow-sm hover:shadow-md",
        muted: "border-border bg-muted/60 text-foreground hover:bg-muted/80",
        subtle: "border-transparent bg-muted/40 text-foreground hover:bg-muted/70",
        outline: "border-border bg-background text-foreground hover:bg-muted/30",
        transparent: "border-transparent bg-transparent text-foreground",
      },
      orientation: {
        vertical: "h-full flex-col",
        horizontal: "flex-col gap-5 sm:flex-row sm:items-center sm:gap-7",
      },
      rounded: {
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      orientation: "vertical",
      rounded: "2xl",
    },
  },
);

export const specimenCardMediaVariants = cva(
  "relative w-full overflow-hidden bg-muted group-data-[variant=destructive]/page-section:bg-current/10 group-data-[variant=primary]/page-section:bg-current/10 group-data-[variant=primary-dark]/page-section:bg-current/10",
  {
    variants: {
      aspectRatio: {
        video: "aspect-video",
        square: "aspect-square",
        portrait: "aspect-[4/5]",
        wide: "aspect-[21/9]",
        "4/3": "aspect-[4/3]",
        editorial: "aspect-[16/10] sm:aspect-[4/3]",
      },
      bordered: {
        true: "border-b",
        false: "border-b-0",
      },
    },
    defaultVariants: {
      aspectRatio: "video",
      bordered: true,
    },
  },
);

export const specimenCardContentVariants = cva("flex min-w-0 flex-1 flex-col gap-3", {
  variants: {
    padding: {
      none: "p-0",
      compact: "p-4",
      default: "p-6",
      spacious: "p-6 sm:p-8",
    },
  },
  defaultVariants: {
    padding: "default",
  },
});

export const specimenCardTitleVariants = cva("font-display font-bold tracking-tight", {
  variants: {
    size: {
      sm: "text-lg",
      default: "text-xl",
      lg: "text-2xl",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type SpecimenCardRootVariantProps = VariantProps<typeof specimenCardRootVariants>;
export type SpecimenCardMediaVariantProps = VariantProps<typeof specimenCardMediaVariants>;
export type SpecimenCardContentVariantProps = VariantProps<typeof specimenCardContentVariants>;
export type SpecimenCardTitleVariantProps = VariantProps<typeof specimenCardTitleVariants>;

export type SpecimenCardVariant = NonNullable<SpecimenCardRootVariantProps["variant"]>;
export type SpecimenCardOrientation = NonNullable<SpecimenCardRootVariantProps["orientation"]>;
export type SpecimenCardRounded = NonNullable<SpecimenCardRootVariantProps["rounded"]>;
export type SpecimenCardAspectRatio = NonNullable<SpecimenCardMediaVariantProps["aspectRatio"]>;
export type SpecimenCardPadding = NonNullable<SpecimenCardContentVariantProps["padding"]>;
export type SpecimenCardTitleSize = NonNullable<SpecimenCardTitleVariantProps["size"]>;
