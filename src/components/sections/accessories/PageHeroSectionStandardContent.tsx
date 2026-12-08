import { cn } from "cn";

import { ActionsBar } from "@/components/sections/accessories/ActionsBar";
import { Badge } from "@/components/ui/badge";

import { sectionGroupStyles } from "../types";

import type { ActionButtonProps } from "@/components/sections/accessories/ActionButton";
import type React from "react";

export interface PageHeroSectionStandardContentProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string | React.ReactNode;
  statusBadge?: React.ReactNode;
  tags?: readonly string[];
  metrics?: readonly { label: string; value: string }[];
  actions?: ActionButtonProps[];
  actionSlot?: React.ReactNode;
}

const PageHeroSectionStandardContent = ({
  eyebrow,
  title,
  subtitle,
  description,
  statusBadge,
  tags,
  metrics,
  actions,
  actionSlot,
}: PageHeroSectionStandardContentProps) => (
  <div data-slot="page-hero-section-standard-content" className="space-y-6">
    <div className="space-y-3">
      {eyebrow || statusBadge ? (
        <div className="flex flex-wrap items-center gap-3">
          {eyebrow ? (
            <p
              className={cn(
                "font-mono text-xs font-semibold tracking-[0.18em] uppercase",
                sectionGroupStyles.accentText,
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          {statusBadge}
        </div>
      ) : null}

      <h1
        className={cn(
          "font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl",
          sectionGroupStyles.primaryText,
        )}
      >
        {title}
      </h1>

      {subtitle === undefined ? null : (
        <p className={cn("max-w-2xl text-lg leading-relaxed", sectionGroupStyles.mutedText)}>
          {subtitle}
        </p>
      )}

      {description === undefined ? null : (
        <div className={cn("max-w-2xl text-base leading-relaxed", sectionGroupStyles.mutedText)}>
          {description}
        </div>
      )}
    </div>

    {tags && tags.length > 0 ? (
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className={cn("font-mono", sectionGroupStyles.outlineBadge)}
          >
            {tag}
          </Badge>
        ))}
      </div>
    ) : null}

    {metrics && metrics.length > 0 ? (
      <dl className="grid gap-4 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div key={`${metric.label}-${metric.value}`} className="space-y-1">
            <dt
              className={cn(
                "font-mono text-xs tracking-wide uppercase",
                sectionGroupStyles.mutedText,
              )}
            >
              {metric.label}
            </dt>
            <dd
              className={cn("font-display text-2xl font-semibold", sectionGroupStyles.primaryText)}
            >
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    ) : null}
    <ActionsBar actions={actions} />
    {actionSlot}
  </div>
);

export { PageHeroSectionStandardContent };
