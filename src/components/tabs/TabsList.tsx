"use client";

import { cn } from "cn";

import { TabsList as PrimitiveTabsList } from "@/components/ui/tabs";

import { tabsListVariants } from "./types";

import type { TabsVariant } from "./types";
import type React from "react";

type PrimitiveTabsListProps = Omit<React.ComponentProps<typeof PrimitiveTabsList>, "variant">;

export type TabsListProps = PrimitiveTabsListProps & {
  variant?: TabsVariant;
};

/**
 * Styled tab list wrapping `@/components/ui/tabs` `TabsList`
 * and propagating `variant` via `group/tabs-list` + `data-variant`.
 */
export const TabsList = ({
  variant = "muted",
  className,
  children,
  ...props
}: TabsListProps): React.JSX.Element => (
  <PrimitiveTabsList
    {...props}
    data-variant={variant}
    className={cn(tabsListVariants({ variant }), className)}
  >
    {children}
  </PrimitiveTabsList>
);
