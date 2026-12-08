import { ArrowRight, Calendar } from "lucide-react";
import React from "react";

import { PageCtaSection } from "./PageCtaSection";
import { pageCtaSectionArgTypes } from "./story-controls";

import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof PageCtaSection> = {
  title: "Sections/PageCtaSection",
  component: PageCtaSection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: pageCtaSectionArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageCtaSection>;

export const Default: Story = {
  args: {
    subtitle: "Get started",
    title: "Ready to build something meaningful?",
    description:
      "Turn product requirements into an accessible, theme-aware experience with a clear next step.",
    variant: "primary",
    border: "none",
    actions: [
      {
        label: "Start a project",
        href: "/contact",
        variant: "secondary",
        size: "lg",
        icon: ArrowRight,
        iconPosition: "right",
      },
      {
        label: "Schedule a call",
        variant: "outline",
        size: "lg",
        icon: Calendar,
      },
    ],
  },
};

export const WithSupportingContent: Story = {
  args: {
    subtitle: "Partner with us",
    title: "Move from idea to production",
    description:
      "Bring strategy, interface design, and engineering together in one focused engagement.",
    variant: "muted",
    border: "y",
    actions: [
      {
        label: "Discuss your project",
        href: "/contact",
        variant: "default",
      },
      {
        label: "View services",
        href: "/services",
        variant: "outline",
      },
    ],
    footer: (
      <p className="text-sm text-current/70">
        Typical discovery engagements begin with a two-week scope and prototype.
      </p>
    ),
  },
};

export const ExternalAction: Story = {
  args: {
    subtitle: "Open source",
    title: "Explore the design system",
    description:
      "Browse the source, report issues, and reuse the primitives in your own applications.",
    variant: "default",
    border: "all",
    actions: [
      {
        label: "View repository",
        href: "https://github.com/kuldipem/VL",
        variant: "outline",
        external: true,
        icon: ArrowRight,
        iconPosition: "right",
      },
    ],
  },
};

export const ContentOnly: Story = {
  args: {
    subtitle: "Newsletter",
    title: "Monthly field notes",
    description:
      "No hard sell. One concise update with new work, practical lessons, and project releases.",
    variant: "accent",
  },
  render: (args) => (
    <PageCtaSection {...args}>
      <form
        className="flex max-w-xl flex-col gap-3 sm:flex-row"
        // oxlint-disable-next-line no-empty-function
        onSubmit={() => {}}
      >
        <label className="sr-only" htmlFor="cta-email">
          Email address
        </label>
        <input
          id="cta-email"
          type="email"
          placeholder="you@example.com"
          className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground"
        />
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Subscribe
        </button>
      </form>
    </PageCtaSection>
  ),
};

export const Variants: Story = {
  args: {
    subtitle: "Get started",
    title: "Ready to build something meaningful?",
    description:
      "Turn product requirements into an accessible, theme-aware experience with a clear next step.",
    border: "none",
    width: "default",
    watermarkPosition: "right",
    actions: [
      {
        label: "Start a project",
        href: "/contact",
        variant: "default",
        size: "lg",
        icon: ArrowRight,
        iconPosition: "right",
      },
      {
        label: "Schedule a call",
        variant: "outline",
        size: "lg",
        icon: Calendar,
      },
    ],
  },
  render: (args) => (
    <div className="flex flex-col">
      {(["default", "muted", "primary", "primary-dark", "secondary"] as const).map((variant) => (
        <PageCtaSection
          key={variant}
          {...args}
          variant={variant}
          watermark={variant.toUpperCase()}
        />
      ))}
    </div>
  ),
};
