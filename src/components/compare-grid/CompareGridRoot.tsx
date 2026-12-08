import { cn } from "cn";
import type React from "react";

export const CompareGridRoot = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => (
  <div data-slot="compare-grid" className={cn("w-full", className)}>
    {children}
  </div>
);
