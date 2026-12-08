import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./combobox";

const meta: Meta<typeof Combobox> = {
  title: "UI/Forms/Combobox",
  component: Combobox,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Combobox>;

const frameworks = [
  { value: "astro", label: "Astro" },
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "tailwind", label: "Tailwind CSS" },
];

export const Default: Story = {
  render: () => (
    <div className="w-72">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="Select framework..." />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: { value: string; label: string }) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  ),
};
