"use client";

import { cn } from "cn";

import { tabsListVariants, tabsRootVariants, tabsTriggerVariants } from "./types";

import type { TabFilterOption, TabsVariantProps } from "./types";
import type React from "react";

export type TabFilterProps<T extends string = string> = TabsVariantProps & {
  label: string;
  value: T;
  options: readonly TabFilterOption<T>[];
  onChange: (value: T) => void;
  className?: string;
  listClassName?: string;
  triggerClassName?: string;
  dataSlot?: string;
};

/**
 * Accessible pill rail for category filter selection using `role="group"` and `aria-pressed` buttons.
 */
export const TabFilter = <T extends string = string>({
  label,
  value,
  options,
  onChange,
  variant = "muted",
  className,
  listClassName,
  triggerClassName,
  dataSlot = "tab-filter",
}: TabFilterProps<T>): React.JSX.Element => {
  const resolvedVariant = variant ?? "muted";

  return (
    <div
      data-slot={dataSlot}
      data-orientation="horizontal"
      className={cn(tabsRootVariants(), className)}
    >
      <div
        role="group"
        aria-label={label}
        data-slot="tabs-list"
        data-variant={resolvedVariant}
        className={cn(tabsListVariants({ variant: resolvedVariant }), listClassName)}
      >
        {options.map((option) => {
          const isActive = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              data-slot="tabs-trigger"
              data-state={isActive ? "active" : "inactive"}
              aria-pressed={isActive}
              onClick={() => onChange(option.id)}
              className={cn(tabsTriggerVariants({ variant: resolvedVariant }), triggerClassName)}
            >
              {option.icon ? (
                <span className="inline-flex shrink-0 items-center" aria-hidden="true">
                  {option.icon}
                </span>
              ) : null}
              <span>{option.label}</span>
              {option.count !== undefined ? (
                <span className="ml-0.5 opacity-70 tabular-nums">({option.count})</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
};
