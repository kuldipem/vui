import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight, Sparkles } from "lucide-react";
import React from "react";
import { Button } from "../../ui/button";
import { sectionHeaderArgTypes } from "../story-controls";
import { PageSectionHeader } from "./PageSectionHeader";

const meta: Meta<typeof PageSectionHeader> = {
  title: "Sections/Accessories/PageSectionHeader",
  component: PageSectionHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: sectionHeaderArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageSectionHeader>;

export const Default: Story = {
  args: {
    subtitle: "Overview",
    subtitleVariant: "text",
    title: "A clear and flexible heading",
    description: "Page section headers share a consistent title hierarchy and responsive layout.",
  },
  render: (args) => (
    <div className="w-[min(48rem,calc(100vw-3rem))]">
      <PageSectionHeader {...args} />
    </div>
  ),
};

export const BadgeSubtitle: Story = {
  args: {
    subtitle: "Featured",
    subtitleVariant: "badge",
    badgeIcon: Sparkles,
    title: "A featured section",
    description: "Use a badge subtitle when the heading needs an additional visual label.",
  },
  render: (args) => (
    <div className="w-[min(48rem,calc(100vw-3rem))]">
      <PageSectionHeader {...args} />
    </div>
  ),
};

export const WithAccessory: Story = {
  args: {
    subtitle: "Projects",
    title: "Selected work",
    description: "Recent product, platform, and design system engagements.",
  },
  render: (args) => (
    <div className="w-[min(48rem,calc(100vw-3rem))]">
      <PageSectionHeader
        {...args}
        headerAccessory={
          <Button variant="outline">
            Browse all
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        }
      />
    </div>
  ),
};

export const HeadingLevels: Story = {
  render: () => (
    <div className="flex w-[min(48rem,calc(100vw-3rem))] flex-col gap-8">
      {(["h1", "h2", "h3"] as const).map((level) => (
        <PageSectionHeader
          key={level}
          subtitle={`<${level}> heading`}
          title={`Heading rendered with ${level}`}
          description="Choose the heading level that matches the page's document outline."
          titleHeadingLevel={level}
        />
      ))}
    </div>
  ),
};
