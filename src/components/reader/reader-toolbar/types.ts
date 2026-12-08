export type ReadingWidth = "full" | "narrow";
export type ReadingFontSize = "sm" | "base" | "lg";
export type ReadingMode = "normal" | "zen" | "zen-fullscreen";

export type ReaderToolbarLabels = {
  readonly fullWidth: string;
  readonly fullWidthTitle: string;
  readonly fullWidthAria: string;
  readonly narrow: string;
  readonly narrowTitle: string;
  readonly narrowAria: string;
  readonly decreaseFont: string;
  readonly increaseFont: string;
  readonly fontSizes: Record<ReadingFontSize, string>;
  readonly currentFontAria: (sizeLabel: string) => string;
  readonly modeNormal: string;
  readonly modeNormalTitle: string;
  readonly modeZen: string;
  readonly modeZenTitle: string;
  readonly modeFullscreen: string;
  readonly modeFullscreenTitle: string;
  readonly highContrast: string;
  readonly highContrastTitle: string;
  readonly inverse: string;
  readonly inverseTitle: string;
};

export const DEFAULT_READER_TOOLBAR_LABELS: ReaderToolbarLabels = {
  fullWidth: "Full",
  fullWidthTitle: "Full reading width",
  fullWidthAria: "Switch to full reading width",
  narrow: "Narrow",
  narrowTitle: "Narrow editorial width",
  narrowAria: "Switch to narrow reading width",
  decreaseFont: "Decrease font size",
  increaseFont: "Increase font size",
  fontSizes: {
    sm: "Small",
    base: "Medium",
    lg: "Large",
  },
  currentFontAria: (sizeLabel) => `Current font size: ${sizeLabel}`,
  modeNormal: "Normal",
  modeNormalTitle: "Standard layout",
  modeZen: "Zen",
  modeZenTitle: "Distraction-free zen mode",
  modeFullscreen: "Focus",
  modeFullscreenTitle: "Fullscreen zen mode",
  highContrast: "Contrast",
  highContrastTitle: "Toggle high contrast",
  inverse: "Inverse",
  inverseTitle: "Toggle inverted reading surface",
};

export type ReaderToolbarProps = {
  readonly width: ReadingWidth;
  readonly onWidthChange: (width: ReadingWidth) => void;
  readonly fontSize: ReadingFontSize;
  readonly onDecreaseFont: () => void;
  readonly onIncreaseFont: () => void;
  readonly isDistractionFree: boolean;
  readonly isFullscreen: boolean;
  readonly onModeChange: (mode: ReadingMode) => void;
  readonly isHighContrast: boolean;
  readonly onToggleHighContrast: () => void;
  readonly isInverted: boolean;
  readonly onToggleInverted: () => void;
  readonly labels?: Partial<ReaderToolbarLabels>;
  readonly className?: string;
};
