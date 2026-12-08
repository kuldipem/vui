import React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { PageSectionWithTitle } from "./PageSectionWithTitle";
import { pageSectionArgTypes, sectionVariantOptions } from "./story-controls";

import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof PageSectionWithTitle> = {
  title: "Sections/PageSectionWithTitle",
  component: PageSectionWithTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: pageSectionArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageSectionWithTitle>;

export const Default: Story = {
  args: {
    variant: "default",
    width: "default",
    padding: "default",
    border: "default",
    height: "viewport-50",
    subtitle: "Watermark controls",
    title: "Positioned and sized from PageSection",
    description:
      "Control watermarkPosition and watermarkSize (predefined presets or custom CSS font-size values) directly on PageSection.",
  },
};

export const WithContent: Story = {
  args: {
    border: "y",
    height: "viewport-50",
    subtitle: "Watermark controls",
    title: "Positioned and sized from PageSection",
    description:
      "Control watermarkPosition and watermarkSize (predefined presets or custom CSS font-size values) directly on PageSection.",
  },
  render: (args) => (
    <PageSectionWithTitle {...args}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["Accessible", "Responsive", "Themeable"].map((item) => (
          <Card key={item} className="bg-card/60">
            <CardHeader>
              <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                {item}
              </p>
              <CardTitle>{item} by default</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Semantic tokens and predictable composition keep this pattern consistent.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageSectionWithTitle>
  ),
};

export const Featured: Story = {
  args: {
    variant: "primary",
    border: "none",
    watermark: "Habitat",
    height: "viewport-50",
    subtitle: "Watermark controls",
    title: "Positioned and sized from PageSection",
    description:
      "Control watermarkPosition and watermarkSize (predefined presets or custom CSS font-size values) directly on PageSection.",
  },
  render: (args) => (
    <PageSectionWithTitle {...args}>
      <dl className="grid gap-4 sm:grid-cols-3">
        {[
          ["121+", "species recorded"],
          ["18", "active surveys"],
          ["24", "habitats mapped"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-lg border border-primary-foreground/20 p-5">
            <dd className="font-display text-3xl font-semibold text-primary-foreground">{value}</dd>
            <dt className="mt-1 text-sm text-primary-foreground/70">{label}</dt>
          </div>
        ))}
      </dl>
    </PageSectionWithTitle>
  ),
};

export const AllVariants: Story = {
  args: {
    subtitle: "Watermark controls",
    title: "Positioned and sized from PageSection",
    description:
      "Control watermarkPosition and watermarkSize (predefined presets or custom CSS font-size values) directly on PageSection.",
  },
  render: (args) => (
    <div>
      {sectionVariantOptions.map((variant) => (
        <PageSectionWithTitle
          key={variant}
          variant={variant}
          border="none"
          padding="compact"
          height="viewport-50"
          {...args}
        />
      ))}
    </div>
  ),
};

export const SemanticElements: Story = {
  args: {
    as: "article",
    ariaLabel: "Engineering article",
    subtitle: "Watermark controls",
    title: "Positioned and sized from PageSection",
    description:
      "Control watermarkPosition and watermarkSize (predefined presets or custom CSS font-size values) directly on PageSection.",
  },
  argTypes: {
    as: {
      control: "select",
      options: ["section", "div", "header", "main", "article"],
    },
  },
};

export const WithWatermark: Story = {
  args: {
    variant: "muted",
    subtitle: "Watermark controls",
    title: "Positioned and sized from PageSection",
    description:
      "Control watermarkPosition and watermarkSize (predefined presets or custom CSS font-size values) directly on PageSection.",
    watermark: "Fieldwork",
    watermarkPosition: "left-bottom",
    watermarkSize: "lg",
  },
};
