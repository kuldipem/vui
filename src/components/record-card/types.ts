import { cva, type VariantProps } from "class-variance-authority";

export const recordCardRootVariants = cva(
  "group/record-card grid grid-cols-1 gap-4 py-8 transition-colors duration-200 hover:bg-muted/30 group-data-[variant=primary]/page-section:hover:bg-current/5 group-data-[variant=primary-dark]/page-section:hover:bg-current/5 group-data-[variant=destructive]/page-section:hover:bg-current/5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8 sm:px-3 sm:py-10",
);

export const recordCardAccentTextVariants = cva(
  "group-data-[variant=primary]/record-card:text-primary group-data-[variant=secondary]/record-card:text-secondary-foreground group-data-[variant=accent]/record-card:text-accent-foreground group-data-[variant=neutral]/record-card:text-muted-foreground group-data-[variant=primary]/page-section:!text-current group-data-[variant=primary-dark]/page-section:!text-current group-data-[variant=destructive]/page-section:!text-current",
  {
    variants: {
      variant: {
        primary: "text-primary",
        secondary: "text-secondary-foreground",
        accent: "text-accent-foreground",
        neutral: "text-muted-foreground",
      },
    },
  },
);

export const recordCardBorderVariants = cva(
  "group-data-[variant=primary]/record-card:border-primary/40 group-data-[variant=secondary]/record-card:border-secondary-foreground/30 group-data-[variant=accent]/record-card:border-accent-foreground/30 group-data-[variant=neutral]/record-card:border-border group-data-[variant=primary]/page-section:!border-current/40 group-data-[variant=primary-dark]/page-section:!border-current/40 group-data-[variant=destructive]/page-section:!border-current/40",
  {
    variants: {
      variant: {
        primary: "border-primary/40",
        secondary: "border-secondary-foreground/30",
        accent: "border-accent-foreground/30",
        neutral: "border-border",
      },
    },
  },
);

export type RecordCardVariant = NonNullable<
  VariantProps<typeof recordCardAccentTextVariants>["variant"]
>;
