import type { Meta, StoryObj } from "@storybook/react";
import { Bold, Italic, Underline } from "lucide-react";
import React from "react";
import { Toggle } from "./toggle";

const meta: Meta<typeof Toggle> = {
  title: "UI/Actions/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: {
    "aria-label": "Toggle bold",
    children: <Bold className="size-4" />,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    "aria-label": "Toggle italic",
    children: <Italic className="size-4" />,
  },
};

export const WithText: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle aria-label="Toggle underline" variant="outline">
        <Underline className="size-4" />
        <span>Underline</span>
      </Toggle>
    </div>
  ),
};
