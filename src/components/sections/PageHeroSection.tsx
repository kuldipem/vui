import { cn } from "cn";
import { ArrowLeft } from "lucide-react";

import { sanitizeHref } from "@vedhaslabs/hooks";

import { PageBreadcrumb } from "./accessories/PageBreadcrumb";
import { PageHeroSectionStandardContent } from "./accessories/PageHeroSectionStandardContent";
import { PageSection } from "./PageSection";
import { sectionGroupStyles } from "./types";

import type { PageBreadcrumbItem } from "./accessories/PageBreadcrumb";
import type { PageHeroSectionStandardContentProps } from "./accessories/PageHeroSectionStandardContent";
import type { PageSectionProps } from "./PageSection";
import type React from "react";

export interface PageHeroFigure {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
  readonly reference?: string;
}

export type PageHeroSectionProps = PageSectionProps &
  PageHeroSectionStandardContentProps & {
    breadcrumbs?: readonly PageBreadcrumbItem[];
    backLink?: {
      href: string;
      label: string;
    };
    figure?: PageHeroFigure;
    media?: React.ReactNode;
    children?: React.ReactNode;
  };

export const PageHeroSection = ({
  // page section, with defaults overridable
  variant = "primary-dark",
  width = "default",
  padding = "compact",
  border = "default",
  // standard content
  title,
  subtitle,
  description,
  statusBadge,
  eyebrow,
  tags,
  metrics,
  actions,
  actionSlot,
  // self
  breadcrumbs,
  backLink,
  figure,
  media,
  children,
  // rest of page section props
  ...pageSectionProps
}: PageHeroSectionProps) => {
  const contentProps: PageHeroSectionStandardContentProps = {
    title,
    subtitle,
    description,
    eyebrow,
    statusBadge,
    tags,
    metrics,
    actions,
    actionSlot,
  };
  return (
    <PageSection
      {...pageSectionProps}
      variant={variant}
      width={width}
      padding={padding}
      border={border}
      dataSlot="page-hero-section"
    >
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <PageBreadcrumb items={breadcrumbs} className="guide-print-hide mb-2" />
      ) : null}

      {backLink && sanitizeHref(backLink.href) ? (
        <div className="mb-6">
          <a
            href={sanitizeHref(backLink.href)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold transition-colors hover:underline focus-visible:ring-2 focus-visible:outline-none",
              sectionGroupStyles.accentText,
              sectionGroupStyles.focusRing,
            )}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{backLink.label}</span>
          </a>
        </div>
      ) : null}

      {media ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <PageHeroSectionStandardContent {...contentProps} />
          <div className="min-w-0">{media}</div>
        </div>
      ) : (
        <PageHeroSectionStandardContent {...contentProps} />
      )}

      {figure ? (
        <figure className="relative mt-2 overflow-hidden rounded-2xl border border-current/20 bg-card/10 shadow-xl">
          <img
            src={figure.src}
            alt={figure.alt}
            className="aspect-video w-full object-cover"
            width={1200}
            height={675}
            loading="eager"
          />
          {figure.caption || figure.reference ? (
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-current/15 bg-background/85 px-4 py-2.5 font-mono text-xs text-foreground backdrop-blur-xs">
              {figure.caption ? (
                <span className="font-semibold tracking-wider uppercase">{figure.caption}</span>
              ) : null}
              {figure.reference ? (
                <span className="text-muted-foreground uppercase">{figure.reference}</span>
              ) : null}
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      {children}
    </PageSection>
  );
};
