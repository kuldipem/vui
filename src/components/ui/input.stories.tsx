import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
  title: "UI/Forms/Input",
  component: Input,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter full name...",
    type: "text",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled field...",
    disabled: true,
    value: "Read-only value",
  },
};

export const Invalid: Story = {
  args: {
    defaultValue: "invalid-email@",
    "aria-invalid": true,
  },
};
