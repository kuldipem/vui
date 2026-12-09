"use client";

import { AccordionContent } from "./AccordionContent";
import { AccordionItem } from "./AccordionItem";
import { AccordionRoot } from "./AccordionRoot";
import { AccordionTrigger } from "./AccordionTrigger";

import type { AccordionType, AccordionVariant, FaqItem } from "./types";
import type React from "react";

/**
 * Props for {@link FaqAccordion}.
 */
export interface FaqAccordionProps {
  /**
   * Ordered list of FAQ entries (`FaqItem`) rendered as `AccordionItem` sections.
   */
  items: readonly FaqItem[];
  /**
   * Selection mode forwarded to `AccordionRoot`: `"single"` allows one expanded item at a time; `"multiple"` allows several.
   *
   * @default "single"
   */
  type?: AccordionType;
  /**
   * Zero-based index (or array of indices when `type` is `"multiple"`) of FAQ items expanded on initial render, or `null` for all collapsed.
   *
   * @default null
   */
  defaultOpenIndex?: number | number[] | null;
  /**
   * Whether the active item can be collapsed when `type` is `"single"`; forwarded to `AccordionRoot`.
   *
   * @default true
   */
  collapsible?: boolean;
  /**
   * Visual style variant forwarded to `AccordionRoot` (`"default" | "card" | "bordered" | "surface"`).
   *
   * @default "surface"
   */
  variant?: AccordionVariant;
  /**
   * Optional CSS class name forwarded to `AccordionRoot`.
   */
  className?: string;
  /**
   * Optional CSS class name forwarded to each `AccordionItem`.
   */
  itemClassName?: string;
  /**
   * Optional CSS class name forwarded to each `AccordionTrigger` rendering `item.question`.
   */
  questionClassName?: string;
  /**
   * Optional CSS class name forwarded to each `AccordionContent` rendering `item.answer`.
   */
  answerClassName?: string;
}

/**
 * High-level FAQ accordion component composing `AccordionRoot`, `AccordionItem`, `AccordionTrigger`, and `AccordionContent`.
 *
 * Accepts {@link FaqAccordionProps} and forwards `type` (`"single" | "multiple"`, `@default "single"`),
 * `collapsible` (`@default true`), `variant` (`"default" | "card" | "bordered" | "surface"`, `@default "surface"`),
 * `defaultOpenIndex` (`@default null`), and `className` to `AccordionRoot`, while applying `itemClassName`,
 * `questionClassName`, and `answerClassName` to each item's respective subcomponents.
 *
 * @example
 * ```tsx
 * <FaqAccordion
 *   items={[
 *     { id: "billing", question: "How does billing work?", answer: "Plans renew monthly." },
 *     { id: "cancel", question: "Can I cancel anytime?", answer: "Yes, from account settings." },
 *   ]}
 *   type="single"
 *   defaultOpenIndex={0}
 *   collapsible
 *   variant="surface"
 * />
 * ```
 */
export const FaqAccordion = ({
  items,
  type = "single",
  defaultOpenIndex = null,
  collapsible = true,
  variant = "surface",
  className,
  itemClassName,
  questionClassName,
  answerClassName,
}: FaqAccordionProps): React.JSX.Element => {
  const itemValues = items.map((item, idx) => item.id ?? `faq-${idx}`);

  const renderItems = () =>
    items.map((item, idx) => {
      const itemValue = itemValues[idx] ?? `faq-${idx}`;
      return (
        <AccordionItem key={itemValue} value={itemValue} className={itemClassName}>
          <AccordionTrigger icon={item.icon} className={questionClassName}>
            {item.question}
          </AccordionTrigger>
          <AccordionContent className={answerClassName}>{item.answer}</AccordionContent>
        </AccordionItem>
      );
    });

  if (type === "multiple") {
    const defaultValues = Array.isArray(defaultOpenIndex)
      ? defaultOpenIndex.map((i) => itemValues[i] ?? `faq-${i}`)
      : typeof defaultOpenIndex === "number"
        ? [itemValues[defaultOpenIndex] ?? `faq-${defaultOpenIndex}`]
        : undefined;

    return (
      <AccordionRoot
        type="multiple"
        defaultValue={defaultValues}
        variant={variant}
        className={className}
      >
        {renderItems()}
      </AccordionRoot>
    );
  }

  const singleDefault =
    typeof defaultOpenIndex === "number"
      ? (itemValues[defaultOpenIndex] ?? `faq-${defaultOpenIndex}`)
      : Array.isArray(defaultOpenIndex) && defaultOpenIndex.length > 0
        ? (itemValues[defaultOpenIndex[0] ?? 0] ?? `faq-${defaultOpenIndex[0] ?? 0}`)
        : undefined;

  return (
    <AccordionRoot
      type="single"
      defaultValue={singleDefault}
      collapsible={collapsible}
      variant={variant}
      className={className}
    >
      {renderItems()}
    </AccordionRoot>
  );
};
