import { cn } from "cn";
import type React from "react";

export const CompareGridItemList = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => <div className={cn("mt-6 space-y-5", className)}>{children}</div>;
