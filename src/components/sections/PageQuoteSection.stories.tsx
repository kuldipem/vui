import { ArrowRight } from "lucide-react";
import React from "react";

import { Button } from "../ui/button";
import { PageQuoteSection } from "./PageQuoteSection";
import { pageQuoteSectionArgTypes } from "./story-controls";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof PageQuoteSection> = {
  title: "Sections/PageQuoteSection",
  component: PageQuoteSection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: pageQuoteSectionArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageQuoteSection>;

export const Default: Story = {
  args: {
    eyebrow: "Field Dispatch",
    title: "Simple Title",
    quote:
      "Good field tools stay quiet in the hand so the observer can keep their eyes on the canopy.",
    author: "Kuldip Pipaliya",
    role: "Systems & Fieldwork",
    location: "Gir Landscape, Gujarat",
    variant: "muted",
  },
};

export const Minimal: Story = {
  args: {
    eyebrow: "Principle",
    quote: "Observe first, classify second, and never let the interface outshine the specimen.",
  },
};

export const RichQuoteNode: Story = {
  args: {
    eyebrow: "Manifesto",
    quote: (
      <span>
        Build software with the patience of a naturalist:{" "}
        <span className="text-primary underline decoration-primary/40 underline-offset-4">
          measure carefully, document honestly
        </span>
        , and design for decades.
      </span>
    ),
    author: "Vedhas Labs",
    location: "Ahmedabad",
    variant: "default",
  },
};

export const WithChildren: Story = {
  args: {
    eyebrow: "Conservation Note",
    quote:
      "Every local checklist becomes valuable when timestamps, habitat notes, and uncertainties are preserved together.",
    author: "Field Research Collective",
    role: "Biodiversity Archive",
    variant: "muted",
    children: (
      <div className="mt-8 flex justify-center">
        <Button type="button" variant="outline" size="sm">
          Read field methodology
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    ),
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col">
      {(["default", "muted", "primary", "secondary"] as const).map((variant) => (
        <PageQuoteSection
          key={variant}
          variant={variant}
          watermark={variant.toUpperCase()}
          eyebrow={`Variant: ${variant}`}
          title="Simple Title"
          quote="Clarity in typography and contrast ensures field notes remain legible across every theme."
          author="Design System"
          location="Sasan Gir, Gujarat // 21°08'N 70°32'E"
          role={variant}
        />
      ))}
    </div>
  ),
};
