import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ArchitectureIcon from "~icons/material-symbols/architecture";
import EcoOutlineIcon from "~icons/material-symbols/eco-outline";
import MonitoringIcon from "~icons/material-symbols/monitoring";
import TerminalIcon from "~icons/material-symbols/terminal";
import { PageSectionWithTitle } from "../sections/PageSectionWithTitle";
import { quadrantGridArgTypes, sectionVariantOptions } from "../sections/story-controls";
import { Badge } from "../ui/badge";
import { QuadrantCard } from "./QuadrantCard";
import { QuadrantGrid } from "./QuadrantGrid";

const meta: Meta<typeof QuadrantGrid> = {
  title: "Patterns/Grids & Layouts/QuadrantGrid",
  component: QuadrantGrid,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: quadrantGridArgTypes,
};

export default meta;
type Story = StoryObj<typeof QuadrantGrid>;

export const Default: Story = {
  args: {
    rounded: "2xl",
  },
  render: (args) => (
    <div className="mx-auto max-w-5xl">
      <QuadrantGrid {...args}>
        <QuadrantCard
          tag="Architecture"
          icon={<ArchitectureIcon />}
          footer="Astro SSG + React Islands"
          footerBorder
        >
          <h3 className="font-display text-xl font-semibold">Static-First Delivery</h3>
          <p className="mt-2 text-sm opacity-80">
            Zero-JS HTML shells hydrated selectively where interactive state is required.
          </p>
        </QuadrantCard>
        <QuadrantCard
          tag="Conservation"
          icon={<EcoOutlineIcon />}
          footer="312 Taxa Documented"
          footerBorder
        >
          <h3 className="font-display text-xl font-semibold">Field Observation Atlas</h3>
          <p className="mt-2 text-sm opacity-80">
            Structured species checklists paired with habitat and transect metadata.
          </p>
        </QuadrantCard>
        <QuadrantCard
          tag="Telemetry"
          icon={<MonitoringIcon />}
          footer="OKLCH Token System"
          footerBorder
        >
          <h3 className="font-display text-xl font-semibold">Multi-Theme Parity</h3>
          <p className="mt-2 text-sm opacity-80">
            Three semantic themes with light and dark modes via CSS custom properties.
          </p>
        </QuadrantCard>
        <QuadrantCard tag="Tooling" icon={<TerminalIcon />} footer="Vite+ & Storybook" footerBorder>
          <h3 className="font-display text-xl font-semibold">Unified Monorepo</h3>
          <p className="mt-2 text-sm opacity-80">
            Shared UI primitives, hooks, and content schemas validated in one pipeline.
          </p>
        </QuadrantCard>
      </QuadrantGrid>
    </div>
  ),
};

export const PaddingAndRoundedVariants: Story = {
  render: () => (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      {(["compact", "normal", "relaxed"] as const).map((padding, index) => {
        const rounded = (["lg", "xl", "2xl"] as const)[index];
        return (
          <QuadrantGrid key={padding} rounded={rounded}>
            <QuadrantCard
              tag={`padding: ${padding}`}
              padding={padding}
              icon={<ArchitectureIcon />}
              footer={`rounded: ${rounded}`}
              footerBorder
            >
              <h3 className="font-display text-lg font-semibold">Compact Matrix Cell</h3>
              <p className="mt-1.5 text-sm opacity-80">
                Demonstrates spacing scale for CVA padding and grid border radius variants.
              </p>
            </QuadrantCard>
            <QuadrantCard
              tag={`rounded: ${rounded}`}
              padding={padding}
              icon={<TerminalIcon />}
              footer="Optional footer without border"
            >
              <h3 className="font-display text-lg font-semibold">Secondary Cell</h3>
              <p className="mt-1.5 text-sm opacity-80">
                Footer border can be toggled independently per quadrant card.
              </p>
            </QuadrantCard>
          </QuadrantGrid>
        );
      })}
    </div>
  ),
};

export const WithHeaderAccessory: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <QuadrantGrid>
        <QuadrantCard
          tag="Channel 01"
          headerAccessory={<Badge variant="outline">Live</Badge>}
          footer="Updated 2m ago"
          footerBorder
        >
          <h3 className="font-display text-xl font-semibold">Custom Header Accessory</h3>
          <p className="mt-2 text-sm opacity-80">
            Pass any badge, status indicator, or button into `headerAccessory` instead of `icon`.
          </p>
        </QuadrantCard>
        <QuadrantCard tag="Channel 02" icon={<EcoOutlineIcon />}>
          <h3 className="font-display text-xl font-semibold">Minimal Card</h3>
          <p className="mt-2 text-sm opacity-80">
            Omits the optional `footer` slot when only primary content is needed.
          </p>
        </QuadrantCard>
      </QuadrantGrid>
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
        <PageSectionWithTitle
          key={variant}
          variant={variant}
          padding="compact"
          subtitle={`Variant: ${variant}`}
          title={`QuadrantGrid on ${variant}`}
        >
          <QuadrantGrid>
            <QuadrantCard
              tag="Signal"
              icon={<MonitoringIcon />}
              footer="Group-aware surface & border"
              footerBorder
            >
              <h3 className="font-display text-lg font-semibold">Adaptive Contrast</h3>
              <p className="mt-2 text-sm opacity-80">
                Uses sectionGroupStyles to maintain legibility on both neutral and solid sections.
              </p>
            </QuadrantCard>
            <QuadrantCard
              tag="Ecology"
              icon={<EcoOutlineIcon />}
              footer="Hairline divider grid"
              footerBorder
            >
              <h3 className="font-display text-lg font-semibold">Consistent Tokens</h3>
              <p className="mt-2 text-sm opacity-80">
                Tag, icon, body text, and divider borders adapt automatically via data-variant.
              </p>
            </QuadrantCard>
          </QuadrantGrid>
        </PageSectionWithTitle>
      ))}
    </div>
  ),
};
