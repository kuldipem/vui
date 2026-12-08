import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar, Compass, Layers, PawPrint } from "lucide-react";
import React from "react";
import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions, telemetryGridArgTypes } from "../sections/story-controls";
import { TelemetryGrid } from "./TelemetryGrid";
import type { TelemetryTileProps } from "./types";

const sampleItems: readonly TelemetryTileProps[] = [
  { code: "TEL_01", value: "8+", label: "Years Engineering", subtext: "Production architecture" },
  { code: "TEL_02", value: "40+", label: "Shipped Systems", subtext: "Web platforms & monorepos" },
  { code: "TEL_03", value: "250+", label: "Species Logged", subtext: "Avian & mammalian" },
  {
    code: "TEL_04",
    value: "100%",
    label: "Ethical Distance",
    subtext: "Zero-intrusion fieldcraft",
  },
];

const meta: Meta<typeof TelemetryGrid> = {
  title: "Patterns/Grids & Layouts/TelemetryGrid",
  component: TelemetryGrid,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: telemetryGridArgTypes,
};

export default meta;
type Story = StoryObj<typeof TelemetryGrid>;

export const Default: Story = {
  args: {
    items: sampleItems,
    dividers: true,
    ariaLabel: "Telemetry Milestones",
  },
  render: (args) => (
    <div className="mx-auto max-w-6xl">
      <TelemetryGrid {...args} />
    </div>
  ),
};

export const BoxedCards: Story = {
  args: {
    items: sampleItems,
    dividers: false,
    ariaLabel: "Boxed Telemetry Milestones",
  },
  render: (args) => (
    <div className="mx-auto max-w-6xl">
      <TelemetryGrid {...args} />
    </div>
  ),
};

const archivalItems: readonly TelemetryTileProps[] = [
  {
    code: "SPEC_01",
    value: "250+",
    label: "Species Documented",
    subtext: "Verified across field expeditions",
    icon: <PawPrint />,
  },
  {
    code: "EXP_02",
    value: "48",
    label: "Field Expeditions",
    subtext: "Sanctuaries & coastal habitats",
    icon: <Compass />,
  },
  {
    code: "SPAN_03",
    value: "2013–2025",
    label: "Observation Span",
    subtext: "Continuous field chronology",
    icon: <Calendar />,
  },
  {
    code: "CLASS_04",
    value: "4",
    label: "Taxonomic Classes",
    subtext: "Aves, Mammalia, Reptilia, Amphibia",
    icon: <Layers />,
  },
];

export const Archival: Story = {
  args: {
    items: archivalItems,
    variant: "archival",
    dividers: true,
    ariaLabel: "Archival Species Telemetry",
  },
  render: (args) => (
    <PageSection variant="primary-dark" padding="compact">
      <TelemetryGrid {...args} />
    </PageSection>
  ),
};

export const Detail: Story = {
  args: {
    items: [
      {
        code: "TIMING_01",
        label: "Best Time",
        value: "October to June (post-monsoon through dry summer sightings).",
        icon: <Calendar />,
      },
      {
        code: "TIMING_02",
        label: "Park Timings",
        value: "Morning 06:00–09:00 · Afternoon 15:00–18:00.",
        icon: <Compass />,
      },
      {
        code: "TIMING_03",
        label: "Weekly Closure",
        value: "Wednesday (Full Day) & Monsoon Season (June 16 – Oct 15).",
      },
      {
        code: "TIMING_04",
        label: "Wildlife Highlights",
        value: "Asiatic Lion, Indian Leopard, Marsh Crocodile, Paradise Flycatcher.",
        icon: <PawPrint />,
      },
    ],
    columns: 2,
    variant: "detail",
    dividers: false,
    ariaLabel: "Detail Telemetry",
  },
  render: (args) => (
    <div className="mx-auto max-w-4xl">
      <TelemetryGrid {...args} />
    </div>
  ),
};

export const DetailWithDividers: Story = {
  args: {
    ...Detail.args,
    dividers: true,
    ariaLabel: "Detail Telemetry with Dividers",
  },
  render: (args) => (
    <div className="mx-auto max-w-4xl">
      <TelemetryGrid {...args} />
    </div>
  ),
};

export const ArchivalTwoColumn: Story = {
  args: {
    items: [
      {
        code: "USD",
        label: "International Guests",
        value: "$420",
        subtext: "Per vehicle · up to 4 guests",
      },
      {
        code: "INR",
        label: "Indian Nationals",
        value: "₹18,500",
        subtext: "Per vehicle · up to 4 guests",
      },
    ],
    columns: 2,
    variant: "archival",
    dividers: false,
    ariaLabel: "Two-Column Archival Telemetry",
  },
  render: (args) => (
    <div className="mx-auto max-w-4xl">
      <TelemetryGrid {...args} />
    </div>
  ),
};

export const ThreeColumns: Story = {
  args: {
    items: sampleItems.slice(0, 3),
    columns: 3,
    dividers: false,
    ariaLabel: "Three-Column Telemetry Grid",
  },
  render: (args) => (
    <div className="mx-auto max-w-5xl">
      <TelemetryGrid {...args} />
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
          <p className="font-mono text-xs font-semibold uppercase opacity-75">Variant: {variant}</p>
          <TelemetryGrid items={sampleItems} dividers />
        </PageSection>
      ))}
    </div>
  ),
};
