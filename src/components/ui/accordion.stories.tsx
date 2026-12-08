import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

const meta: Meta<typeof Accordion> = {
  title: "UI/Overlays/Accordion",
  component: Accordion,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const SingleCollapsible: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern using Radix UI primitives.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How does theme switching work?</AccordionTrigger>
        <AccordionContent>
          Styles adapt dynamically via CSS custom properties mapped to Tailwind CSS v4 semantic
          tokens.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
