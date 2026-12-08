"use client";

import { cn } from "cn";

import { TabsContent as PrimitiveTabsContent } from "@/components/ui/tabs";

import { tabsContentVariants } from "./types";

import type React from "react";

export type TabsContentProps = React.ComponentProps<typeof PrimitiveTabsContent>;

/**
 * Styled tab content panel wrapping `@/components/ui/tabs` `TabsContent`.
 */
export const TabsContent = ({
  className,
  children,
  ...props
}: TabsContentProps): React.JSX.Element => (
  <PrimitiveTabsContent {...props} className={cn(tabsContentVariants(), className)}>
    {children}
  </PrimitiveTabsContent>
);
