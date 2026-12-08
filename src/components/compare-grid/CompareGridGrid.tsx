import { cn } from "cn";
import type React from "react";

export const CompareGridGrid = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => (
  <div className={cn("mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8", className)}>
    {children}
  </div>
);
