import { cn } from "cn";
import type * as React from "react";
import { ChronicleCardProvider } from "./ChronicleCardContext";
import {
  type ChronicleCardDensity,
  type ChronicleCardLayout,
  type ChronicleCardTone,
  chronicleCardSurfaceVariants,
} from "./types";

export type ChronicleCardRootProps = {
  readonly id?: string;
  readonly tone?: ChronicleCardTone;
  readonly density?: ChronicleCardDensity;
  readonly layout?: ChronicleCardLayout;
  readonly testId?: string;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/**
 * Composable root container for chronicle and media-backdrop cards.
 * Supports `timeline` (with connected vertical spine) and `grid` layouts,
 * `card` and `underlay` tones, and `compact` / `balanced` / `cinema` densities.
 */
export const ChronicleCardRoot = ({
  id,
  tone = "card",
  density = "balanced",
  layout = "timeline",
  testId,
  className,
  children,
}: ChronicleCardRootProps): React.JSX.Element => {
  const surface = (
    <div
      data-slot="chronicle-card"
      data-tone={tone}
      data-density={density}
      data-layout={layout}
      className={cn(chronicleCardSurfaceVariants({ tone, density, layout }), className)}
    >
      {children}
    </div>
  );

  return (
    <ChronicleCardProvider value={{ tone, density, layout }}>
      {layout === "grid" ? (
        <article
          id={id}
          className="group relative flex h-full scroll-mt-24 flex-col"
          data-testid={testId}
        >
          {surface}
        </article>
      ) : (
        <article
          id={id}
          className="group relative flex scroll-mt-24 gap-3 pl-1 sm:gap-6 sm:pl-2"
          data-testid={testId}
        >
          <div className="flex w-8 shrink-0 flex-col items-center">
            <div className="h-5 w-px bg-border group-first:opacity-0" aria-hidden="true" />
            <div
              className="relative z-10 flex size-4 shrink-0 items-center justify-center rounded-full border-2 border-background bg-primary shadow-xs ring-4 ring-primary/10 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <div className="h-full w-px bg-border group-last:hidden" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1 pb-10">{surface}</div>
        </article>
      )}
    </ChronicleCardProvider>
  );
};
