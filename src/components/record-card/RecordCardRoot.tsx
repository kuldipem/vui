import { cn } from "cn";
import type React from "react";
import { recordCardRootVariants, type RecordCardVariant } from "./types";

export type RecordCardRootProps = {
  readonly variant?: RecordCardVariant;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Responsive two-column archival ledger row container. */
export const RecordCardRoot = ({
  variant = "primary",
  className,
  children,
}: RecordCardRootProps): React.JSX.Element => (
  <article
    data-slot="record-card"
    data-variant={variant}
    className={cn(recordCardRootVariants(), className)}
  >
    {children}
  </article>
);
