import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ThemeSwitcher } from "./theme-switcher";

const meta: Meta<typeof ThemeSwitcher> = {
  title: "Theming/ThemeSwitcher",
  component: ThemeSwitcher,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof ThemeSwitcher>;

export const Default: Story = {
  args: {
    showLabel: false,
    variant: "outline",
  },
};

export const WithLabel: Story = {
  args: {
    showLabel: true,
    variant: "outline",
  },
};

export const GhostVariant: Story = {
  args: {
    showLabel: true,
    variant: "ghost",
  },
};

export const InNavigationHeader: Story = {
  render: () => (
    <header className="flex w-96 items-center justify-between rounded-lg border border-border bg-card p-4 shadow-sm">
      <span className="font-semibold text-foreground text-sm">Design System</span>
      <div className="flex items-center gap-2">
        <ThemeSwitcher showLabel variant="outline" size="sm" />
      </div>
    </header>
  ),
};
