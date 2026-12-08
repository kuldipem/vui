import { cva } from "class-variance-authority";

import type { VariantProps as TVariantProps } from "class-variance-authority";

export const variantsValues = {
  default: "bg-background text-foreground",
  primary: "bg-primary text-primary-foreground",
  "primary-dark": "bg-primary-dark text-primary-dark-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  muted: "bg-muted text-muted-foreground",
  accent: "bg-accent text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  transparent: "bg-transparent text-foreground",
};

export const variants = cva("", {
  variants: {
    variant: variantsValues,
  },
  defaultVariants: {
    variant: "default",
  },
});

export const padding = {
  compact: "py-12 sm:py-16",
  dense: "py-14 sm:py-18",
  default: "py-16 sm:py-20",
  comfortable: "py-18 sm:py-22",
  spacious: "py-20 sm:py-28",
  none: "py-0",
};

export const paddingVariants = cva("", {
  variants: {
    padding,
  },
  defaultVariants: {
    padding: "default",
  },
});

export const border = {
  default: "border-b border-border",
  top: "border-t border-border",
  y: "border-y border-border",
  x: "border-x border-border",
  all: "border border-border",
  none: "border-none",
};

export const borderVariants = cva("", {
  variants: {
    border,
  },
  defaultVariants: {
    border: "default",
  },
});

export const height = {
  default: "min-h-0 h-auto",
  screen: "min-h-screen",
  "viewport-75": "min-h-[75vh]",
  "viewport-60": "min-h-[60vh]",
  "viewport-50": "min-h-[50vh]",
  full: "h-full min-h-full",
};

export const heightVariants = cva("relative flex w-full flex-col", {
  variants: {
    height,
  },
  defaultVariants: {
    height: "default",
  },
});

export const sectionVariants = cva("relative flex w-full flex-col", {
  variants: {
    variant: variantsValues,
    padding,
    border,
    height,
  },
  defaultVariants: {
    variant: "default",
    height: "default",
    padding: "default",
    border: "default",
  },
});

export const width = {
  default: "max-w-7xl px-4 sm:px-6 lg:px-8",
  "5xl": "max-w-5xl px-4 sm:px-6 lg:px-8",
  "4xl": "max-w-4xl px-4 sm:px-6 lg:px-8",
  full: "px-4 sm:px-6 lg:px-8",
};

export const widthVariants = cva("mx-auto w-full", {
  variants: {
    width,
  },
  defaultVariants: {
    width: "default",
  },
});

export type VariantProps = TVariantProps<typeof variants>;
export type HeightVariantProps = TVariantProps<typeof heightVariants>;
export type WidthVariantProps = TVariantProps<typeof widthVariants>;
export type PaddingVariantProps = TVariantProps<typeof paddingVariants>;
export type BorderVariantProps = TVariantProps<typeof borderVariants>;

export type SectionVariantProps = TVariantProps<typeof sectionVariants>;

/**
 * Group-aware text, border, and focus-ring classes for elements inside a
 * `PageSection` (`group/page-section` + `data-variant`).
 *
 * Neutral surface variants (`default`, `secondary`, `muted`, `accent`,
 * `transparent`) use standard foreground/muted/primary/border tokens.
 * Solid/inverted variants (`primary`, `primary-dark`, `destructive`) inherit
 * `currentColor` from the section's `*-foreground` token to preserve contrast.
 */
