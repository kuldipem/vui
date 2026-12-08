"use client";

import { cn } from "cn";

import { Tabs } from "@/components/ui/tabs";

import { tabsRootVariants } from "./types";

import type { TabsVariant } from "./types";
import type React from "react";

type PrimitiveTabsProps = React.ComponentProps<typeof Tabs>;

export type TabsRootProps = PrimitiveTabsProps & {
  variant?: TabsVariant;
};

/**
 * Styled root container wrapping the Radix `@/components/ui/tabs` primitive
 * and propagating `variant` via `data-variant`.
 */
export const TabsRoot = ({
  variant = "muted",
  className,
  children,
  ...props
}: TabsRootProps): React.JSX.Element => (
  <Tabs {...props} data-variant={variant} className={cn(tabsRootVariants(), className)}>
    {children}
  </Tabs>
);
