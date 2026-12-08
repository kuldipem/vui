import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

const meta: Meta<typeof RadioGroup> = {
  title: "UI/Forms/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="pipaliya">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="pipaliya" id="r1" />
        <Label htmlFor="r1">Pipaliya Theme</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="developer" id="r2" />
        <Label htmlFor="r2">Developer Theme</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="conservation" id="r3" />
        <Label htmlFor="r3">Conservation Theme</Label>
      </div>
    </RadioGroup>
  ),
};
