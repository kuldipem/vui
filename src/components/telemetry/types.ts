import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

export const telemetryGridVariants = cva("mt-8 grid grid-cols-1", {
  variants: {
    columns: {
      2: "sm:grid-cols-2",
      3: "sm:grid-cols-2 lg:grid-cols-3",
      4: "sm:grid-cols-2 lg:grid-cols-4",
    },
    dividers: {
      true: "divide-y divide-current/15 sm:divide-y-0",
      false: "gap-6",
    },
    variant: {
      compact: "",
      archival: "",
      detail: "",
    },
  },
  compoundVariants: [
    {
      variant: "archival",
      columns: 4,
      dividers: true,
      class:
        "lg:[&>*:not(:nth-child(4n+1))]:border-l lg:[&>*:not(:nth-child(4n+1))]:border-current/15 sm:max-lg:[&>*:nth-child(2n)]:border-l sm:max-lg:[&>*:nth-child(2n)]:border-current/15 sm:max-lg:[&>*:nth-child(n+3)]:border-t sm:max-lg:[&>*:nth-child(n+3)]:border-current/15 lg:[&>*:nth-child(n+5)]:border-t lg:[&>*:nth-child(n+5)]:border-current/15",
    },
    {
      variant: "archival",
      columns: 3,
      dividers: true,
      class:
        "lg:[&>*:not(:nth-child(3n+1))]:border-l lg:[&>*:not(:nth-child(3n+1))]:border-current/15 sm:max-lg:[&>*:nth-child(2n)]:border-l sm:max-lg:[&>*:nth-child(2n)]:border-current/15 sm:max-lg:[&>*:nth-child(n+3)]:border-t sm:max-lg:[&>*:nth-child(n+3)]:border-current/15 lg:[&>*:nth-child(n+4)]:border-t lg:[&>*:nth-child(n+4)]:border-current/15",
    },
    {
      variant: "archival",
      columns: 2,
      dividers: true,
      class:
        "sm:[&>*:nth-child(2n)]:border-l sm:[&>*:nth-child(2n)]:border-current/15 sm:[&>*:nth-child(n+3)]:border-t sm:[&>*:nth-child(n+3)]:border-current/15",
    },
    {
      variant: "detail",
      columns: 4,
      dividers: true,
      class:
        "lg:[&>*:not(:nth-child(4n+1))]:border-l lg:[&>*:not(:nth-child(4n+1))]:border-current/15 sm:max-lg:[&>*:nth-child(2n)]:border-l sm:max-lg:[&>*:nth-child(2n)]:border-current/15 sm:max-lg:[&>*:nth-child(n+3)]:border-t sm:max-lg:[&>*:nth-child(n+3)]:border-current/15 lg:[&>*:nth-child(n+5)]:border-t lg:[&>*:nth-child(n+5)]:border-current/15",
    },
    {
      variant: "detail",
      columns: 3,
      dividers: true,
      class:
        "lg:[&>*:not(:nth-child(3n+1))]:border-l lg:[&>*:not(:nth-child(3n+1))]:border-current/15 sm:max-lg:[&>*:nth-child(2n)]:border-l sm:max-lg:[&>*:nth-child(2n)]:border-current/15 sm:max-lg:[&>*:nth-child(n+3)]:border-t sm:max-lg:[&>*:nth-child(n+3)]:border-current/15 lg:[&>*:nth-child(n+4)]:border-t lg:[&>*:nth-child(n+4)]:border-current/15",
    },
    {
      variant: "detail",
      columns: 2,
      dividers: true,
      class:
        "sm:[&>*:nth-child(2n)]:border-l sm:[&>*:nth-child(2n)]:border-current/15 sm:[&>*:nth-child(n+3)]:border-t sm:[&>*:nth-child(n+3)]:border-current/15",
    },
  ],
  defaultVariants: {
    columns: 4,
    dividers: true,
    variant: "compact",
  },
});

export const telemetryTileVariants = cva("flex flex-col", {
  variants: {
    dividers: {
      true: "",
      false: "rounded-xl border",
    },
    variant: {
      compact: "gap-3 py-3",
      archival:
        "group/telemetry-tile h-full min-w-0 p-5 transition-colors duration-200 hover:bg-muted/30 group-data-[variant=destructive]/page-section:hover:bg-current/5 group-data-[variant=primary]/page-section:hover:bg-current/5 group-data-[variant=primary-dark]/page-section:hover:bg-current/5 sm:p-6",
      detail:
        "group/telemetry-tile h-full min-w-0 gap-2 p-5 transition-colors duration-200 hover:bg-muted/30 group-data-[variant=destructive]/page-section:hover:bg-current/5 group-data-[variant=primary]/page-section:hover:bg-current/5 group-data-[variant=primary-dark]/page-section:hover:bg-current/5",
    },
  },
  compoundVariants: [
    {
      variant: "compact",
      dividers: true,
      class: "px-0 sm:px-4 lg:border-l lg:first:border-l-0 lg:first:pl-0",
    },
    {
      variant: "compact",
      dividers: false,
      class: "px-4",
    },
  ],
  defaultVariants: {
    dividers: true,
    variant: "compact",
  },
});

export type TelemetryVariant = NonNullable<VariantProps<typeof telemetryTileVariants>["variant"]>;
export type TelemetryColumns = NonNullable<VariantProps<typeof telemetryGridVariants>["columns"]>;

export type TelemetryTileProps = VariantProps<typeof telemetryTileVariants> & {
  readonly code: string;
  readonly value: string;
  readonly label: string;
  readonly subtext?: string;
  readonly icon?: React.ReactNode;
  readonly testId?: string;
  readonly className?: string;
};

export type TelemetryGridProps = VariantProps<typeof telemetryGridVariants> & {
  readonly items?: readonly TelemetryTileProps[];
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly children?: React.ReactNode;
};
