import { cn } from "cn";
import { useEffect, useState, type ReactNode } from "react";
import type { ReadingFontSize, ReadingWidth } from "./reader-toolbar";

const TRANSITION_BASE = "motion-reduce:transition-none ease-linear duration-200";

export type ReaderConfig = {
  readonly width?: ReadingWidth;
  readonly fontSize?: ReadingFontSize;
  readonly isHighContrast?: boolean;
  readonly isInverted?: boolean;
  readonly isDistractionFree?: boolean;
  readonly isFullscreen?: boolean;
};

export type ReaderTransitionVariant = "slide" | "fade";

export type ReaderTransitionRootProps = {
  readonly children: ReactNode;
  /** Identifies the view state; when omitted a key is derived from `config`. */
  readonly transitionKey?: string;
  readonly config?: ReaderConfig;
  /** `slide` fades in from a small offset; `fade` is a subtle opacity cross-fade. */
  readonly variant?: ReaderTransitionVariant;
  readonly className?: string;
  readonly id?: string;
  readonly role?: string;
  readonly "data-testid"?: string;
};

export type ReaderTransitionToolbarProps = {
  readonly children: ReactNode;
  readonly isDistractionFree?: boolean;
  readonly isHighContrast?: boolean;
  readonly isInverted?: boolean;
  readonly className?: string;
  readonly "data-testid"?: string;
};

export type ReaderTransitionContainerProps = {
  readonly children: ReactNode;
  readonly width?: ReadingWidth;
  readonly isDistractionFree?: boolean;
  readonly className?: string;
  readonly "data-testid"?: string;
};

export type ReaderTransitionContentProps = {
  readonly children: ReactNode;
  readonly config?: ReaderConfig;
  readonly "data-reader-font"?: ReadingFontSize;
  readonly id?: string;
  readonly className?: string;
  readonly "data-testid"?: string;
};

function resolveCompositeKey(props: ReaderTransitionRootProps): string {
  if (props.transitionKey) {
    return props.transitionKey;
  }
  if (!props.config) {
    return "default";
  }
  const { width = "", fontSize = "", isHighContrast, isInverted, isDistractionFree } = props.config;
  return [
    width,
    fontSize,
    isHighContrast ? "hc" : "nc",
    isInverted ? "inv" : "std",
    isDistractionFree ? "zen" : "norm",
  ].join("-");
}

/**
 * Returns `true` once the current key has settled. A key change flips this to
 * `false` for one frame so consumers can transition opacity back in.
 */
function useSettledKey(key: string): boolean {
  const [settledKey, setSettledKey] = useState(key);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setSettledKey(key));
    return () => cancelAnimationFrame(frame);
  }, [key]);

  return settledKey === key;
}

function ReaderTransitionRoot(props: ReaderTransitionRootProps) {
  const key = resolveCompositeKey(props);
  const isSettled = useSettledKey(key);
  const isFade = props.variant === "fade";
  const hiddenClass = isFade ? "opacity-95" : "translate-y-1 opacity-0";

  return (
    <div
      id={props.id}
      role={props.role}
      data-testid={props["data-testid"]}
      className={cn(
        "transition-[opacity,transform]",
        TRANSITION_BASE,
        isSettled ? "translate-y-0 opacity-100" : hiddenClass,
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}

function ReaderTransitionToolbar(props: ReaderTransitionToolbarProps) {
  const key = [
    props.isDistractionFree ? "zen" : "std",
    props.isHighContrast ? "hc" : "nc",
    props.isInverted ? "inv" : "std",
  ].join("-");
  const isSettled = useSettledKey(key);

  return (
    <div
      data-testid={props["data-testid"]}
      className={cn(
        "transition-opacity",
        TRANSITION_BASE,
        isSettled ? "opacity-100" : "opacity-0",
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}

function ReaderTransitionContainer(props: ReaderTransitionContainerProps) {
  return (
    <div
      data-testid={props["data-testid"]}
      data-reader-width={props.width}
      data-reader-zen={props.isDistractionFree ? "true" : "false"}
      className={cn("transition-[max-width,padding]", TRANSITION_BASE, props.className)}
    >
      {props.children}
    </div>
  );
}

function ReaderTransitionContent(props: ReaderTransitionContentProps) {
  return (
    <article
      id={props.id}
      data-reader-font={props["data-reader-font"]}
      data-testid={props["data-testid"]}
      className={cn("transition-[max-width,margin]", TRANSITION_BASE, props.className)}
    >
      {props.children}
    </article>
  );
}

/**
 * CSS-driven transition family for reader experiences on configuration changes.
 *
 * - `ReaderTransition.Root`: config-reactive fade wrapper.
 * - `ReaderTransition.Toolbar`: standard vs zen header switcher.
 * - `ReaderTransition.Container`: width-morphing outer wrapper.
 * - `ReaderTransition.Content`: article wrapper that keeps DOM stable across width changes.
 */
export const ReaderTransition = Object.assign(ReaderTransitionRoot, {
  Root: ReaderTransitionRoot,
  Container: ReaderTransitionContainer,
  Content: ReaderTransitionContent,
  Toolbar: ReaderTransitionToolbar,
});
