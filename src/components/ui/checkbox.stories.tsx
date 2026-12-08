import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

const meta: Meta<typeof Checkbox> = {
  title: "UI/Forms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    id: "terms",
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms2" defaultChecked />
      <Label htmlFor="terms2" className="cursor-pointer text-sm font-medium leading-none">
        Accept terms and conditions
      </Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Checkbox id="disabled-check" disabled />
      <Label htmlFor="disabled-check" className="text-sm font-medium leading-none opacity-50">
        Disabled option
      </Label>
    </div>
  ),
};
