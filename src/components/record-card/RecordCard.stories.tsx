import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import EcoOutlineIcon from "~icons/material-symbols/eco-outline";
import SchoolOutlineIcon from "~icons/material-symbols/school-outline";
import TerminalIcon from "~icons/material-symbols/terminal";
import WorkOutlineIcon from "~icons/material-symbols/work-outline";
import { PageSection } from "../sections/PageSection";
import { recordCardArgTypes, sectionVariantOptions } from "../sections/story-controls";
import { Badge } from "../ui/badge";
import { RecordCard } from "./index";

const meta: Meta<typeof RecordCard.Root> = {
  title: "Patterns/Cards/RecordCard",
  component: RecordCard.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: recordCardArgTypes,
};

export default meta;
type Story = StoryObj<typeof RecordCard.Root>;

export const Default: Story = {
  args: {
    variant: "primary",
  },
  render: (args) => (
    <div className="mx-auto max-w-4xl">
      <RecordCard.Root {...args}>
        <RecordCard.Sidebar index={1} period="2024 – Present" kind="Appointment" />
        <RecordCard.Content>
          <RecordCard.Header icon={<TerminalIcon className="size-5" aria-hidden="true" />}>
            <div className="min-w-0">
              <RecordCard.Title>Principal Systems Architect</RecordCard.Title>
              <RecordCard.Subtitle>Vedhas Labs · Monorepo & Design Systems</RecordCard.Subtitle>
            </div>
          </RecordCard.Header>
          <RecordCard.Body>
            Architecting static-first Astro shells paired with accessible React islands, OKLCH
            themes, and build-time CMS pipelines.
          </RecordCard.Body>
          <RecordCard.Footer>
            <Badge variant="default" className="font-mono text-xs">
              Active
            </Badge>
            <Badge variant="outline" className="font-mono text-xs">
              TypeScript
            </Badge>
          </RecordCard.Footer>
        </RecordCard.Content>
      </RecordCard.Root>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="mx-auto max-w-4xl divide-y divide-border">
      {(
        [
          {
            variant: "primary",
            kind: "Appointment",
            title: "Primary Variant",
            icon: <WorkOutlineIcon className="size-5" aria-hidden="true" />,
          },
          {
            variant: "secondary",
            kind: "Field Survey",
            title: "Secondary Variant",
            icon: <EcoOutlineIcon className="size-5" aria-hidden="true" />,
          },
          {
            variant: "accent",
            kind: "Academic",
            title: "Accent Variant",
            icon: <SchoolOutlineIcon className="size-5" aria-hidden="true" />,
          },
          {
            variant: "neutral",
            kind: "Archive",
            title: "Neutral Variant",
            icon: <TerminalIcon className="size-5" aria-hidden="true" />,
          },
        ] as const
      ).map((item, idx) => (
        <RecordCard.Root key={item.variant} variant={item.variant}>
          <RecordCard.Sidebar index={idx + 1} period={`202${4 - idx}`} kind={item.kind} />
          <RecordCard.Content>
            <RecordCard.Header icon={item.icon}>
              <div className="min-w-0">
                <RecordCard.Title>{item.title}</RecordCard.Title>
                <RecordCard.Subtitle>variant: {item.variant}</RecordCard.Subtitle>
              </div>
            </RecordCard.Header>
            <RecordCard.Body>
              Demonstrates accent border, period highlight, and icon tint via CSS group-data
              variants.
            </RecordCard.Body>
          </RecordCard.Content>
        </RecordCard.Root>
      ))}
    </div>
  ),
};

export const InsidePageSectionVariants: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((variant) => (
        <PageSection key={variant} variant={variant} padding="compact">
          <RecordCard.Root variant="primary">
            <RecordCard.Sidebar index={1} period="2025" kind={`Section: ${variant}`} />
            <RecordCard.Content>
              <RecordCard.Header icon={<EcoOutlineIcon className="size-5" aria-hidden="true" />}>
                <div className="min-w-0">
                  <RecordCard.Title>RecordCard on {variant}</RecordCard.Title>
                  <RecordCard.Subtitle>Adapts via sectionGroupStyles</RecordCard.Subtitle>
                </div>
              </RecordCard.Header>
              <RecordCard.Body>
                Maintains readable foreground, muted metadata, and border contrast inside any
                PageSection variant.
              </RecordCard.Body>
            </RecordCard.Content>
          </RecordCard.Root>
        </PageSection>
      ))}
    </div>
  ),
};
