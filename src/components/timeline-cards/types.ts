import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

export const timelineMarkerVariants = cva(
  "absolute left-4 z-20 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border shadow-2xs md:left-1/2",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-primary",
        primary: "border-primary bg-primary text-primary-foreground ring-4 ring-primary/15",
        "primary-dark":
          "border-primary-dark bg-primary-dark text-primary-dark-foreground ring-4 ring-primary-dark/15",
        secondary:
          "border-secondary bg-secondary text-secondary-foreground ring-4 ring-secondary/15",
        muted: "border-border bg-muted text-foreground",
        accent: "border-border bg-accent text-accent-foreground",
        destructive:
          "border-destructive bg-destructive text-destructive-foreground ring-4 ring-destructive/15",
        transparent: "border-border bg-transparent text-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineMarkerPulseVariants = cva(
  "absolute inset-0 animate-[ping_2.5s_ease-in-out_infinite] rounded-full ring-2 motion-reduce:animate-none",
  {
    variants: {
      variant: {
        default: "hidden",
        primary: "ring-primary/40",
        "primary-dark": "ring-primary-dark/40",
        secondary: "ring-secondary/40",
        muted: "hidden",
        accent: "hidden",
        destructive: "ring-destructive/40",
        transparent: "hidden",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineBadgeVariants = cva(
  "group relative overflow-hidden rounded-xl border p-5 shadow-2xs transition-all duration-300 hover:shadow-sm sm:p-6",
  {
    variants: {
      variant: {
        default: "border-border bg-card/90 hover:border-border/80 hover:bg-card",
        primary: "border-primary/70 bg-primary text-primary-foreground",
        "primary-dark": "border-primary-dark/70 bg-primary-dark text-primary-dark-foreground",
        secondary: "border-secondary/70 bg-secondary text-secondary-foreground",
        muted: "border-border bg-muted text-muted-foreground hover:bg-muted/80",
        accent: "border-border bg-accent text-accent-foreground hover:bg-accent/80",
        destructive: "border-destructive/70 bg-destructive text-destructive-foreground",
        transparent: "border-border/60 bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineBadgeShimmerVariants = cva(
  "pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] transition-transform duration-700 group-hover:translate-x-[200%]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-transparent via-primary/5 to-transparent",
        primary: "bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent",
        "primary-dark":
          "bg-gradient-to-r from-transparent via-primary-dark-foreground/10 to-transparent",
        secondary: "bg-gradient-to-r from-transparent via-secondary-foreground/10 to-transparent",
        muted: "bg-gradient-to-r from-transparent via-foreground/5 to-transparent",
        accent: "bg-gradient-to-r from-transparent via-accent-foreground/10 to-transparent",
        destructive:
          "bg-gradient-to-r from-transparent via-destructive-foreground/10 to-transparent",
        transparent: "bg-gradient-to-r from-transparent via-primary/5 to-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineBadgeGradientVariants = cva(
  "pointer-events-none absolute right-0 bottom-0 left-0 h-10 rounded-b-xl",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-t from-muted/60 to-transparent",
        primary: "bg-gradient-to-t from-foreground/10 to-transparent",
        "primary-dark": "bg-gradient-to-t from-foreground/10 to-transparent",
        secondary: "bg-gradient-to-t from-foreground/10 to-transparent",
        muted: "bg-gradient-to-t from-background/40 to-transparent",
        accent: "bg-gradient-to-t from-foreground/5 to-transparent",
        destructive: "bg-gradient-to-t from-foreground/10 to-transparent",
        transparent: "bg-gradient-to-t from-muted/30 to-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineBadgeLabelVariants = cva(
  "relative mb-1 block font-mono text-xs font-bold tracking-widest uppercase",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        primary: "text-primary-foreground/75",
        "primary-dark": "text-primary-dark-foreground/75",
        secondary: "text-secondary-foreground/75",
        muted: "text-muted-foreground",
        accent: "text-accent-foreground/75",
        destructive: "text-destructive-foreground/75",
        transparent: "text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineBadgeValueVariants = cva(
  "relative font-mono text-sm font-semibold sm:text-base",
  {
    variants: {
      variant: {
        default: "text-foreground",
        primary: "text-primary-foreground",
        "primary-dark": "text-primary-dark-foreground",
        secondary: "text-secondary-foreground",
        muted: "text-foreground",
        accent: "text-accent-foreground",
        destructive: "text-destructive-foreground",
        transparent: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const timelineBadgeDotVariants = cva("block size-1.5 rounded-full", {
  variants: {
    variant: {
      default: "bg-border/70 last:bg-border/30 nth-2:bg-border/50",
      primary:
        "bg-primary-foreground/25 last:bg-primary-foreground/10 nth-2:bg-primary-foreground/15",
      "primary-dark":
        "bg-primary-dark-foreground/25 last:bg-primary-dark-foreground/10 nth-2:bg-primary-dark-foreground/15",
      secondary:
        "bg-secondary-foreground/25 last:bg-secondary-foreground/10 nth-2:bg-secondary-foreground/15",
      muted: "bg-muted-foreground/30 last:bg-muted-foreground/10 nth-2:bg-muted-foreground/20",
      accent: "bg-accent-foreground/25 last:bg-accent-foreground/10 nth-2:bg-accent-foreground/15",
      destructive:
        "bg-destructive-foreground/25 last:bg-destructive-foreground/10 nth-2:bg-destructive-foreground/15",
      transparent: "bg-border/70 last:bg-border/30 nth-2:bg-border/50",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const timelineContentVariants = cva("order-2 pl-12 md:w-1/2", {
  variants: {
    align: {
      left: "md:order-2 md:pr-0 md:pl-16",
      right: "md:order-1 md:pr-16 md:pl-0 md:text-right",
    },
  },
  defaultVariants: {
    align: "left",
  },
});

export const timelineContentAccentVariants = cva(
  "absolute top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-primary/60 via-primary/30 to-transparent transition-all duration-300 group-hover/card:from-primary/90",
  {
    variants: {
      align: {
        left: "left-4",
        right: "right-4 md:right-4 md:left-auto",
      },
    },
    defaultVariants: {
      align: "left",
    },
  },
);

export type TimelineVariantProps = VariantProps<typeof timelineMarkerVariants>;
export type TimelineVariant = NonNullable<TimelineVariantProps["variant"]>;
export type TimelineContentAlign = NonNullable<
  VariantProps<typeof timelineContentVariants>["align"]
>;

export const resolveTimelineVariant = (
  variant?: TimelineVariant,
  isPrimary?: boolean,
  isSecondary?: boolean,
): TimelineVariant => {
  if (variant) {
    return variant;
  }
  if (isPrimary) {
    return "primary";
  }
  if (isSecondary) {
    return "secondary";
  }
  return "default";
};

/**
 * Media asset structure for timeline node media preview.
 */
export interface TimelineCardMediaData {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt?: string;
  caption?: string;
}

/**
 * Properties for the circular center timeline node marker.
 */
export type TimelineCardMarkerProps = TimelineVariantProps & {
  yearShort?: string;
  icon?: React.ReactNode;
  isPrimary?: boolean;
  isSecondary?: boolean;
  className?: string;
};

/**
 * Properties for the timeline card narrative text block.
 */
export interface TimelineCardContentProps {
  year?: string;
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  linkUrl?: string;
  linkLabel?: string;
  align?: TimelineContentAlign;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Properties for the timeline card media toggle trigger and preview figure.
 */
export interface TimelineCardMediaProps {
  media: TimelineCardMediaData;
  mediaAlt?: string;
  mediaCaption?: string;
  isPrimary?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
  hideMediaLabel?: string;
  watchClipLabel?: string;
  viewPhotoLabel?: string;
  className?: string;
}

/**
 * Properties for the stylized metadata badge card.
 */
export type TimelineCardBadgeProps = TimelineVariantProps & {
  label: string;
  value: string;
  isPrimary?: boolean;
  isSecondary?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/**
 * Properties for the responsive alternating timeline card wrapper.
 */
export interface TimelineCardRootProps {
  isEven?: boolean;
  marker?: React.ReactNode;
  content?: React.ReactNode;
  badge?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Convenience props for rendering a complete timeline card directly.
 */
export type TimelineCardProps = TimelineVariantProps & {
  isEven?: boolean;
  year?: string;
  yearShort?: string;
  icon?: React.ReactNode;
  isPrimary?: boolean;
  isSecondary?: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  linkUrl?: string;
  linkLabel?: string;
  badgeLabel: string;
  badgeValue: string;
  media?: TimelineCardMediaData;
  mediaAlt?: string;
  mediaCaption?: string;
  hideMediaLabel?: string;
  watchClipLabel?: string;
  viewPhotoLabel?: string;
  className?: string;
};
