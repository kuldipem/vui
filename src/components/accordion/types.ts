import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

/**
 * Class variance authority (CVA) styles for the accordion root container.
 *
 * Sets the `group/accordion` Tailwind group hook and vertical flex layout, with
 * spacing controlled by the `variant` option:
 * - `"default"`: Compact vertical stack with no gap between items.
 * - `"card"`: Spaced vertical stack (`space-y-3`) for standalone card items.
 * - `"bordered"`: Spaced vertical stack (`space-y-3`) for outlined items.
 * - `"surface"`: Spaced vertical stack (`space-y-3`) for muted surface items.
 *
 * @default variant "card"
 */
export const accordionRootVariants = cva("group/accordion flex flex-col", {
  variants: {
    variant: {
      default: "",
      card: "space-y-3",
      bordered: "space-y-3",
      surface: "space-y-3",
    },
  },
  defaultVariants: {
    variant: "card",
  },
});

/**
 * Class variance authority (CVA) styles for an individual accordion item.
 *
 * Supports automatic styling from a parent `group-data-[variant=*]/accordion`
 * attribute or an explicit `variant` prop:
 * - `"default"`: Bottom divider (`border-b border-border`) omitted on the last item.
 * - `"card"`: Rounded card container with border and `bg-card` background.
 * - `"bordered"`: Rounded container with subtle border (`border-border/60`) and `bg-background`.
 * - `"surface"`: Rounded borderless container with `bg-muted/60` surface fill.
 */
export const accordionItemVariants = cva(
  "group-data-[variant=bordered]/accordion:overflow-hidden group-data-[variant=bordered]/accordion:rounded-xl group-data-[variant=bordered]/accordion:border group-data-[variant=bordered]/accordion:border-border/60 group-data-[variant=bordered]/accordion:last:border-b group-data-[variant=bordered]/accordion:bg-background group-data-[variant=bordered]/accordion:transition-colors group-data-[variant=card]/accordion:overflow-hidden group-data-[variant=card]/accordion:rounded-xl group-data-[variant=card]/accordion:border group-data-[variant=card]/accordion:border-border group-data-[variant=card]/accordion:last:border-b group-data-[variant=card]/accordion:bg-card group-data-[variant=card]/accordion:transition-all group-data-[variant=default]/accordion:border-b group-data-[variant=default]/accordion:border-border group-data-[variant=surface]/accordion:overflow-hidden group-data-[variant=surface]/accordion:rounded-xl group-data-[variant=surface]/accordion:border-b-0 group-data-[variant=surface]/accordion:bg-muted/60 group-data-[variant=surface]/accordion:transition-colors group-data-[variant=default]/accordion:last:border-b-0",
  {
    variants: {
      variant: {
        default: "border-b border-border last:border-b-0",
        card: "overflow-hidden rounded-xl border border-border bg-card transition-all last:border-b",
        bordered:
          "overflow-hidden rounded-xl border border-border/60 bg-background transition-colors last:border-b",
        surface: "overflow-hidden rounded-xl border-b-0 bg-muted/60 transition-colors",
      },
    },
  },
);

/**
 * Class variance authority (CVA) styles for an accordion trigger button.
 *
 * Adapts padding, typography, and hover state from a parent
 * `group-data-[variant=*]/accordion` attribute or an explicit `variant` prop:
 * - `"default"`: Medium-weight text with vertical padding and underline on hover.
 * - `"card"`: Bold monospace trigger with generous padding and `hover:bg-muted/40`.
 * - `"bordered"`: Compact bold monospace trigger with `hover:text-primary`.
 * - `"surface"`: Bold monospace trigger with `hover:bg-muted`.
 */
