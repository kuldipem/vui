import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

export const mediaGridVariants = cva("w-full", {
  variants: {
    layout: {
      masonry: "[column-fill:balance]",
      grid: "grid",
    },
    columns: {
      2: "",
      3: "",
      4: "",
    },
    gap: {
      none: "gap-0",
      sm: "gap-2 sm:gap-2.5",
      md: "gap-4",
      lg: "gap-6",
    },
  },
  compoundVariants: [
    { layout: "masonry", columns: 2, className: "columns-1 sm:columns-2" },
    {
      layout: "masonry",
      columns: 3,
      className: "columns-1 sm:columns-2 lg:columns-3",
    },
    {
      layout: "masonry",
      columns: 4,
      className: "columns-1 sm:columns-2 lg:columns-3 xl:columns-4",
    },
    { layout: "masonry", gap: "none", className: "[&>*]:mb-0" },
    { layout: "masonry", gap: "sm", className: "[&>*]:mb-2 sm:[&>*]:mb-2.5" },
    { layout: "masonry", gap: "md", className: "[&>*]:mb-4" },
    { layout: "masonry", gap: "lg", className: "[&>*]:mb-6" },
    { layout: "grid", columns: 2, className: "grid-cols-1 sm:grid-cols-2" },
    {
      layout: "grid",
      columns: 3,
      className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    },
    {
      layout: "grid",
      columns: 4,
      className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    },
  ],
  defaultVariants: {
    layout: "masonry",
    columns: 4,
    gap: "sm",
  },
});

export const mediaCardRootVariants = cva(
  "group/media-card relative block w-full overflow-hidden text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "border border-border bg-card text-card-foreground hover:border-primary/40",
        muted: "bg-muted text-foreground",
        outline: "border border-border bg-background text-foreground hover:border-primary/40",
        editorial: "bg-muted text-foreground",
      },
      rounded: {
        none: "rounded-none",
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
      },
      elevation: {
        none: "shadow-none",
        sm: "shadow-xs hover:shadow-lg",
        md: "shadow-sm hover:shadow-xl",
      },
      fit: {
        masonry: "break-inside-avoid",
        grid: "flex h-full flex-col",
      },
    },
    defaultVariants: {
      variant: "editorial",
      rounded: "xl",
      elevation: "sm",
      fit: "masonry",
    },
  },
);

export const mediaCardMediaVariants = cva("relative w-full overflow-hidden bg-muted", {
  variants: {
    aspectRatio: {
      auto: "",
      square: "aspect-square",
      landscape: "aspect-[4/3]",
      portrait: "aspect-[4/5]",
      video: "aspect-video",
    },
  },
  defaultVariants: {
    aspectRatio: "auto",
  },
});

export const mediaCardOverlayVariants = cva(
  "flex flex-col justify-end transition-opacity duration-300",
  {
    variants: {
      reveal: {
        hover:
          "absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 opacity-0 group-hover/media-card:opacity-100 group-focus-visible/media-card:opacity-100 sm:p-5",
        always:
          "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 opacity-100 sm:p-5",
        none: "hidden",
      },
    },
    defaultVariants: {
      reveal: "hover",
    },
  },
);

export const mediaCardBodyVariants = cva("flex flex-col gap-1.5", {
  variants: {
    padding: {
      compact: "p-3.5",
      default: "p-4 sm:p-5",
    },
  },
  defaultVariants: {
    padding: "default",
  },
});

export type MediaGridVariantProps = VariantProps<typeof mediaGridVariants>;
export type MediaCardRootVariantProps = VariantProps<typeof mediaCardRootVariants>;
export type MediaCardMediaVariantProps = VariantProps<typeof mediaCardMediaVariants>;
export type MediaCardOverlayVariantProps = VariantProps<typeof mediaCardOverlayVariants>;
export type MediaCardBodyVariantProps = VariantProps<typeof mediaCardBodyVariants>;

export type MediaGridLayout = NonNullable<MediaGridVariantProps["layout"]>;
export type MediaGridColumns = NonNullable<MediaGridVariantProps["columns"]>;
export type MediaGridGap = NonNullable<MediaGridVariantProps["gap"]>;

export type MediaCardVariant = NonNullable<MediaCardRootVariantProps["variant"]>;
export type MediaCardRounded = NonNullable<MediaCardRootVariantProps["rounded"]>;
export type MediaCardElevation = NonNullable<MediaCardRootVariantProps["elevation"]>;
export type MediaCardFit = NonNullable<MediaCardRootVariantProps["fit"]>;
export type MediaCardAspectRatio = NonNullable<MediaCardMediaVariantProps["aspectRatio"]>;
export type MediaCardOverlayReveal = NonNullable<MediaCardOverlayVariantProps["reveal"]>;
export type MediaCardBodyPadding = NonNullable<MediaCardBodyVariantProps["padding"]>;

export type MediaGridProps = MediaGridVariantProps & {
  readonly children: React.ReactNode;
  readonly className?: string;
};
