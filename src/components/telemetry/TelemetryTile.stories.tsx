import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar, Compass } from "lucide-react";
import React from "react";
import { TelemetryTile } from "./TelemetryTile";

const meta: Meta<typeof TelemetryTile> = {
  title: "Patterns/Grids & Layouts/TelemetryTile",
  component: TelemetryTile,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["compact", "archival", "detail"],
    },
    dividers: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof TelemetryTile>;

export const Compact: Story = {
  args: {
    code: "TEL_01",
    value: "8+",
    label: "Years Engineering",
    subtext: "Production architecture",
    variant: "compact",
    dividers: true,
  },
  render: (args) => (
    <div className="max-w-xs">
      <TelemetryTile {...args} />
    </div>
  ),
};

export const CompactBoxed: Story = {
  args: {
    ...Compact.args,
    dividers: false,
  },
  render: (args) => (
    <div className="max-w-xs">
      <TelemetryTile {...args} />
    </div>
  ),
};

export const Archival: Story = {
  args: {
    code: "USD",
    value: "$420",
    label: "International Guests",
    subtext: "Per vehicle · up to 4 guests",
    icon: <Compass />,
    variant: "archival",
    dividers: false,
  },
  render: (args) => (
    <div className="max-w-sm">
      <TelemetryTile {...args} />
    </div>
  ),
};

export const Detail: Story = {
  args: {
    code: "SEASON",
    label: "Best Time",
    value: "October to June (post-monsoon through dry summer sightings).",
    icon: <Calendar />,
    variant: "detail",
    dividers: false,
  },
  render: (args) => (
    <div className="max-w-sm">
      <TelemetryTile {...args} />
    </div>
  ),
};

export const DetailWithSubtext: Story = {
  args: {
    ...Detail.args,
    subtext: "Peak Asiatic Lion sightings occur March–May near waterholes.",
  },
  render: (args) => (
    <div className="max-w-sm">
      <TelemetryTile {...args} />
    </div>
  ),
};
