import type { Meta, StoryObj } from "@storybook/react";
import { CheckCircle2, CircleDot } from "lucide-react";
import React from "react";
import { Marker, MarkerIcon } from "./marker";

const meta: Meta<typeof Marker> = {
  title: "UI/Data Display/Marker",
  component: Marker,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "separator", "border"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Marker>;

export const Default: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3">
      <Marker variant="default">
        <MarkerIcon>
          <CircleDot className="text-primary" />
        </MarkerIcon>
        <span>Active deployment in progress</span>
      </Marker>
      <Marker variant="separator">Today</Marker>
      <Marker variant="default">
        <MarkerIcon>
          <CheckCircle2 className="text-primary" />
        </MarkerIcon>
        <span>Storybook configuration completed</span>
      </Marker>
    </div>
  ),
};
