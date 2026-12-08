import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

export const compareGridColumnsVariants = cva("mt-12 grid grid-cols-1 lg:grid-cols-2", {
  variants: {
    gap: {
      md: "gap-6 lg:gap-8",
      lg: "gap-8 lg:gap-12",
    },
  },
  defaultVariants: {
    gap: "lg",
  },
});

export const compareGridColumnVariants = cva("rounded-2xl border", {
  variants: {
    padding: {
      compact: "p-5 sm:p-6",
      default: "p-6 sm:p-8",
    },
  },
  defaultVariants: {
    padding: "default",
  },
});

export const compareGridItemVariants = cva("flex items-start", {
  variants: {
    size: {
      sm: "gap-3.5",
      md: "gap-4",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

export type CompareGridTone = "default" | "destructive";

export const compareGridItemIconVariants = cva(
  "mt-0.5 flex shrink-0 items-center justify-center rounded-xl border",
  {
    variants: {
      size: {
        sm: "size-7",
        md: "size-8",
      },
      tone: {
        default: "",
        destructive: "text-destructive",
      },
    },
    defaultVariants: {
      size: "sm",
      tone: "default",
    },
  },
);

export const compareGridItemLabelVariants = cva("font-mono font-bold", {
  variants: {
    size: {
      sm: "text-xs sm:text-sm",
      md: "text-sm sm:text-base",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

export const compareGridCalloutVariants = cva(
  "mt-12 rounded-xl border text-center font-mono text-xs",
  {
    variants: {
      padding: {
        compact: "p-4",
        default: "p-4 sm:p-6",
      },
    },
    defaultVariants: {
      padding: "default",
    },
  },
);

export type CompareGridColumnsProps = VariantProps<typeof compareGridColumnsVariants> & {
  readonly className?: string;
  readonly children: React.ReactNode;
};

export type CompareGridColumnProps = VariantProps<typeof compareGridColumnVariants> & {
  readonly className?: string;
  readonly children: React.ReactNode;
};

export type CompareGridItemProps = VariantProps<typeof compareGridItemVariants> & {
  readonly icon?: React.ReactNode;
  readonly tone?: CompareGridTone;
  readonly highlight?: boolean;
  readonly label?: string;
  readonly description: string;
  readonly className?: string;
};

export type CompareGridCalloutProps = VariantProps<typeof compareGridCalloutVariants> & {
  readonly label: string;
  readonly className?: string;
  readonly children: React.ReactNode;
};
