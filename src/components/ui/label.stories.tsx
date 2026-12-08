import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Input } from "./input";
import { Label } from "./label";

const meta: Meta<typeof Label> = {
  title: "UI/Forms/Label",
  component: Label,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    children: "Email Address",
    htmlFor: "email-input",
  },
};

export const WithInput: Story = {
  render: () => (
    <div className="grid w-80 max-w-sm items-center gap-1.5">
      <Label htmlFor="picture">Profile Picture</Label>
      <Input id="picture" type="file" />
    </div>
  ),
};
