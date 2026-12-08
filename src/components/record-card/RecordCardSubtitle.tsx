import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";

export type RecordCardSubtitleProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

export const RecordCardSubtitle = ({
  className,
  children,
}: RecordCardSubtitleProps): React.JSX.Element => (
  <p className={cn("mt-0.5 font-mono text-xs", sectionGroupStyles.mutedText, className)}>
    {children}
  </p>
);
