import { cn } from "cn";
import * as React from "react";

import { sanitizeHref } from "@vedhaslabs/hooks";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../ui/breadcrumb";
import { sectionGroupStyles } from "../types";

export type PageBreadcrumbItem = {
  readonly label: string;
  readonly href?: string;
};

export type PageBreadcrumbProps = {
  readonly items: readonly PageBreadcrumbItem[];
  readonly className?: string;
};

/**
 * Reusable section-aware breadcrumb trail composed from `@vedhaslabs/ui` `Breadcrumb`
 * primitives, adapting contrast to the enclosing `PageSection` / `PageHeroSection`.
 */
export const PageBreadcrumb = ({
  items,
  className,
}: PageBreadcrumbProps): React.JSX.Element | null => {
  if (items.length === 0) {
    return null;
  }

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList className={sectionGroupStyles.mutedText}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const safeHref = sanitizeHref(item.href);
          return (
            <React.Fragment key={`${item.label}-${index}`}>
              {index > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem>
                {safeHref && !isLast ? (
                  <BreadcrumbLink
                    href={safeHref}
                    className={cn(
                      "rounded-sm hover:text-current focus-visible:outline-none focus-visible:ring-2",
                      sectionGroupStyles.focusRing,
                    )}
                  >
                    {item.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className={cn("line-clamp-1", sectionGroupStyles.primaryText)}>
                    {item.label}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
