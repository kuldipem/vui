import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";

import type React from "react";

export interface RecordCardBodyProps {
  readonly className?: string;
  readonly children: React.ReactNode;
}

export const RecordCardBody = ({ className, children }: RecordCardBodyProps): React.JSX.Element => (
  <div className={cn("mt-3 text-sm leading-relaxed", sectionGroupStyles.mutedText, className)}>
    {children}
  </div>
);
