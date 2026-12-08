import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { PageSection } from "./PageSection";
import { pageSectionArgTypes, sectionVariantOptions } from "./story-controls";

const meta: Meta<typeof PageSection> = {
  title: "Sections/PageSection",
  component: PageSection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: pageSectionArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageSection>;

export const Default: Story = {
  args: {
    variant: "default",
    width: "default",
    padding: "default",
    border: "default",
    height: "viewport-50",
  },
};

export const WithContent: Story = {
  args: {
    border: "y",
    height: "viewport-50",
  },
  render: (args) => (
    <PageSection {...args}>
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
    </PageSection>
  ),
};

export const Featured: Story = {
  args: {
    variant: "primary",
    border: "none",
    watermark: "Habitat",
    height: "viewport-50",
  },
  render: (args) => (
    <PageSection {...args}>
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
    </PageSection>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div>
      {sectionVariantOptions.map((variant) => (
        <PageSection
          key={variant}
          variant={variant}
          border="none"
          padding="compact"
          height="viewport-50"
        >
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl">{variant}</h1>
          </div>
        </PageSection>
      ))}
    </div>
  ),
};

export const WithWatermark: Story = {
  args: {
    variant: "muted",
    watermark: "Fieldwork",
    watermarkPosition: "left-bottom",
    watermarkSize: "lg",
    height: "viewport-50",
  },
};
