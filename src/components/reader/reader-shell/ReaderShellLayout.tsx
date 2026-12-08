import { cn } from "cn";

import { sanitizeHtml } from "@vedhaslabs/hooks";

import type { ReactNode } from "react";
import type { ReadingFontSize } from "../reader-toolbar";
import type { ReaderTocLabels } from "../labels";
import { ReaderTransition } from "../ReaderTransition";
import { TableOfContents } from "../table-of-contents";
import { useReaderShell } from "./useReaderShell";

const FONT_SIZE_CLASS = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
} as const satisfies Record<ReadingFontSize, string>;

const DEFAULT_CONTENT_CLASS = "prose max-w-none leading-relaxed text-foreground";

type ReaderShellLayoutContent =
  | { readonly content: ReactNode; readonly contentHtml?: never }
  | { readonly contentHtml: string; readonly content?: never };

export type ReaderShellLayoutProps = ReaderShellLayoutContent & {
  readonly header?: ReactNode;
  readonly footer?: ReactNode;
  readonly tocFooter?: ReactNode;
  readonly tocLabels?: Partial<ReaderTocLabels>;
  readonly shareUrl?: string;
  readonly showActions?: boolean;
  readonly hideTocOnPrint?: boolean;
  readonly containerClassName?: string;
  readonly gridClassName?: string;
  readonly articleClassName?: string;
  readonly contentClassName?: string;
};

function getContainerWidthClass(isDistractionFree: boolean, isNarrow: boolean): string {
  if (!isDistractionFree) {
    return "max-w-7xl py-10";
  }
  return cn("py-12 sm:py-16", isNarrow ? "max-w-3xl" : "max-w-5xl");
}

/**
 * Two-column responsive reading layout: mobile TOC sheet, sticky desktop TOC rail,
 * and an article column that adapts to width and font-size settings.
 */
export const ReaderShellLayout = (props: ReaderShellLayoutProps) => {
  const shell = useReaderShell();
  const { isDistractionFree, width, tocItems } = shell;
  const isNarrow = width === "narrow";
  const printHideClass = props.hideTocOnPrint ? "guide-print-hide" : undefined;

  const tocProps = {
    items: tocItems,
    activeId: shell.activeHeadingId,
    scrollProgress: shell.scrollProgress,
    onSelectHeading: shell.scrollToHeading,
    footer: props.tocFooter,
    labels: props.tocLabels,
  };

  const contentClassName = cn(
    "reader-content",
    FONT_SIZE_CLASS[shell.fontSize],
    props.contentClassName ?? DEFAULT_CONTENT_CLASS,
  );

  return (
    <ReaderTransition.Container
      width={width}
      isDistractionFree={isDistractionFree}
      data-testid="reading-content-area"
      className={cn(
        "mx-auto px-4 sm:px-6 lg:px-8",
        getContainerWidthClass(isDistractionFree, isNarrow),
        props.containerClassName,
      )}
    >
      {!isDistractionFree && tocItems.length > 0 ? (
        <div className={cn("mb-8 lg:hidden", printHideClass)}>
          <TableOfContents.Mobile {...tocProps} />
        </div>
      ) : null}

      <div
        className={cn(
          props.gridClassName,
          !isDistractionFree &&
            "lg:grid lg:grid-cols-[1fr_280px] lg:gap-12 xl:grid-cols-[1fr_320px] xl:gap-16",
        )}
      >
        <ReaderTransition.Content
          config={{
            width,
            fontSize: shell.fontSize,
            isHighContrast: shell.isHighContrast,
            isInverted: shell.isInverted,
            isDistractionFree,
          }}
          data-reader-font={shell.fontSize}
          className={cn(
            "min-w-0",
            !isDistractionFree && isNarrow ? "mx-auto max-w-2xl" : "max-w-none",
            props.articleClassName,
          )}
        >
          {props.header}

          {props.contentHtml === undefined ? (
            <div ref={shell.contentRef} className={contentClassName}>
              {props.content}
            </div>
          ) : (
            <div
              ref={shell.contentRef}
              className={contentClassName}
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(props.contentHtml) }}
            />
          )}

          {props.footer}
        </ReaderTransition.Content>

        {isDistractionFree ? null : (
          <aside className={cn("hidden lg:block", printHideClass)}>
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-x-hidden overflow-y-auto pr-1">
              <TableOfContents.Sidebar
                {...tocProps}
                onToggleZen={() => {
                  void shell.onModeChange("zen");
                }}
                shareUrl={props.shareUrl}
                showActions={props.showActions ?? true}
              />
            </div>
          </aside>
        )}
      </div>
    </ReaderTransition.Container>
  );
};
