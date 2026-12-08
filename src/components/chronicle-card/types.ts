import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";

export const chronicleCardSurfaceVariants = cva(
  "relative overflow-hidden rounded-2xl border shadow-xs transition-all duration-300",
  {
    variants: {
      tone: {
        card: "border-border bg-card text-foreground hover:bg-muted/30",
        underlay:
          "border-primary-dark-foreground/15 bg-primary-dark text-primary-dark-foreground hover:border-primary-dark-foreground/30",
      },
      density: {
        compact: "min-h-[140px]",
        balanced: "min-h-[170px]",
        cinema: "min-h-[220px]",
      },
      layout: {
        grid: "flex flex-1 flex-col justify-between",
        timeline: "",
      },
    },
    defaultVariants: {
      tone: "card",
      density: "balanced",
      layout: "timeline",
    },
  },
);

export const chronicleCardBackdropBlurVariants = cva(
  "absolute inset-0 bg-cover bg-center blur-md transition-opacity duration-300",
  {
    variants: {
      tone: {
        card: "opacity-25",
        underlay: "opacity-35",
      },
    },
    defaultVariants: {
      tone: "card",
    },
  },
);

export const chronicleCardMediaBgVariants = cva(
  "absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-[1.02]",
  {
    variants: {
      imageFit: {
        contain: "object-contain object-right",
        cover: "object-cover object-right",
      },
    },
    defaultVariants: {
      imageFit: "contain",
    },
  },
);

export const chronicleCardGradientVariants = cva(
  "absolute inset-0 transition-colors duration-300",
  {
    variants: {
      tone: {
        card: "bg-linear-to-r from-card via-card/90 via-50% to-card/15",
        underlay: "bg-linear-to-r from-primary-dark via-primary-dark/85 via-50% to-primary-dark/25",
      },
    },
    defaultVariants: {
      tone: "card",
    },
  },
);

export const chronicleCardMediaButtonVariants = cva(
  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold shadow-md backdrop-blur-xs transition-transform duration-150 hover:scale-[1.02]",
  {
    variants: {
      tone: {
        card: "border-border bg-card/95 text-foreground hover:bg-card",
        underlay: "border-transparent bg-background/90 text-foreground hover:bg-background",
      },
    },
    defaultVariants: {
      tone: "card",
    },
  },
);

export const chronicleCardMetaVariants = cva(
  "flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs",
  {
    variants: {
      tone: {
        card: "text-muted-foreground",
        underlay: "text-primary-dark-foreground/80",
      },
    },
    defaultVariants: {
      tone: "card",
    },
  },
);

export const chronicleCardPillVariants = cva("inline-flex items-center font-semibold", {
  variants: {
    tone: {
      card: "bg-primary/10 text-primary",
      underlay: "bg-primary-dark-foreground/20 text-primary-dark-foreground backdrop-blur-xs",
    },
    shape: {
      pill: "rounded-full px-2 py-0.5 text-[10px]",
      tag: "rounded-md px-2 py-0.5 text-xs",
    },
  },
  defaultVariants: {
    tone: "card",
    shape: "pill",
  },
});

export const chronicleCardDividerVariants = cva("mt-2.5 h-px", {
  variants: {
    tone: {
      card: "bg-border",
      underlay: "bg-primary-dark-foreground/15",
    },
    layout: {
      grid: "w-full",
      timeline: "w-3/4",
    },
  },
  defaultVariants: {
    tone: "card",
    layout: "timeline",
  },
});

export const chronicleCardBodyVariants = cva("relative z-10 px-5 pt-3 pb-4 sm:px-6", {
  variants: {
    layout: {
      grid: "w-full",
      timeline: "w-full max-w-xl sm:max-w-2xl",
    },
    density: {
      compact: "",
      balanced: "",
      cinema: "",
    },
  },
  compoundVariants: [
    { layout: "timeline", density: "compact", class: "pr-0 sm:pr-0" },
    { layout: "timeline", density: "balanced", class: "pr-0 sm:pr-0" },
    { layout: "timeline", density: "cinema", class: "pr-0 sm:pr-0" },
  ],
  defaultVariants: {
    layout: "timeline",
    density: "balanced",
  },
});

export const chronicleCardTitleVariants = cva("font-bold tracking-tight", {
  variants: {
    density: {
      compact: "text-base sm:text-lg",
      balanced: "text-lg sm:text-xl",
      cinema: "text-lg sm:text-xl",
    },
  },
  defaultVariants: {
    density: "balanced",
  },
});

export const chronicleCardSubtextVariants = cva("", {
  variants: {
    tone: {
      card: "text-muted-foreground",
      underlay: "text-primary-dark-foreground/80",
    },
    emphasis: {
      normal: "",
      strong: "",
      subtle: "",
    },
  },
  compoundVariants: [
    { tone: "card", emphasis: "strong", class: "font-medium text-foreground" },
    {
      tone: "underlay",
      emphasis: "strong",
      class: "font-medium text-primary-dark-foreground",
    },
    {
      tone: "underlay",
      emphasis: "subtle",
      class: "text-primary-dark-foreground/70",
    },
  ],
  defaultVariants: {
    tone: "card",
    emphasis: "normal",
  },
});

export const chronicleCardAccentVariants = cva("", {
  variants: {
    tone: {
      card: "text-primary",
      underlay: "text-primary-dark-foreground",
    },
  },
  defaultVariants: {
    tone: "card",
  },
});

export type ChronicleCardTone = NonNullable<
  VariantProps<typeof chronicleCardSurfaceVariants>["tone"]
>;
export type ChronicleCardDensity = NonNullable<
  VariantProps<typeof chronicleCardSurfaceVariants>["density"]
>;
export type ChronicleCardLayout = NonNullable<
  VariantProps<typeof chronicleCardSurfaceVariants>["layout"]
>;
export type ChronicleCardImageFit = NonNullable<
  VariantProps<typeof chronicleCardMediaBgVariants>["imageFit"]
>;
export type ChronicleCardPillShape = NonNullable<
  VariantProps<typeof chronicleCardPillVariants>["shape"]
>;
