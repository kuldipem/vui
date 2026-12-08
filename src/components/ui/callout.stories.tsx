import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Callout } from "./callout";

const meta: Meta<typeof Callout> = {
  title: "UI/Feedback/Callout",
  component: Callout,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["note", "tip", "warning", "info"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Callout>;

export const Note: Story = {
  args: {
    variant: "note",
    title: "Theme Token Architecture",
    children: "Never use hard-coded Tailwind palette colors. Always use the semantic tokens.",
  },
};

export const Tip: Story = {
  args: {
    variant: "tip",
    title: "Zero-FOUC Initialization",
    children: "Theme mode is determined before first paint to prevent layout or color shifts.",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    title: "Breaking Change Notice",
    children: "Ensure legacy classNames are migrated before upgrading to the next major release.",
  },
};

export const Info: Story = {
  args: {
    variant: "info",
    title: "Package Info",
    children: "Components are built with React 19 and Tailwind CSS v4.",
  },
};
