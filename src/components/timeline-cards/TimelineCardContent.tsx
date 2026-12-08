import { cn } from "cn";
import ArrowForwardIcon from "~icons/material-symbols/arrow-forward";

import { sanitizeHref } from "@vedhaslabs/hooks";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

import { timelineContentAccentVariants, timelineContentVariants } from "./types";

import type { TimelineCardContentProps } from "./types";
import type React from "react";

/**
 * Text column for a timeline node item, rendering year, title, subtitle,
 * narrative description, taxonomy tag, and optional navigation action.
 */
export const TimelineCardContent = ({
  year,
  title,
  subtitle,
  description,
  tag,
  linkUrl,
  linkLabel = "View Detail",
  align = "left",
  className,
  children,
}: TimelineCardContentProps): React.ReactNode => {
  const isRightAligned = align === "right";
  const hasFooter = Boolean(tag ?? linkUrl ?? children);

  return (
    <div
      data-slot="timeline-card-content"
      className={cn(timelineContentVariants({ align }), className)}
    >
      <div
        className={cn(
          "group/card relative overflow-hidden rounded-xl border border-border/70 bg-card/80 p-5 shadow-2xs backdrop-blur-xs transition-all duration-300",
          "hover:border-border hover:shadow-sm hover:ring-1 hover:ring-primary/10",
        )}
      >
        <div aria-hidden="true" className={timelineContentAccentVariants({ align })} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl bg-linear-to-br from-primary/3 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        />

        <div className={cn(isRightAligned ? "pr-6 pl-0" : "pl-6")}>
          {year ? (
            <span className="mb-1 block font-mono text-xs font-bold tracking-widest text-primary uppercase">
              {year}
            </span>
          ) : null}
          <h3 className="font-mono text-lg font-bold text-foreground sm:text-xl">{title}</h3>
          {subtitle ? (
            <p className="mt-0.5 font-mono text-xs font-semibold text-primary">{subtitle}</p>
          ) : null}
          {description ? (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          ) : null}

          {hasFooter ? (
            <div
              className={cn(
                "mt-4 flex flex-wrap items-center gap-2",
                isRightAligned && "md:justify-end",
              )}
            >
              {tag ? (
                <Badge variant="secondary" className="font-mono text-xs tracking-widest uppercase">
                  {tag}
                </Badge>
              ) : null}
              {sanitizeHref(linkUrl) ? (
                <Button asChild variant="outline" size="sm" className="cursor-pointer rounded-full">
                  <a href={sanitizeHref(linkUrl)}>
                    <span>{linkLabel}</span>
                    <ArrowForwardIcon className="size-3.5" aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
