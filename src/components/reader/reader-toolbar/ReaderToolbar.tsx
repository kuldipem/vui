import { cn } from "cn";
import {
  AlignCenter,
  Contrast,
  Eye,
  FileText,
  Maximize,
  MoveHorizontal,
  SunMoon,
} from "lucide-react";
import type React from "react";

import { TabFilter, type TabFilterOption } from "../../tabs";
import { Button } from "../../ui/button";
import {
  DEFAULT_READER_TOOLBAR_LABELS,
  type ReaderToolbarLabels,
  type ReaderToolbarProps,
  type ReadingMode,
  type ReadingWidth,
} from "./types";

function resolveCurrentMode(isDistractionFree: boolean, isFullscreen: boolean): ReadingMode {
  if (!isDistractionFree) {
    return "normal";
  }
  return isFullscreen ? "zen-fullscreen" : "zen";
}

function mergeLabels(overrides?: Partial<ReaderToolbarLabels>): ReaderToolbarLabels {
  if (!overrides) {
    return DEFAULT_READER_TOOLBAR_LABELS;
  }
  return {
    ...DEFAULT_READER_TOOLBAR_LABELS,
    ...overrides,
    fontSizes: {
      ...DEFAULT_READER_TOOLBAR_LABELS.fontSizes,
      ...overrides.fontSizes,
    },
  };
}

/**
 * Reusable reader console toolbar composed from `TabFilter` and `Button` primitives:
 * width, font size, reading mode, high contrast, and surface inversion controls.
 */
export const ReaderToolbar = ({
  width,
  onWidthChange,
  fontSize,
  onDecreaseFont,
  onIncreaseFont,
  isDistractionFree,
  isFullscreen,
  onModeChange,
  isHighContrast,
  onToggleHighContrast,
  isInverted,
  onToggleInverted,
  labels: labelOverrides,
  className,
}: ReaderToolbarProps): React.JSX.Element => {
  const labels = mergeLabels(labelOverrides);
  const currentMode = resolveCurrentMode(isDistractionFree, isFullscreen);
  const fontLabel = labels.fontSizes[fontSize];

  const widthOptions: readonly TabFilterOption<ReadingWidth>[] = [
    {
      id: "full",
      label: labels.fullWidth,
      icon: <MoveHorizontal className="size-3.5" aria-hidden="true" />,
    },
    {
      id: "narrow",
      label: labels.narrow,
      icon: <AlignCenter className="size-3.5" aria-hidden="true" />,
    },
  ];

  const modeOptions: readonly TabFilterOption<ReadingMode>[] = [
    {
      id: "normal",
      label: labels.modeNormal,
      icon: <FileText className="size-3.5" aria-hidden="true" />,
    },
    {
      id: "zen",
      label: labels.modeZen,
      icon: <Eye className="size-3.5" aria-hidden="true" />,
    },
    {
      id: "zen-fullscreen",
      label: labels.modeFullscreen,
      icon: <Maximize className="size-3.5" aria-hidden="true" />,
    },
  ];

  return (
    <div
      data-slot="reader-toolbar"
      className={cn(
        "reader-toolbar flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap",
        className,
      )}
      data-reader-contrast={isHighContrast ? "high" : "normal"}
    >
      <TabFilter
        label={labels.fullWidthAria}
        value={width}
        options={widthOptions}
        onChange={onWidthChange}
        variant="muted"
        listClassName="h-8 p-0.5 backdrop-blur-xs"
        triggerClassName="px-2.5 py-1"
      />

      <div className="inline-flex h-8 items-center rounded-full border border-border bg-muted/70 p-0.5 text-xs shadow-xs">
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={onDecreaseFont}
          disabled={fontSize === "sm"}
          title={labels.decreaseFont}
          aria-label={labels.decreaseFont}
          className="cursor-pointer rounded-full font-bold"
        >
          A-
        </Button>
        <span
          className="inline-flex h-full w-14 shrink-0 items-center justify-center font-mono text-[0.6875rem] font-bold tracking-wider text-primary uppercase"
          aria-label={labels.currentFontAria(fontLabel)}
        >
          {fontLabel}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={onIncreaseFont}
          disabled={fontSize === "lg"}
          title={labels.increaseFont}
          aria-label={labels.increaseFont}
          className="cursor-pointer rounded-full font-bold"
        >
          A+
        </Button>
      </div>

      <TabFilter
        label={labels.modeNormalTitle}
        value={currentMode}
        options={modeOptions}
        onChange={onModeChange}
        variant="muted"
        listClassName="h-8 p-0.5"
        triggerClassName="px-2.5 py-1"
      />

      <Button
        type="button"
        variant={isHighContrast ? "default" : "outline"}
        size="sm"
        onClick={onToggleHighContrast}
        title={labels.highContrastTitle}
        aria-label={labels.highContrastTitle}
        aria-pressed={isHighContrast}
        className="h-8 cursor-pointer rounded-full px-3 font-mono text-xs"
      >
        <Contrast className="size-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">{labels.highContrast}</span>
      </Button>

      <Button
        type="button"
        variant={isInverted ? "default" : "outline"}
        size="sm"
        onClick={onToggleInverted}
        title={labels.inverseTitle}
        aria-label={labels.inverseTitle}
        aria-pressed={isInverted}
        className="h-8 cursor-pointer rounded-full px-3 font-mono text-xs"
      >
        <SunMoon className="size-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">{labels.inverse}</span>
      </Button>
    </div>
  );
};
