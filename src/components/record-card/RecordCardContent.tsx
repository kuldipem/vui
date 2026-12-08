import { cn } from "cn";
import type React from "react";
import { recordCardBorderVariants, type RecordCardVariant } from "./types";

export type RecordCardContentProps = {
  readonly variant?: RecordCardVariant;
  readonly className?: string;
  readonly children: React.ReactNode;
};

export const RecordCardContent = ({
  variant,
  className,
  children,
}: RecordCardContentProps): React.JSX.Element => (
  <div
    className={cn(
      "min-w-0 border-l-2 pl-4 sm:pl-6",
      recordCardBorderVariants({ variant }),
      className,
    )}
  >
    {children}
  </div>
);
