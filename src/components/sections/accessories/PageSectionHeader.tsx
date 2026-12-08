import { cn } from "cn";

import { Badge } from "@/components/ui/badge";

import { sectionGroupStyles } from "../types";

import type React from "react";

export interface PageSectionHeaderProps {
  title?: string;
  subtitle?: string;
  subtitleVariant?: "text" | "badge";
  badgeIcon?: React.ElementType;
  description?: string;
  titleHeadingLevel?: "h1" | "h2" | "h3";
  headerAccessory?: React.ReactNode;
  className?: string;
}

export const PageSectionHeader = ({
  title,
  subtitle,
  subtitleVariant = "text",
  badgeIcon: BadgeIcon,
  description,
  titleHeadingLevel = "h2",
  headerAccessory,
  className,
}: PageSectionHeaderProps) => {
  const Heading = titleHeadingLevel;

  return (
    <div
      data-slot="page-section-header"
      className={cn("flex flex-col gap-6 sm:flex-col sm:items-start sm:justify-between", className)}
    >
      <div className="flex flex-col gap-3">
        {subtitle ? (
          subtitleVariant === "badge" ? (
            <Badge
              variant="outline"
              className={cn("font-mono tracking-wide uppercase", sectionGroupStyles.outlineBadge)}
            >
              {BadgeIcon ? <BadgeIcon className="size-3.5" aria-hidden="true" /> : null}
              {subtitle}
            </Badge>
          ) : (
            <p
              className={cn(
                "font-mono text-xs font-semibold tracking-[0.18em] uppercase",
                sectionGroupStyles.accentText,
              )}
            >
              {subtitle}
            </p>
          )
        ) : null}

        {title ? (
          <Heading
            className={cn(
              "font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl",
              sectionGroupStyles.primaryText,
            )}
          >
            {title}
          </Heading>
        ) : null}

        {description ? (
          <p className={cn("max-w-2xl text-base leading-relaxed", sectionGroupStyles.mutedText)}>
            {description}
          </p>
        ) : null}
      </div>

      {headerAccessory ? <div className="flex">{headerAccessory}</div> : null}
    </div>
  );
};
