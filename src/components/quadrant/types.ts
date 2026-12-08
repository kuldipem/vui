import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

export const quadrantGridVariants = cva(
  "grid grid-cols-1 gap-px overflow-hidden border shadow-xs md:grid-cols-2",
  {
    variants: {
      rounded: {
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
      },
    },
    defaultVariants: {
      rounded: "2xl",
    },
  },
);

export const quadrantCardVariants = cva(
  "group relative flex min-h-64 flex-col justify-between transition-colors",
  {
    variants: {
      padding: {
        compact: "p-5 sm:p-6",
        normal: "p-6 sm:p-8",
        relaxed: "p-6 sm:p-8",
      },
    },
    defaultVariants: {
      padding: "normal",
    },
  },
);

export const quadrantCardMarginVariants = cva("", {
  variants: {
    padding: {
      compact: "mt-5",
      normal: "mt-6",
      relaxed: "mt-8",
    },
  },
  defaultVariants: {
    padding: "normal",
  },
});

export type QuadrantGridVariantProps = VariantProps<typeof quadrantGridVariants>;
export type QuadrantCardVariantProps = VariantProps<typeof quadrantCardVariants>;

export type QuadrantRounded = NonNullable<QuadrantGridVariantProps["rounded"]>;
export type QuadrantPadding = NonNullable<QuadrantCardVariantProps["padding"]>;

export type QuadrantGridProps = QuadrantGridVariantProps & {
  children: React.ReactNode;
  columns?: 2;
  className?: string;
  testId?: string;
};

export type QuadrantCardProps = QuadrantCardVariantProps & {
  tag: string;
  icon?: React.ReactNode;
  headerAccessory?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  footerBorder?: boolean;
  className?: string;
  testId?: string;
};
