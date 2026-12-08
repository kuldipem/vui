import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Spinner } from "./spinner";

const meta: Meta<typeof Spinner> = {
  title: "UI/Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {
    className: "size-5 text-primary",
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-4 text-muted-foreground" />
      <Spinner className="size-6 text-primary" />
      <Spinner className="size-8 text-primary" />
    </div>
  ),
};
