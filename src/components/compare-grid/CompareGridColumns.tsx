import { cn } from "cn";
import type React from "react";
import { compareGridColumnsVariants, type CompareGridColumnsProps } from "./types";

export const CompareGridColumns = ({
  gap,
  className,
  children,
}: CompareGridColumnsProps): React.JSX.Element => (
  <div className={cn(compareGridColumnsVariants({ gap }), className)}>{children}</div>
);
