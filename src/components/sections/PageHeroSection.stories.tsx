import { ArrowRight, Calendar, Layers } from "lucide-react";
import React from "react";

import { Badge } from "../ui/badge";
import { PageHeroSection } from "./PageHeroSection";
import { pageHeroSectionArgTypes } from "./story-controls";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof PageHeroSection> = {
  title: "Sections/PageHeroSection",
  component: PageHeroSection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: pageHeroSectionArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageHeroSection>;

export const Default: Story = {
  args: {
    eyebrow: "Guides",
    title: "Building accessible Astro & React experiences",
    subtitle:
      "Practical architecture notes on static-first rendering, React islands, and theme-aware UI primitives.",
    description:
      "Every section uses semantic tokens so components adapt seamlessly across developer, conservation, and pipaliya themes.",
    tags: ["Astro", "React", "Tailwind v4", "Accessibility"],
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

export const WithBackLink: Story = {
  args: {
    backLink: {
      href: "/species",
      label: "All species",
    },
    eyebrow: "Species Profile",
    statusBadge: <Badge variant="secondary">Least Concern</Badge>,
    title: "Indian Grey Hornbill",
    subtitle: "Ocyceros birostris — common urban and woodland frugivore across the Indian plains.",
    metrics: [
      { label: "Region", value: "Indian Subcontinent" },
      { label: "Habitat", value: "Deciduous & Urban" },
      { label: "Observations", value: "148" },
    ],
  },
};

export const WithMedia: Story = {
  args: {
    eyebrow: "Featured Project",
    statusBadge: <Badge variant="outline">Active</Badge>,
    title: "Field Telemetry & Sighting Atlas",
    subtitle: "Structured biodiversity observations paired with geospatial habitat context.",
    tags: ["TypeScript", "Strapi", "SSG"],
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
    media: (
      <div className="rounded-xl border border-border bg-muted/60 p-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Layers className="size-4 text-primary" aria-hidden="true" />
            <span>Media Slot Preview</span>
          </div>
          <Badge variant="secondary">16:10</Badge>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-background p-3">
            <p className="font-mono text-xs text-muted-foreground">TRANSECTS</p>
            <p className="mt-1 font-display text-xl font-semibold text-foreground">24</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-3">
            <p className="font-mono text-xs text-muted-foreground">TAXA LOGGED</p>
            <p className="mt-1 font-display text-xl font-semibold text-foreground">312</p>
          </div>
        </div>
      </div>
    ),
  },
};

export const WithChildren: Story = {
  args: {
    eyebrow: "Documentation",
    title: "Component & Token Reference",
    subtitle: "Browse sections, primitives, and layout utilities.",
    children: (
      <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
        <span className="font-mono text-xs text-muted-foreground uppercase">Jump to:</span>
        <Badge variant="outline">Primitives</Badge>
        <Badge variant="outline">Sections</Badge>
        <Badge variant="outline">Themes</Badge>
      </div>
    ),
  },
};

export const Variants: Story = {
  args: {
    eyebrow: "Guides",
    title: "Building accessible Astro & React experiences",
    subtitle:
      "Practical architecture notes on static-first rendering, React islands, and theme-aware UI primitives.",
    description:
      "Every section uses semantic tokens so components adapt seamlessly across developer, conservation, and pipaliya themes.",
    tags: ["Astro", "React", "Tailwind v4", "Accessibility"],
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
    <div className="flex flex-col">
      {(["default", "muted", "primary", "primary-dark", "secondary"] as const).map((variant) => (
        <PageHeroSection
          key={variant}
          {...args}
          variant={variant}
          watermark={variant.toUpperCase()}
          eyebrow={`Variant: ${variant}`}
          title={`PageHeroSection (${variant})`}
          subtitle="Demonstrates surface contrast, typography hierarchy, and border behavior."
          tags={["Theme-aware", "OKLCH"]}
        />
      ))}
    </div>
  ),
};

const SAMPLE_SPECIMEN_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#1e293b"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="32">ARCHIVAL SPECIMEN // 16:9</text></svg>',
  );

export const WithBreadcrumbsAndFigure: Story = {
  args: {
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Guides", href: "/guides" },
      { label: "Software architecture boundary checklist" },
    ],
    eyebrow: "[FIELD GUIDE // ARCHITECT]",
    statusBadge: (
      <Badge variant="outline" className="font-mono text-xs uppercase">
        v2.1.0 · 9 A4 pages
      </Badge>
    ),
    title: "Software architecture boundary checklist",
    subtitle: "Printable rules for ownership, failure modes, performance, and reversible delivery.",
    figure: {
      src: SAMPLE_SPECIMEN_SVG,
      alt: "Software architecture boundary checklist cover",
      caption: "FIG. 01 // FIELD SPECIMEN: Software architecture boundary checklist",
      reference: "ARCHIVAL REF: v2.1.0 // ARCHITECT",
    },
  },
};
