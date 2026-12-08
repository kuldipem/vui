import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Separator } from "./separator";

const meta: Meta<typeof Separator> = {
  title: "UI/Data Display/Separator",
  component: Separator,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const Horizontal: Story = {
  render: () => (
    <div className="w-80 space-y-3">
      <div className="space-y-1">
        <h4 className="font-medium text-foreground text-sm">Theme Settings</h4>
        <p className="text-muted-foreground text-xs">Configure global preferences.</p>
      </div>
      <Separator orientation="horizontal" />
      <div className="flex items-center gap-4 text-xs">
        <span>Light</span>
        <Separator orientation="vertical" className="h-4" />
        <span>Dark</span>
        <Separator orientation="vertical" className="h-4" />
        <span>System</span>
      </div>
    </div>
  ),
};
