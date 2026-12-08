import type { RefObject } from "react";
import type { ReadingMode } from "../reader-toolbar";
import type { TocItem } from "../table-of-contents/types";
import type { ReaderSettings } from "../useReaderSettings";

export type ReaderShellContextValue = {
  width: ReaderSettings["width"];
  fontSize: ReaderSettings["fontSize"];
  isHighContrast: boolean;
  isInverted: boolean;
  isDistractionFree: boolean;
  isFullscreen: boolean;
  scrollProgress: number;

  onModeChange: (mode: ReadingMode) => Promise<void>;
  onToggleInverted: () => Promise<void>;
  onToggleHighContrast: () => void;
  onWidthChange: (width: ReaderSettings["width"]) => void;
  onDecreaseFont: () => void;
  onIncreaseFont: () => void;

  tocItems: readonly TocItem[];
  activeHeadingId: string;
  activeHeadingTitle: string;
  scrollToHeading: (id: string) => void;

  contentRef: RefObject<HTMLDivElement | null>;
  zenContainerRef: RefObject<HTMLDivElement | null>;
};