export const sectionGroupStyles = {
  primaryText:
    "text-foreground group-data-[variant=primary]/page-section:text-current group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=destructive]/page-section:text-current",
  mutedText:
    "text-muted-foreground group-data-[variant=primary]/page-section:text-current/80 group-data-[variant=primary-dark]/page-section:text-current/80 group-data-[variant=destructive]/page-section:text-current/80",
  accentText:
    "text-primary group-data-[variant=primary]/page-section:text-current/90 group-data-[variant=primary-dark]/page-section:text-current/90 group-data-[variant=destructive]/page-section:text-current/90",
  outlineBadge:
    "group-data-[variant=primary]/page-section:border-current/30 group-data-[variant=primary]/page-section:text-current group-data-[variant=primary-dark]/page-section:border-current/30 group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=destructive]/page-section:border-current/30 group-data-[variant=destructive]/page-section:text-current",
  pillBadge:
    "border-border bg-background/80 text-primary group-data-[variant=primary]/page-section:border-current/30 group-data-[variant=primary]/page-section:bg-current/10 group-data-[variant=primary]/page-section:text-current group-data-[variant=primary-dark]/page-section:border-current/30 group-data-[variant=primary-dark]/page-section:bg-current/10 group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=destructive]/page-section:border-current/30 group-data-[variant=destructive]/page-section:bg-current/10 group-data-[variant=destructive]/page-section:text-current",
  subtleText:
    "text-muted-foreground/70 group-data-[variant=primary]/page-section:text-current/60 group-data-[variant=primary-dark]/page-section:text-current/60 group-data-[variant=destructive]/page-section:text-current/60",
  hairlineGrid:
    "border-border bg-border group-data-[variant=primary]/page-section:border-current/25 group-data-[variant=primary]/page-section:bg-current/25 group-data-[variant=primary-dark]/page-section:border-current/25 group-data-[variant=primary-dark]/page-section:bg-current/25 group-data-[variant=destructive]/page-section:border-current/25 group-data-[variant=destructive]/page-section:bg-current/25",
  quadrantCellSurface:
    "bg-card hover:bg-muted/40 group-data-[variant=primary]/page-section:bg-current/5 group-data-[variant=primary]/page-section:hover:bg-current/10 group-data-[variant=primary-dark]/page-section:bg-current/5 group-data-[variant=primary-dark]/page-section:hover:bg-current/10 group-data-[variant=destructive]/page-section:bg-current/5 group-data-[variant=destructive]/page-section:hover:bg-current/10",
  dividerBorder:
    "border-border group-data-[variant=primary]/page-section:border-current/20 group-data-[variant=primary-dark]/page-section:border-current/20 group-data-[variant=destructive]/page-section:border-current/20",
  focusRing:
    "focus-visible:ring-ring group-data-[variant=primary]/page-section:focus-visible:ring-current group-data-[variant=primary-dark]/page-section:focus-visible:ring-current group-data-[variant=destructive]/page-section:focus-visible:ring-current",
  buttonFocusRing:
    "focus-visible:border-ring focus-visible:ring-ring/50 group-data-[variant=primary]/page-section:focus-visible:border-current group-data-[variant=primary]/page-section:focus-visible:ring-current/50 group-data-[variant=primary-dark]/page-section:focus-visible:border-current group-data-[variant=primary-dark]/page-section:focus-visible:ring-current/50 group-data-[variant=destructive]/page-section:focus-visible:border-current group-data-[variant=destructive]/page-section:focus-visible:ring-current/50",
  buttonPrimary:
    "group-data-[variant=primary]/page-section:bg-primary-foreground group-data-[variant=primary]/page-section:text-primary group-data-[variant=primary]/page-section:hover:bg-primary-foreground/90 group-data-[variant=destructive]/page-section:bg-background group-data-[variant=destructive]/page-section:text-foreground group-data-[variant=destructive]/page-section:hover:bg-background/90",
  buttonPrimaryDark:
    "group-data-[variant=primary-dark]/page-section:bg-primary-dark-foreground group-data-[variant=primary-dark]/page-section:text-primary-dark group-data-[variant=primary-dark]/page-section:hover:bg-primary-dark-foreground/90",
  buttonSecondary:
    "group-data-[variant=secondary]/page-section:border group-data-[variant=secondary]/page-section:border-border group-data-[variant=secondary]/page-section:bg-background group-data-[variant=secondary]/page-section:text-foreground group-data-[variant=secondary]/page-section:hover:bg-background/80",
  buttonMuted:
    "group-data-[variant=muted]/page-section:border group-data-[variant=muted]/page-section:border-border group-data-[variant=muted]/page-section:bg-background group-data-[variant=muted]/page-section:text-foreground group-data-[variant=muted]/page-section:hover:bg-background/80",
  buttonAccent:
    "group-data-[variant=accent]/page-section:border group-data-[variant=accent]/page-section:border-border group-data-[variant=accent]/page-section:bg-background group-data-[variant=accent]/page-section:text-foreground group-data-[variant=accent]/page-section:hover:bg-background/80",
  buttonDestructive:
    "group-data-[variant=destructive]/page-section:bg-destructive-foreground group-data-[variant=destructive]/page-section:text-destructive group-data-[variant=destructive]/page-section:hover:bg-destructive-foreground/90",
  buttonOutline:
    "group-data-[variant=primary]/page-section:border-current/30 group-data-[variant=primary]/page-section:bg-transparent group-data-[variant=primary]/page-section:text-current group-data-[variant=primary]/page-section:hover:bg-current/10 group-data-[variant=primary]/page-section:hover:text-current group-data-[variant=primary-dark]/page-section:border-current/30 group-data-[variant=primary-dark]/page-section:bg-transparent group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=primary-dark]/page-section:hover:bg-current/10 group-data-[variant=primary-dark]/page-section:hover:text-current group-data-[variant=destructive]/page-section:border-current/30 group-data-[variant=destructive]/page-section:bg-transparent group-data-[variant=destructive]/page-section:text-current group-data-[variant=destructive]/page-section:hover:bg-current/10 group-data-[variant=destructive]/page-section:hover:text-current",
  buttonGhost:
    "group-data-[variant=primary]/page-section:text-current group-data-[variant=primary]/page-section:hover:bg-current/10 group-data-[variant=primary]/page-section:hover:text-current group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=primary-dark]/page-section:hover:bg-current/10 group-data-[variant=primary-dark]/page-section:hover:text-current group-data-[variant=destructive]/page-section:text-current group-data-[variant=destructive]/page-section:hover:bg-current/10 group-data-[variant=destructive]/page-section:hover:text-current",
  buttonLink:
    "group-data-[variant=primary]/page-section:text-current group-data-[variant=primary-dark]/page-section:text-current group-data-[variant=destructive]/page-section:text-current",
} as const;
