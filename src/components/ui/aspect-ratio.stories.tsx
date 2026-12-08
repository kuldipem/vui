import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { AspectRatio } from "./aspect-ratio";

const meta: Meta<typeof AspectRatio> = {
  title: "UI/Layout/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof AspectRatio>;

export const SixteenByNine: Story = {
  render: () => (
    <div className="w-96 overflow-hidden rounded-lg border border-border shadow-sm">
      <AspectRatio ratio={16 / 9} className="flex items-center justify-center bg-muted">
        <span className="font-mono text-muted-foreground text-sm">16 : 9 Ratio</span>
      </AspectRatio>
    </div>
  ),
};

export const Square: Story = {
  render: () => (
    <div className="w-48 overflow-hidden rounded-lg border border-border shadow-sm">
      <AspectRatio ratio={1} className="flex items-center justify-center bg-muted">
        <span className="font-mono text-muted-foreground text-sm">1 : 1 Ratio</span>
      </AspectRatio>
    </div>
  ),
};
