import React from "react";
import CodeIcon from "~icons/material-symbols/code";
import EcoOutlineIcon from "~icons/material-symbols/eco-outline";
import HelpOutlineIcon from "~icons/material-symbols/help-outline";

import { accordionVariantOptions, faqAccordionArgTypes } from "../sections/story-controls";
import { AccordionContent } from "./AccordionContent";
import { AccordionItem } from "./AccordionItem";
import { AccordionRoot } from "./AccordionRoot";
import { AccordionTrigger } from "./AccordionTrigger";
import { FaqAccordion } from "./FaqAccordion";

import type { FaqItem } from "./types";
import type { Meta, StoryObj } from "@storybook/react-vite";

const sampleItems: readonly FaqItem[] = [
  {
    id: "arch",
    question: "How does the Astro + React island architecture work?",
    answer:
      "Pages render static HTML shells at build time and hydrate only interactive islands like filters, modals, and readers.",
  },
  {
    id: "themes",
    question: "How are themes switched across the design system?",
    answer:
      "Three OKLCH themes (developer, conservation, pipaliya) swap via the data-theme attribute on the root html element.",
  },
  {
    id: "cms",
    question: "Can builds run offline without a live Strapi instance?",
    answer:
      "Yes. Set STRAPI_FIXTURE=1 to use deterministic build-time fixtures for local development and CI.",
  },
];

const meta: Meta<typeof FaqAccordion> = {
  title: "Patterns/Interactive/FaqAccordion",
  component: FaqAccordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: faqAccordionArgTypes,
};

export default meta;
type Story = StoryObj<typeof FaqAccordion>;

export const Default: Story = {
  args: {
    items: sampleItems,
    variant: "surface",
    type: "single",
    collapsible: true,
  },
  render: (args) => (
    <div className="w-[min(42rem,calc(100vw-3rem))]">
      <FaqAccordion {...args} />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex w-[min(42rem,calc(100vw-3rem))] flex-col gap-8">
      {accordionVariantOptions.map((variant) => (
        <div key={variant} className="space-y-2">
          <p className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            variant: {variant}
          </p>
          <FaqAccordion items={sampleItems.slice(0, 2)} variant={variant} defaultOpenIndex={0} />
        </div>
      ))}
    </div>
  ),
};

export const MultipleAndDefaultOpen: Story = {
  args: {
    items: sampleItems,
    type: "multiple",
    defaultOpenIndex: [0, 2],
    variant: "card",
  },
  render: (args) => (
    <div className="w-[min(42rem,calc(100vw-3rem))]">
      <FaqAccordion {...args} />
    </div>
  ),
};

export const ComposableWithCustomIcons: Story = {
  render: () => (
    <div className="w-[min(42rem,calc(100vw-3rem))]">
      <AccordionRoot type="single" collapsible variant="bordered" defaultValue="eng">
        <AccordionItem value="eng">
          <AccordionTrigger icon={<CodeIcon className="size-4 text-primary" aria-hidden="true" />}>
            Engineering & Architecture
          </AccordionTrigger>
          <AccordionContent>
            Composable Radix primitives styled with CVA and stock shadcn tokens.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="eco">
          <AccordionTrigger
            icon={<EcoOutlineIcon className="size-4 text-primary" aria-hidden="true" />}
          >
            Field Conservation
          </AccordionTrigger>
          <AccordionContent>
            Biodiversity checklists, species profiles, and transect records.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="plain">
          <AccordionTrigger hideIcon>
            <span className="inline-flex items-center gap-2">
              <HelpOutlineIcon className="size-4 text-muted-foreground" aria-hidden="true" />
              <span>Trigger with hidden trailing chevron</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            Supports `hideIcon` when you provide inline indicators.
          </AccordionContent>
        </AccordionItem>
      </AccordionRoot>
    </div>
  ),
};
