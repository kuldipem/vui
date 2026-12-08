import { expect } from "storybook/test";

import { ShareBar } from "./index";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof ShareBar> = {
  component: ShareBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof ShareBar>;

export const Default: Story = {
  args: {
    url: "https://vedhaslabs.com/blog/asiatic-lion-corridors",
    title: "Asiatic Lion Corridors of Saurashtra",
    description: "Field notes on dispersal corridors outside Gir.",
    authorName: "Kuldip Pipaliya",
    date: "2026-04-12",
  },
  play: async ({ canvas, userEvent }) => {
    const xLink = canvas.getByRole("link", { name: /Share on X/i });
    await expect(xLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://twitter.com/intent/tweet"),
    );

    const copyBtn = canvas.getByRole("button", { name: /Copy link/i });
    await userEvent.click(copyBtn);
    await expect(canvas.getByRole("button", { name: /Copied/i })).toBeInTheDocument();
  },
};

export const Minimal: Story = {
  args: {
    url: "https://vedhaslabs.com/guides/field-optics",
    title: "Field Optics Calibration Guide",
    platforms: ["x", "linkedin"],
    showCopyMarkdown: false,
    showCopyText: false,
  },
};
