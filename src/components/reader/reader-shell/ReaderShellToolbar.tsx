import { useScrollThreshold } from "@vedhaslabs/hooks/react";
import { cn } from "cn";
import { BookOpen, ChevronRight, Eye, type LucideIcon } from "lucide-react";
import { Fragment, type ReactNode } from "react";

import { getScrollBehavior } from "@vedhaslabs/hooks";
import { ReaderToolbar } from "../reader-toolbar";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { mergeReaderLabels, type PartialReaderLabels } from "../labels";
import { ReaderTransition } from "../ReaderTransition";
import { useReaderShell } from "./useReaderShell";

const STICKY_THRESHOLD_PX = 400;

export type ReaderShellToolbarProps = {
  readonly title: string;
  readonly icon?: LucideIcon;
  readonly meta?: readonly ReactNode[];
  readonly stickyBar?: ReactNode;
  readonly showStickyHeader?: boolean;
  readonly showProgressBar?: boolean;
  readonly labels?: PartialReaderLabels["toolbar"];
};

function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}

const MetaItems = ({
  meta,
  itemClassName,
}: {
  readonly meta?: readonly ReactNode[];
  readonly itemClassName?: string;
}) => (
  <>
    {meta?.map((item, index) => (
      <Fragment key={index}>
        <span aria-hidden="true">·</span>
        <span className={itemClassName}>{item}</span>
      </Fragment>
    ))}
  </>
);

/**
 * Reader toolbar coordinator: reading-progress hairline, optional sticky bar in
 * normal mode, and the transition between standard options and the zen header.
 */
export const ReaderShellToolbar = (props: ReaderShellToolbarProps) => {
  const shell = useReaderShell();
  const labels = mergeReaderLabels({ toolbar: props.labels }).toolbar;
  const Icon = props.icon ?? BookOpen;

  const showProgress = props.showProgressBar ?? true;
  const showSticky = props.showStickyHeader ?? true;
  const isStickyVisible = useScrollThreshold(STICKY_THRESHOLD_PX);

  const progressLabel = labels.pctRead(shell.scrollProgress);

  const toolbarControls = (
    <ReaderToolbar
      width={shell.width}
      onWidthChange={shell.onWidthChange}
      fontSize={shell.fontSize}
      onDecreaseFont={shell.onDecreaseFont}
      onIncreaseFont={shell.onIncreaseFont}
      isDistractionFree={shell.isDistractionFree}
      isFullscreen={shell.isFullscreen}
      onModeChange={(mode) => {
        void shell.onModeChange(mode);
      }}
      isHighContrast={shell.isHighContrast}
      onToggleHighContrast={shell.onToggleHighContrast}
      isInverted={shell.isInverted}
      onToggleInverted={() => {
        void shell.onToggleInverted();
      }}
      labels={labels.toolbar}
    />
  );

  const defaultStickyBar = showSticky ? (
    <div
      aria-label={labels.telemetryHeaderAria}
      className={cn(
        "fixed top-0 right-0 left-0 z-40 border-b border-border bg-background/95 shadow-xs backdrop-blur-md transition-all duration-200",
        isStickyVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2 text-xs">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={scrollToTop}
            className="h-auto cursor-pointer truncate px-1 py-0.5 font-bold text-foreground hover:text-primary"
            title={labels.scrollToTop}
          >
            {props.title}
          </Button>
          {shell.activeHeadingTitle ? (
            <>
              <ChevronRight
                className="size-3 shrink-0 text-muted-foreground/60"
                aria-hidden="true"
              />
              <span className="hidden truncate text-muted-foreground md:inline">
                {shell.activeHeadingTitle}
              </span>
            </>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2 text-xs">
          <Badge
            variant="secondary"
            className="border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[0.6875rem] font-bold text-primary"
          >
            {labels.pctRead(Math.round(shell.scrollProgress))}
          </Badge>

          <div className="hidden items-center rounded-full border border-border bg-muted/70 p-0.5 shadow-xs sm:inline-flex">
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={shell.onDecreaseFont}
              disabled={shell.fontSize === "sm"}
              aria-label={labels.toolbar.decreaseFont}
              title={labels.toolbar.decreaseFont}
              className="cursor-pointer rounded-full font-bold"
            >
              A-
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={shell.onIncreaseFont}
              disabled={shell.fontSize === "lg"}
              aria-label={labels.toolbar.increaseFont}
              title={labels.toolbar.increaseFont}
              className="cursor-pointer rounded-full font-bold"
            >
              A+
            </Button>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              void shell.onModeChange("zen");
            }}
            aria-label={labels.toolbar.modeZenTitle}
            title={labels.toolbar.modeZenTitle}
            className="h-8 cursor-pointer rounded-full px-3 text-xs font-semibold"
          >
            <Eye className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{labels.toolbar.modeZen}</span>
          </Button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      {shell.isDistractionFree ? null : (props.stickyBar ?? defaultStickyBar)}

      {showProgress ? (
        <progress
          className="fixed top-0 left-0 z-50 h-0.5 w-full appearance-none transition-all duration-150 [&::-moz-progress-bar]:bg-primary/85 [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-primary/85"
          value={shell.scrollProgress}
          max={100}
          aria-label={labels.progressAria}
        />
      ) : null}

      <ReaderTransition.Toolbar
        isDistractionFree={shell.isDistractionFree}
        isHighContrast={shell.isHighContrast}
        isInverted={shell.isInverted}
      >
        {shell.isDistractionFree ? (
          <header className="reader-toolbar-shell sticky top-0 z-40 border-b border-border bg-background/95 px-4 py-2.5 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
              <div className="min-w-0 flex-1 sm:min-w-70">
                <div className="reader-telemetry flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                  <Icon className="size-3.5 text-primary" aria-hidden="true" />
                  <span className="font-bold tracking-wider text-primary uppercase">
                    {labels.zenTitle}
                  </span>
                  <MetaItems meta={props.meta} />
                  <span aria-hidden="true">·</span>
                  <span className="text-primary">{progressLabel}</span>
                </div>
                <h2
                  className="truncate text-sm font-bold text-foreground sm:text-base"
                  title={props.title}
                >
                  {props.title}
                </h2>
              </div>
              {toolbarControls}
            </div>
          </header>
        ) : (
          <section className="reader-toolbar-shell w-full border-b border-border bg-background/90 py-2.5">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="reader-telemetry flex items-center gap-2 text-xs text-muted-foreground">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                <span className="font-bold text-foreground">{labels.options}</span>
                <MetaItems meta={props.meta} />
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-primary">{progressLabel}</span>
              </div>
              {toolbarControls}
            </div>
          </section>
        )}
      </ReaderTransition.Toolbar>
    </>
  );
};
