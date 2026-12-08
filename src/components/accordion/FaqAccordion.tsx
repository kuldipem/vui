"use client";

import { AccordionContent } from "./AccordionContent";
import { AccordionItem } from "./AccordionItem";
import { AccordionRoot } from "./AccordionRoot";
import { AccordionTrigger } from "./AccordionTrigger";

import type { AccordionType, AccordionVariant, FaqItem } from "./types";
import type React from "react";

export interface FaqAccordionProps {
  items: readonly FaqItem[];
  type?: AccordionType;
  defaultOpenIndex?: number | number[] | null;
  collapsible?: boolean;
  variant?: AccordionVariant;
  className?: string;
  itemClassName?: string;
  questionClassName?: string;
  answerClassName?: string;
}

/**
 * High-level composable FAQ accordion component built on Radix `@/components/ui/accordion` primitives.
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
