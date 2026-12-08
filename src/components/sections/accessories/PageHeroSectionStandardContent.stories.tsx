import { ArrowRight, Calendar } from "lucide-react";
import React from "react";

import { Badge } from "../../ui/badge";
import { pageHeroStandardContentArgTypes } from "../story-controls";
import { PageHeroSectionStandardContent } from "./PageHeroSectionStandardContent";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof PageHeroSectionStandardContent> = {
  title: "Sections/Accessories/PageHeroSectionStandardContent",
  component: PageHeroSectionStandardContent,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: pageHeroStandardContentArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageHeroSectionStandardContent>;

export const Default: Story = {
  args: {
    eyebrow: "Case study",
    title: "Designing resilient ecological monitoring interfaces",
    subtitle:
      "How structured field data and calm typography help researchers validate sightings faster.",
    description:
      "Built with Astro islands, accessible Radix primitives, and build-time content pipelines.",
  },
  render: (args) => (
    <div className="w-[min(56rem,calc(100vw-3rem))]">
      <PageHeroSectionStandardContent {...args} />
    </div>
  ),
};

export const TitleOnly: Story = {
  args: {
    title: "Documentation",
  },
  render: (args) => (
    <div className="w-[min(56rem,calc(100vw-3rem))]">
      <PageHeroSectionStandardContent {...args} />
    </div>
  ),
};

export const WithEyebrowAndStatusBadge: Story = {
  args: {
    eyebrow: "Field Guide",
    title: "Indian Pangolin (Manis crassicaudata)",
    subtitle: "Nocturnal, burrow-dwelling mammal native to the Indian subcontinent.",
    statusBadge: <Badge variant="secondary">Endangered</Badge>,
  },
  render: (args) => (
    <div className="w-[min(56rem,calc(100vw-3rem))]">
      <PageHeroSectionStandardContent {...args} />
    </div>
  ),
};

export const WithTagsAndMetrics: Story = {
  args: {
    eyebrow: "Platform",
    title: "Monorepo Design System",
    subtitle: "Shared OKLCH theme tokens and accessible UI primitives across apps.",
    tags: ["TypeScript", "React 19", "Tailwind v4", "Radix UI"],
    metrics: [
      { label: "Components", value: "42+" },
      { label: "Themes", value: "3" },
      { label: "A11y Checks", value: "100%" },
    ],
  },
  render: (args) => (
    <div className="w-[min(56rem,calc(100vw-3rem))]">
      <PageHeroSectionStandardContent {...args} />
    </div>
  ),
};

export const WithAction: Story = {
  args: {
    eyebrow: "Get Started",
    title: "Explore the interactive component catalog",
    subtitle: "Inspect variants, keyboard navigation, and theme parity in one place.",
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
  render: (args) => (
    <div className="w-[min(56rem,calc(100vw-3rem))]">
      <PageHeroSectionStandardContent {...args} />
    </div>
  ),
};

export const FullContent: Story = {
  args: {
    eyebrow: "Engineering & Conservation",
    statusBadge: <Badge variant="outline">v2.4</Badge>,
    title: "Vedhas Labs Unified Web Platform",
    subtitle:
      "A multi-theme Astro and React architecture connecting software engineering with biodiversity research.",
    description: (
      <p>
        Combines static-first page shells with interactive React islands, deterministic Strapi
        fixtures, and zero-runtime-overhead CSS custom properties.
      </p>
    ),
    tags: ["Astro", "React", "Strapi", "OKLCH"],
    metrics: [
      { label: "Packages", value: "7" },
      { label: "Build Mode", value: "SSG" },
      { label: "Locales", value: "2" },
    ],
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
  render: (args) => (
    <div className="w-[min(56rem,calc(100vw-3rem))]">
      <PageHeroSectionStandardContent {...args} />
    </div>
  ),
};
