import { DEFAULT_READER_TOOLBAR_LABELS, type ReaderToolbarLabels } from "./reader-toolbar";

export type ReaderTocLabels = {
  readonly navAria: string;
  readonly badge: string;
  readonly empty: string;
  readonly copyLink: string;
  readonly copiedLink: string;
  readonly share: string;
  readonly zen: string;
  readonly zenAria: string;
  readonly pctRead: (progress: number) => string;
};

export type ReaderShellToolbarLabels = {
  readonly options: string;
  readonly zenTitle: string;
  readonly telemetryHeaderAria: string;
  readonly progressAria: string;
  readonly scrollToTop: string;
  readonly pctRead: (progress: number) => string;
  readonly toolbar: ReaderToolbarLabels;
};

export type ReaderLabels = {
  readonly toolbar: ReaderShellToolbarLabels;
  readonly toc: ReaderTocLabels;
};

export const DEFAULT_READER_TOC_LABELS: ReaderTocLabels = {
  navAria: "Table of contents",
  badge: "Contents",
  empty: "No headings found",
  copyLink: "Copy link",
  copiedLink: "Copied",
  share: "Share",
  zen: "Zen",
  zenAria: "Enter zen reading mode",
  pctRead: (progress) => `${progress}% read`,
};

export const DEFAULT_READER_SHELL_TOOLBAR_LABELS: ReaderShellToolbarLabels = {
  options: "Reader options",
  zenTitle: "Zen mode",
  telemetryHeaderAria: "Reading progress bar",
  progressAria: "Reading progress",
  scrollToTop: "Scroll to top",
  pctRead: (progress) => `${progress}% read`,
  toolbar: DEFAULT_READER_TOOLBAR_LABELS,
};

export const DEFAULT_READER_LABELS: ReaderLabels = {
  toolbar: DEFAULT_READER_SHELL_TOOLBAR_LABELS,
  toc: DEFAULT_READER_TOC_LABELS,
};

export type PartialReaderLabels = {
  readonly toolbar?: Partial<Omit<ReaderShellToolbarLabels, "toolbar">> & {
    readonly toolbar?: Partial<ReaderToolbarLabels>;
  };
  readonly toc?: Partial<ReaderTocLabels>;
};

export function mergeReaderLabels(overrides?: PartialReaderLabels): ReaderLabels {
  if (!overrides) {
    return DEFAULT_READER_LABELS;
  }
  return {
    toolbar: {
      ...DEFAULT_READER_SHELL_TOOLBAR_LABELS,
      ...overrides.toolbar,
      toolbar: {
        ...DEFAULT_READER_TOOLBAR_LABELS,
        ...overrides.toolbar?.toolbar,
        fontSizes: {
          ...DEFAULT_READER_TOOLBAR_LABELS.fontSizes,
          ...overrides.toolbar?.toolbar?.fontSizes,
        },
      },
    },
    toc: {
      ...DEFAULT_READER_TOC_LABELS,
      ...overrides.toc,
    },
  };
}
