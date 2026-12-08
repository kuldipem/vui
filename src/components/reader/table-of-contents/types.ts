import type { ReactNode } from "react";
import type { ReaderTocLabels } from "../labels";

export type TocItem = {
  readonly id: string;
  readonly title: string;
  readonly level: 2 | 3;
};

export type TableOfContentsProps = {
  readonly items: readonly TocItem[];
  readonly activeId: string;
  readonly scrollProgress: number;
  readonly onSelectHeading?: (id: string) => void;
  readonly onToggleZen?: () => void;
  readonly shareUrl?: string;
  readonly className?: string;
  readonly showActions?: boolean;
  /** Optional footer slot below the action rail (e.g. a download link). */
  readonly footer?: ReactNode;
  readonly labels?: Partial<ReaderTocLabels>;
};
