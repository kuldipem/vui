import { cn } from "cn";
import type React from "react";

export type RecordCardFooterProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

export const RecordCardFooter = ({
  className,
  children,
}: RecordCardFooterProps): React.JSX.Element => (
  <div className={cn("mt-4 flex flex-wrap items-center gap-2", className)}>{children}</div>
);
