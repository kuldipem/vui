import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Tag } from "./tag";

const meta: Meta<typeof Tag> = {
  title: "UI/Data Display/Tag",
  component: Tag,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "brand", "outline", "accent"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tag>;

export const Default: Story = {
  args: {
    label: "TypeScript",
    variant: "default",
    size: "md",
  },
};

export const Brand: Story = {
  args: {
    label: "Featured Project",
    variant: "brand",
    withHash: true,
  },
};

export const Accent: Story = {
  args: {
    label: "Design System",
    variant: "accent",
    count: 42,
  },
};

export const Dismissible: Story = {
  args: {
    label: "Filter: Active",
    variant: "outline",
    onDismiss: () => alert("Dismissed tag"),
  },
};
