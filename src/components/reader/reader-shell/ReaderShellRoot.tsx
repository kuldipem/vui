import { cn } from "cn";
import { useEffect, useRef, useState } from "react";

import { useTableOfContents } from "@/components/reader/table-of-contents/useTableOfContents";
import { useEscapeKey } from "@vedhaslabs/hooks/react";

import {
  exitNativeFullscreen,
  getActiveFullscreenElement,
  requestNativeFullscreen,
  useReaderSettings,
} from "../useReaderSettings";
import { ReaderShellContext } from "./useReaderShell";

import type { ReadingMode } from "../reader-toolbar";
import type { ReaderShellContextValue } from "./types";
import type { ReactNode } from "react";

const ZEN_SURFACE_CLASS =
  "fixed inset-0 z-50 overflow-y-auto selection:bg-primary selection:text-primary-foreground";

/** Swaps foreground/background semantic tokens for inverse reading (using captured parent base tokens). */
const INVERTED_TOKENS_CLASS = [
  "[--background:var(--reader-base-fg)]",
  "[--color-background:var(--reader-base-fg)]",
  "[--foreground:var(--reader-base-bg)]",
  "[--color-foreground:var(--reader-base-bg)]",
  "[--card:color-mix(in_oklab,var(--reader-base-fg)_92%,var(--reader-base-bg))]",
  "[--color-card:color-mix(in_oklab,var(--reader-base-fg)_92%,var(--reader-base-bg))]",
  "[--card-foreground:var(--reader-base-bg)]",
  "[--color-card-foreground:var(--reader-base-bg)]",
  "[--muted:color-mix(in_oklab,var(--reader-base-fg)_88%,var(--reader-base-bg))]",
  "[--color-muted:color-mix(in_oklab,var(--reader-base-fg)_88%,var(--reader-base-bg))]",
  "[--accent:color-mix(in_oklab,var(--reader-base-fg)_85%,var(--reader-base-bg))]",
  "[--color-accent:color-mix(in_oklab,var(--reader-base-fg)_85%,var(--reader-base-bg))]",
  "[--accent-foreground:var(--reader-base-bg)]",
  "[--color-accent-foreground:var(--reader-base-bg)]",
  "[--primary:var(--reader-base-bg)]",
  "[--color-primary:var(--reader-base-bg)]",
  "[--primary-foreground:var(--reader-base-fg)]",
  "[--color-primary-foreground:var(--reader-base-fg)]",
  "[--border:color-mix(in_oklab,var(--reader-base-bg)_25%,transparent)]",
  "[--color-border:color-mix(in_oklab,var(--reader-base-bg)_25%,transparent)]",
].join(" ");

const INVERTED_MUTED_TEXT_CLASS = [
  "[--muted-foreground:color-mix(in_oklab,var(--reader-base-bg)_72%,var(--reader-base-fg))]",
  "[--color-muted-foreground:color-mix(in_oklab,var(--reader-base-bg)_72%,var(--reader-base-fg))]",
].join(" ");

/** High contrast promotes muted text to full foreground contrast and sharpens borders. */
const HIGH_CONTRAST_TOKENS_CLASS = [
  "[--muted-foreground:var(--foreground)]",
  "[--color-muted-foreground:var(--foreground)]",
  "[--border:color-mix(in_oklab,var(--foreground)_45%,transparent)]",
  "[--color-border:color-mix(in_oklab,var(--foreground)_45%,transparent)]",
].join(" ");

function restoreWindowScroll(progress: number): void {
  if (progress <= 0) {
    return;
  }
  requestAnimationFrame(() => {
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (height > 0) {
      window.scrollTo({ top: (height * progress) / 100, behavior: "instant" });
    }
  });
}

function restoreContainerScroll(container: HTMLElement | null, progress: number): void {
  if (!container || progress <= 0) {
    return;
  }
  requestAnimationFrame(() => {
    const height = container.scrollHeight - container.clientHeight;
    if (height > 0) {
      container.scrollTop = (height * progress) / 100;
    }
  });
}

