import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

export const cardGridVariants = cva("grid w-full", {
  variants: {
    columns: {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    },
    gap: {
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
    },
  },
  defaultVariants: {
    columns: 2,
    gap: "md",
  },
});

export type CardGridVariantProps = VariantProps<typeof cardGridVariants>;
export type CardGridColumns = NonNullable<CardGridVariantProps["columns"]>;
export type CardGridGap = NonNullable<CardGridVariantProps["gap"]>;

export type CardGridProps = CardGridVariantProps & {
  readonly children: React.ReactNode;
  readonly className?: string;
};
