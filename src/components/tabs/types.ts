import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

export const tabsRootVariants = cva("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col");

export const tabsListVariants = cva(
  "group/tabs-list inline-flex h-auto max-w-full flex-wrap items-center gap-1 rounded-full border p-1 group-data-[orientation=horizontal]/tabs:h-auto group-data-[orientation=vertical]/tabs:rounded-2xl",
  {
    variants: {
      variant: {
        default: "border-border/60 bg-background text-foreground",
        primary: "border-primary-foreground/20 bg-primary text-primary-foreground",
        "primary-dark":
          "border-primary-dark-foreground/20 bg-primary-dark text-primary-dark-foreground",
        secondary: "border-border/60 bg-secondary/70 text-secondary-foreground",
        muted: "border-border/60 bg-muted/70 text-muted-foreground",
        accent: "border-border/60 bg-accent/70 text-accent-foreground",
        destructive: "border-destructive-foreground/20 bg-destructive text-destructive-foreground",
        transparent: "border-border/60 bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      variant: "muted",
    },
  },
);

export const tabsTriggerVariants = cva(
  [
    "relative inline-flex h-auto flex-none cursor-pointer items-center justify-center gap-1.5 rounded-full border border-transparent px-4 py-1.5 font-mono text-xs font-semibold whitespace-nowrap transition-colors duration-200 after:hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
    // Active state for neutral surfaces via group/tabs-list
    "group-data-[variant=default]/tabs-list:data-[state=active]:bg-primary group-data-[variant=default]/tabs-list:data-[state=active]:text-primary-foreground group-data-[variant=default]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=muted]/tabs-list:data-[state=active]:bg-primary group-data-[variant=muted]/tabs-list:data-[state=active]:text-primary-foreground group-data-[variant=muted]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=secondary]/tabs-list:data-[state=active]:bg-primary group-data-[variant=secondary]/tabs-list:data-[state=active]:text-primary-foreground group-data-[variant=secondary]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=accent]/tabs-list:data-[state=active]:bg-primary group-data-[variant=accent]/tabs-list:data-[state=active]:text-primary-foreground group-data-[variant=accent]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=transparent]/tabs-list:data-[state=active]:bg-primary group-data-[variant=transparent]/tabs-list:data-[state=active]:text-primary-foreground group-data-[variant=transparent]/tabs-list:data-[state=active]:shadow-xs",
    // Inactive states for neutral surfaces via group/tabs-list
    "group-data-[variant=default]/tabs-list:data-[state=inactive]:text-muted-foreground group-data-[variant=default]/tabs-list:data-[state=inactive]:hover:bg-muted/80 group-data-[variant=default]/tabs-list:data-[state=inactive]:hover:text-foreground",
    "group-data-[variant=muted]/tabs-list:data-[state=inactive]:text-muted-foreground group-data-[variant=muted]/tabs-list:data-[state=inactive]:hover:bg-background/80 group-data-[variant=muted]/tabs-list:data-[state=inactive]:hover:text-foreground",
    "group-data-[variant=secondary]/tabs-list:data-[state=inactive]:text-secondary-foreground/80 group-data-[variant=secondary]/tabs-list:data-[state=inactive]:hover:bg-background/80 group-data-[variant=secondary]/tabs-list:data-[state=inactive]:hover:text-foreground",
    "group-data-[variant=accent]/tabs-list:data-[state=inactive]:text-accent-foreground/80 group-data-[variant=accent]/tabs-list:data-[state=inactive]:hover:bg-background/80 group-data-[variant=accent]/tabs-list:data-[state=inactive]:hover:text-foreground",
    "group-data-[variant=transparent]/tabs-list:data-[state=inactive]:text-muted-foreground group-data-[variant=transparent]/tabs-list:data-[state=inactive]:hover:bg-muted/60 group-data-[variant=transparent]/tabs-list:data-[state=inactive]:hover:text-foreground",
    // Solid / inverted surfaces via group/tabs-list
    "group-data-[variant=primary]/tabs-list:data-[state=active]:bg-primary-foreground group-data-[variant=primary]/tabs-list:data-[state=active]:text-primary group-data-[variant=primary]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=primary]/tabs-list:data-[state=inactive]:text-primary-foreground/80 group-data-[variant=primary]/tabs-list:data-[state=inactive]:hover:bg-primary-foreground/15 group-data-[variant=primary]/tabs-list:data-[state=inactive]:hover:text-primary-foreground",
    "group-data-[variant=primary-dark]/tabs-list:data-[state=active]:bg-primary-dark-foreground group-data-[variant=primary-dark]/tabs-list:data-[state=active]:text-primary-dark group-data-[variant=primary-dark]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=primary-dark]/tabs-list:data-[state=inactive]:text-primary-dark-foreground/80 group-data-[variant=primary-dark]/tabs-list:data-[state=inactive]:hover:bg-primary-dark-foreground/15 group-data-[variant=primary-dark]/tabs-list:data-[state=inactive]:hover:text-primary-dark-foreground",
    "group-data-[variant=destructive]/tabs-list:data-[state=active]:bg-destructive-foreground group-data-[variant=destructive]/tabs-list:data-[state=active]:text-destructive group-data-[variant=destructive]/tabs-list:data-[state=active]:shadow-xs",
    "group-data-[variant=destructive]/tabs-list:data-[state=inactive]:text-destructive-foreground/80 group-data-[variant=destructive]/tabs-list:data-[state=inactive]:hover:bg-destructive-foreground/15 group-data-[variant=destructive]/tabs-list:data-[state=inactive]:hover:text-destructive-foreground",
    // Dark mode active override cleanup (prevents ui/tabs.tsx dark:bg-input/30 from overriding)
    "dark:group-data-[variant=default]/tabs-list:data-[state=active]:bg-primary dark:group-data-[variant=muted]/tabs-list:data-[state=active]:bg-primary dark:group-data-[variant=secondary]/tabs-list:data-[state=active]:bg-primary dark:group-data-[variant=accent]/tabs-list:data-[state=active]:bg-primary dark:group-data-[variant=transparent]/tabs-list:data-[state=active]:bg-primary",
    "dark:group-data-[variant=primary]/tabs-list:data-[state=active]:bg-primary-foreground dark:group-data-[variant=primary-dark]/tabs-list:data-[state=active]:bg-primary-dark-foreground dark:group-data-[variant=destructive]/tabs-list:data-[state=active]:bg-destructive-foreground",
    "dark:data-[state=active]:border-transparent",
  ],
  {
    variants: {
      variant: {
        default:
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xs data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:bg-muted/80 data-[state=inactive]:hover:text-foreground",
        primary:
          "data-[state=active]:bg-primary-foreground data-[state=active]:text-primary data-[state=active]:shadow-xs data-[state=inactive]:text-primary-foreground/80 data-[state=inactive]:hover:bg-primary-foreground/15 data-[state=inactive]:hover:text-primary-foreground",
        "primary-dark":
          "data-[state=active]:bg-primary-dark-foreground data-[state=active]:text-primary-dark data-[state=active]:shadow-xs data-[state=inactive]:text-primary-dark-foreground/80 data-[state=inactive]:hover:bg-primary-dark-foreground/15 data-[state=inactive]:hover:text-primary-dark-foreground",
        secondary:
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xs data-[state=inactive]:text-secondary-foreground/80 data-[state=inactive]:hover:bg-background/80 data-[state=inactive]:hover:text-foreground",
        muted:
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xs data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:bg-background/80 data-[state=inactive]:hover:text-foreground",
        accent:
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xs data-[state=inactive]:text-accent-foreground/80 data-[state=inactive]:hover:bg-background/80 data-[state=inactive]:hover:text-foreground",
        destructive:
          "data-[state=active]:bg-destructive-foreground data-[state=active]:text-destructive data-[state=active]:shadow-xs data-[state=inactive]:text-destructive-foreground/80 data-[state=inactive]:hover:bg-destructive-foreground/15 data-[state=inactive]:hover:text-destructive-foreground",
        transparent:
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xs data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:bg-muted/60 data-[state=inactive]:hover:text-foreground",
      },
    },
  },
);

export const tabsContentVariants = cva("flex-1 outline-none");

export type TabsVariantProps = VariantProps<typeof tabsListVariants>;
export type TabsVariant = NonNullable<TabsVariantProps["variant"]>;

export interface TabFilterOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}
