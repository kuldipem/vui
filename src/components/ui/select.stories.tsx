import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./select";

const meta: Meta<typeof Select> = {
  title: "UI/Forms/Select",
  component: Select,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  render: () => (
    <div className="w-64">
      <Select defaultValue="pipaliya">
        <SelectTrigger>
          <SelectValue placeholder="Select a theme..." />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Themes</SelectLabel>
            <SelectItem value="pipaliya">Pipaliya (Portfolio)</SelectItem>
            <SelectItem value="developer">Developer</SelectItem>
            <SelectItem value="conservation">Conservation</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
};