export interface ReaderShellRootProps {
  /** Caller-owned storage namespace, e.g. `vl-page-reader:privacy-policy`. */
  readonly storageKeyPrefix: string;
  /** Opaque dependency that triggers heading re-scan when the body changes. */
  readonly content?: unknown;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Root context provider for interactive reading experiences. Manages reader
 * settings, distraction-free zen mode, fullscreen, TOC tracking, and scroll restoration.
 */
export function ReaderShellRoot(props: ReaderShellRootProps) {
  const zenContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const pendingScrollRestoreRef = useRef<{
    mode: "window" | "container";
    progress: number;
  } | null>(null);
  const [zenScrollProgress, setZenScrollProgress] = useState(0);

  const {
    items: tocItems,
    activeId: activeHeadingId,
    scrollProgress: tocProgress,
    scrollToHeading,
  } = useTableOfContents({
    containerRef: contentRef,
    dependency: props.content,
  });

  const activeHeadingTitle = tocItems.find((item) => item.id === activeHeadingId)?.title ?? "";

  const settings = useReaderSettings({
    storageKeyPrefix: props.storageKeyPrefix,
  });
  const { fontSize, isDistractionFree, isInverted, isHighContrast } = settings;
  const scrollProgress = isDistractionFree ? zenScrollProgress : tocProgress;

  const handleDecreaseFont = () => {
    if (fontSize === "lg") {
      settings.handleFontSizeChange("base");
    } else if (fontSize === "base") {
      settings.handleFontSizeChange("sm");
    }
  };

  const handleIncreaseFont = () => {
    if (fontSize === "sm") {
      settings.handleFontSizeChange("base");
    } else if (fontSize === "base") {
      settings.handleFontSizeChange("lg");
    }
  };

  const handleModeChange = async (targetMode: ReadingMode) => {
    switch (targetMode) {
      case "normal": {
        await exitNativeFullscreen();
        pendingScrollRestoreRef.current = { mode: "window", progress: scrollProgress };
        settings.setIsDistractionFree(false);
        settings.setIsFullscreen(false);
        break;
      }
      case "zen": {
        await exitNativeFullscreen();
        pendingScrollRestoreRef.current = { mode: "container", progress: scrollProgress };
        settings.setIsDistractionFree(true);
        settings.setIsFullscreen(false);
        break;
      }
      case "zen-fullscreen": {
        pendingScrollRestoreRef.current = { mode: "container", progress: scrollProgress };
        settings.setIsDistractionFree(true);
        const entered = await requestNativeFullscreen(
          zenContainerRef.current ?? document.documentElement,
        );
        settings.setIsFullscreen(entered);
        break;
      }
      default: {
        const unreachable: never = targetMode;
        throw new Error(`Unhandled reading mode: ${String(unreachable)}`);
      }
    }
  };

  const handleToggleInverted = async () => {
    if (!isInverted && !isDistractionFree) {
      await handleModeChange("zen");
    }
    settings.handleToggleInverted();
  };

  // Esc exits distraction-free mode (unless native fullscreen owns Esc).
  useEscapeKey(() => {
    if (getActiveFullscreenElement()) {
      return;
    }
    pendingScrollRestoreRef.current = { mode: "window", progress: scrollProgress };
    settings.setIsDistractionFree(false);
    settings.setIsFullscreen(false);
  }, isDistractionFree);

  // Restore scroll position post-commit after switching between normal and zen modes.
  useEffect(() => {
    const pending = pendingScrollRestoreRef.current;
    if (!pending) {
      return;
    }
    pendingScrollRestoreRef.current = null;
    if (pending.mode === "window" && !isDistractionFree) {
      restoreWindowScroll(pending.progress);
    } else if (pending.mode === "container" && isDistractionFree) {
      restoreContainerScroll(zenContainerRef.current, pending.progress);
    }
  }, [isDistractionFree]);

  // Isolate Zen mode from background siblings via inert + focus management.
  useEffect(() => {
    const container = zenContainerRef.current;
    if (!isDistractionFree || !container) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const inerted: Array<{ element: HTMLElement; wasInert: boolean }> = [];
    for (const child of Array.from(document.body.children)) {
      if (child instanceof HTMLElement && !child.contains(container)) {
        inerted.push({ element: child, wasInert: child.inert });
        child.inert = true;
      }
    }

    if (!container.contains(document.activeElement)) {
      container.focus({ preventScroll: true });
    }

    return () => {
      for (const { element, wasInert } of inerted) {
        element.inert = wasInert;
      }
      previousFocusRef.current?.focus({ preventScroll: true });
      previousFocusRef.current = null;
    };
  }, [isDistractionFree]);

  // Exit active native fullscreen on unmount.
  useEffect(
    () => () => {
      if (getActiveFullscreenElement()) {
        void exitNativeFullscreen();
      }
    },
    [],
  );

  // Track reading progress inside the zen scroll container.
  useEffect(() => {
    const container = zenContainerRef.current;
    if (!isDistractionFree || !container) {
      return;
    }
    const handleContainerScroll = () => {
      const height = container.scrollHeight - container.clientHeight;
      if (height <= 0) {
        setZenScrollProgress(0);
        return;
      }
      const pct = Math.round((container.scrollTop / height) * 100);
      setZenScrollProgress(Math.min(100, Math.max(0, pct)));
    };
    handleContainerScroll();
    container.addEventListener("scroll", handleContainerScroll, {
      passive: true,
    });
    return () => {
      container.removeEventListener("scroll", handleContainerScroll);
    };
  }, [isDistractionFree]);

  const contextValue: ReaderShellContextValue = {
    width: settings.width,
    fontSize,
    isHighContrast,
    isInverted,
    isDistractionFree,
    isFullscreen: settings.isFullscreen,
    scrollProgress,
    onModeChange: handleModeChange,
    onToggleInverted: handleToggleInverted,
    onToggleHighContrast: settings.handleToggleHighContrast,
    onWidthChange: settings.handleWidthChange,
    onDecreaseFont: handleDecreaseFont,
    onIncreaseFont: handleIncreaseFont,
    tocItems,
    activeHeadingId,
    activeHeadingTitle,
    scrollToHeading,
    contentRef,
    zenContainerRef,
  };

  return (
    <ReaderShellContext.Provider value={contextValue}>
      <div
        ref={zenContainerRef}
        role={isDistractionFree ? "dialog" : undefined}
        aria-modal={isDistractionFree ? true : undefined}
        aria-label={isDistractionFree ? "Reading mode" : undefined}
        tabIndex={isDistractionFree ? -1 : undefined}
        data-reader-font={fontSize}
        data-reader-contrast={isHighContrast ? "high" : "normal"}
        data-reader-inverse={isInverted ? "true" : "false"}
        style={
          {
            "--reader-base-bg": "var(--background)",
            "--reader-base-fg": "var(--foreground)",
          } as React.CSSProperties
        }
        className={cn(
          "reader-surface",
          isDistractionFree ? ZEN_SURFACE_CLASS : cn("relative w-full", props.className),
        )}
      >
        <div
          className={cn(
            "min-h-full bg-background text-foreground transition-colors duration-200",
            isInverted && INVERTED_TOKENS_CLASS,
            isInverted && !isHighContrast && INVERTED_MUTED_TEXT_CLASS,
            isHighContrast && HIGH_CONTRAST_TOKENS_CLASS,
          )}
        >
          {props.children}
        </div>
      </div>
    </ReaderShellContext.Provider>
  );
}
