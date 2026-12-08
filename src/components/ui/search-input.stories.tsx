import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { SearchInput } from "./search-input";

const meta: Meta<typeof SearchInput> = {
  title: "UI/Forms/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
  args: {
    placeholder: "Search documentation...",
  },
};

export const Interactive: Story = {
  render: () => {
    const [query, setQuery] = useState("Storybook");
    return (
      <div className="w-80">
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder="Search components..."
        />
      </div>
    );
  },
};
