"use client";

import { cn } from "cn";

import { TabsTrigger as PrimitiveTabsTrigger } from "@/components/ui/tabs";

import { tabsTriggerVariants } from "./types";

import type { TabsVariant } from "./types";
import type React from "react";

export type TabsTriggerProps = React.ComponentProps<typeof PrimitiveTabsTrigger> & {
  variant?: TabsVariant;
  icon?: React.ReactNode;
  count?: number;
};

/**
 * Styled tab trigger wrapping `@/components/ui/tabs` `TabsTrigger`.
 */
export const TabsTrigger = ({
  variant,
  icon,
  count,
  className,
  children,
  ...props
}: TabsTriggerProps): React.JSX.Element => {
  const hasFormattedCount = typeof children === "string" && children.includes("(");

  return (
    <PrimitiveTabsTrigger {...props} className={cn(tabsTriggerVariants({ variant }), className)}>
      {icon}
      <span>{children}</span>
      {count !== undefined && !hasFormattedCount ? (
        <span className="opacity-80">({count})</span>
      ) : null}
    </PrimitiveTabsTrigger>
  );
};
