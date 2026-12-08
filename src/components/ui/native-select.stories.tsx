import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "./native-select";

const meta: Meta<typeof NativeSelect> = {
  title: "UI/Forms/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NativeSelect>;

export const Default: Story = {
  render: () => (
    <NativeSelect defaultValue="astro">
      <NativeSelectOption value="astro">Astro 7</NativeSelectOption>
      <NativeSelectOption value="react">React 19</NativeSelectOption>
      <NativeSelectOption value="tailwind">Tailwind v4</NativeSelectOption>
    </NativeSelect>
  ),
};

export const Grouped: Story = {
  render: () => (
    <NativeSelect defaultValue="developer">
      <NativeSelectOptGroup label="Themes">
        <NativeSelectOption value="pipaliya">Pipaliya</NativeSelectOption>
        <NativeSelectOption value="developer">Developer</NativeSelectOption>
        <NativeSelectOption value="conservation">Conservation</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
};
