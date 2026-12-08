import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

export const splitTrackColumnsVariants = cva("grid grid-cols-1 lg:grid-cols-2", {
  variants: {
    gap: {
      md: "gap-8 lg:gap-10",
      lg: "gap-10 lg:gap-14",
    },
  },
  defaultVariants: {
    gap: "lg",
  },
});

export const splitTrackSpecVariants = cva(
  "flex flex-col justify-between gap-1 border-b last:border-b-0 sm:flex-row sm:items-center sm:gap-4",
  {
    variants: {
      density: {
        compact: "py-2",
        default: "py-2.5",
      },
    },
    defaultVariants: {
      density: "default",
    },
  },
);

export type SplitTrackColumnsProps = VariantProps<typeof splitTrackColumnsVariants> & {
  readonly className?: string;
  readonly children: React.ReactNode;
};

export interface SplitTrackHeaderProps {
  readonly titleId?: string;
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly className?: string;
}

export type SplitTrackSpecProps = VariantProps<typeof splitTrackSpecVariants> & {
  readonly name: string;
  readonly detail: string;
  readonly className?: string;
};
