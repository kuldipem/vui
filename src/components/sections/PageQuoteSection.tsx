import { cn } from "cn";
import FormatQuoteOutlineIcon from "~icons/material-symbols/format-quote-outline";

import { PageSection } from "../sections/PageSection";
import { sectionGroupStyles } from "./types";

import type { PageSectionProps } from "../sections/PageSection";
import type React from "react";

// Move this to accessories as a stand-alone component
const QuoteAttribution = (props: {
  author?: string;
  role?: string;
  location?: string;
}): React.ReactNode => {
  const hasAuthor = Boolean(props.author);
  const hasRole = Boolean(props.role);
  const hasLocation = Boolean(props.location);

  if (!hasAuthor && !hasRole && !hasLocation) {
    return null;
  }

  return (
    <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-2">
      {hasAuthor && (
        <span className={cn("font-mono text-sm font-bold", sectionGroupStyles.accentText)}>
          {props.author}
        </span>
      )}
      {hasAuthor && hasRole && (
        <span className={cn("hidden sm:inline", sectionGroupStyles.subtleText)} aria-hidden="true">
          •
        </span>
      )}
      {hasRole && (
        <span className={cn("font-mono text-xs font-medium", sectionGroupStyles.mutedText)}>
          {props.role}
        </span>
      )}
      {(hasAuthor || hasRole) && hasLocation && (
        <span className={cn("hidden sm:inline", sectionGroupStyles.subtleText)} aria-hidden="true">
          •
        </span>
      )}
      {hasLocation && (
        <span className={cn("font-mono text-xs font-semibold", sectionGroupStyles.subtleText)}>
          {props.location}
        </span>
      )}
    </div>
  );
};

export type PageQuoteSectionProps = PageSectionProps & {
  eyebrow?: string;
  title?: string;
  quote: string | React.ReactNode;
  author?: string;
  role?: string;
  location?: string;
};

/**
 * Reusable editorial field dispatch and philosophy manifesto callout section.
 * Renders a centered blockquote, format quote badge, and metadata author attribution row.
 *
 * @param PageQuoteSectionProps - Dispatch quote content, attribution details, and layout options.
 * @returns Rendered field dispatch section.
 */
export const PageQuoteSection = ({
  eyebrow,
  children,
  author,
  role,
  title,
  quote,
  location,
  className,
  ...pageSectionProps
}: PageQuoteSectionProps): React.ReactNode => (
  <PageSection {...pageSectionProps} className={cn("relative text-center", className)}>
    <div className="mx-auto max-w-3xl">
      {eyebrow ? (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-semibold tracking-widest uppercase shadow-2xs backdrop-blur-xs",
            sectionGroupStyles.pillBadge,
          )}
        >
          <FormatQuoteOutlineIcon className="size-3.5" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      ) : null}

      {title ? (
        <h2 className={cn("mb-4 font-mono text-2xl font-bold", sectionGroupStyles.primaryText)}>
          {title}
        </h2>
      ) : null}

      <blockquote
        className={cn(
          "font-mono text-xl font-bold tracking-tight sm:text-2xl md:text-3xl",
          sectionGroupStyles.primaryText,
        )}
      >
        {typeof quote === "string" ? <>&ldquo;{quote}&rdquo;</> : quote}
      </blockquote>

      <QuoteAttribution author={author} role={role} location={location} />
      {children}
    </div>
  </PageSection>
);
