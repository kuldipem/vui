import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { CopyButton } from "./copy-button";

const meta: Meta<typeof CopyButton> = {
  title: "UI/Actions/CopyButton",
  component: CopyButton,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof CopyButton>;

export const Default: Story = {
  args: {
    value: "pnpm add @vedhaslabs/ui",
    label: "Copy Command",
    copiedLabel: "Copied!",
  },
};

export const CustomDuration: Story = {
  args: {
    value: "https://vedhaslabs.com",
    label: "Copy Link",
    copiedLabel: "Link Copied!",
    durationMs: 3000,
  },
};

export const InsideCodeSnippet: Story = {
  render: () => (
    <div className="flex w-96 items-center justify-between rounded-md border border-border bg-muted px-3 py-2 font-mono text-sm">
      <code className="text-foreground">npx storybook@latest init</code>
      <CopyButton value="npx storybook@latest init" size="sm" variant="ghost" />
    </div>
  ),
};