export const accordionTriggerVariants = cva(
  "group-data-[variant=bordered]/accordion:p-4 group-data-[variant=bordered]/accordion:font-mono group-data-[variant=bordered]/accordion:text-xs group-data-[variant=bordered]/accordion:font-bold group-data-[variant=bordered]/accordion:text-foreground group-data-[variant=card]/accordion:p-5 group-data-[variant=card]/accordion:font-mono group-data-[variant=card]/accordion:text-sm group-data-[variant=card]/accordion:font-bold group-data-[variant=card]/accordion:text-foreground group-data-[variant=default]/accordion:py-4 group-data-[variant=default]/accordion:font-medium group-data-[variant=default]/accordion:text-foreground group-data-[variant=surface]/accordion:p-4 group-data-[variant=surface]/accordion:font-mono group-data-[variant=surface]/accordion:text-sm group-data-[variant=surface]/accordion:font-bold group-data-[variant=surface]/accordion:text-foreground group-data-[variant=bordered]/accordion:hover:text-primary group-data-[variant=bordered]/accordion:hover:no-underline group-data-[variant=card]/accordion:hover:bg-muted/40 group-data-[variant=card]/accordion:hover:no-underline group-data-[variant=default]/accordion:hover:underline group-data-[variant=surface]/accordion:hover:bg-muted group-data-[variant=surface]/accordion:hover:no-underline group-data-[variant=bordered]/accordion:sm:text-sm group-data-[variant=card]/accordion:sm:text-base",
  {
    variants: {
      variant: {
        default: "py-4 font-medium text-foreground hover:underline",
        card: "p-5 font-mono text-sm font-bold text-foreground hover:bg-muted/40 hover:no-underline sm:text-base",
        bordered:
          "p-4 font-mono text-xs font-bold text-foreground hover:text-primary hover:no-underline sm:text-sm",
        surface:
          "p-4 font-mono text-sm font-bold text-foreground hover:bg-muted hover:no-underline",
      },
    },
  },
);

/**
 * Class variance authority (CVA) styles for an accordion collapsible content region.
 *
 * Renders muted body typography and adjusts borders, background, and padding
 * from a parent `group-data-[variant=*]/accordion` attribute or an explicit
 * `variant` prop:
 * - `"default"`: Bottom-padded content with no top border.
 * - `"card"`: Top-bordered panel with `bg-muted/20` fill and `px-5 py-4` padding.
 * - `"bordered"`: Top-bordered panel with `bg-background` fill and responsive text size.
 * - `"surface"`: Horizontal and bottom padding (`px-4 pt-1 pb-4`) with no divider border.
 */
export const accordionContentVariants = cva(
  "text-sm leading-relaxed text-muted-foreground group-data-[variant=bordered]/accordion:border-t group-data-[variant=bordered]/accordion:border-border/60 group-data-[variant=bordered]/accordion:bg-background group-data-[variant=bordered]/accordion:px-4 group-data-[variant=bordered]/accordion:py-3 group-data-[variant=bordered]/accordion:text-xs group-data-[variant=card]/accordion:border-t group-data-[variant=card]/accordion:border-border/60 group-data-[variant=card]/accordion:bg-muted/20 group-data-[variant=card]/accordion:px-5 group-data-[variant=card]/accordion:py-4 group-data-[variant=default]/accordion:pt-0 group-data-[variant=default]/accordion:pb-4 group-data-[variant=surface]/accordion:px-4 group-data-[variant=surface]/accordion:pt-1 group-data-[variant=surface]/accordion:pb-4 group-data-[variant=bordered]/accordion:sm:text-sm",
  {
    variants: {
      variant: {
        default: "pt-0 pb-4",
        card: "border-t border-border/60 bg-muted/20 px-5 py-4",
        bordered: "border-t border-border/60 bg-background px-4 py-3 text-xs sm:text-sm",
        surface: "px-4 pt-1 pb-4",
      },
    },
  },
);

/**
 * Variant props extracted from {@link accordionRootVariants} via
 * `VariantProps<typeof accordionRootVariants>`.
 *
 * Exposes `variant?: "default" | "card" | "bordered" | "surface" | null | undefined`
 * (`@default "card"`).
 */
export type AccordionVariantProps = VariantProps<typeof accordionRootVariants>;

/**
 * Non-nullable visual style variant union for accordion components:
 * `"default" | "card" | "bordered" | "surface"`.
 */
export type AccordionVariant = NonNullable<AccordionVariantProps["variant"]>;

/**
 * Expansion behavior mode for an accordion:
 * - `"single"`: Allows only one item to be expanded at a time.
 * - `"multiple"`: Allows any number of items to be expanded simultaneously.
 */
export type AccordionType = "single" | "multiple";

/**
 * Data item representing a single frequently asked question entry rendered in
 * an FAQ accordion.
 */
export interface FaqItem {
  /**
   * Optional stable identifier used as the item key and accordion value.
   */
  id?: string;

  /**
   * Question heading content displayed inside the accordion trigger.
   */
  question: React.ReactNode;

  /**
   * Answer body content revealed when the accordion item is expanded.
   */
  answer: React.ReactNode;

  /**
   * Optional leading icon element rendered alongside the question.
   */
  icon?: React.ReactNode;
}
