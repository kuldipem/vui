import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Label } from "./label";
import { Switch } from "./switch";

const meta: Meta<typeof Switch> = {
  title: "UI/Forms/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    id: "airplane-mode",
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="dark-mode" defaultChecked />
      <Label htmlFor="dark-mode">Enable Dark Mode</Label>
    </div>
  ),
};

export const Small: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="small-toggle" size="sm" defaultChecked />
      <Label htmlFor="small-toggle" className="text-xs">
        Compact Mode
      </Label>
    </div>
  ),
};
