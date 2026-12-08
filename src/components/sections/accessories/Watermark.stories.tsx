import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  watermarkArgTypes,
  watermarkPositionOptions,
  watermarkSizeOptions,
} from "../story-controls";
import { Watermark } from "./Watermark";

const meta: Meta<typeof Watermark> = {
  title: "Sections/Accessories/Watermark",
  component: Watermark,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    children: {
      control: "text",
    },
    ...watermarkArgTypes,
  },
};

export default meta;
type Story = StoryObj<typeof Watermark>;

export const Default: Story = {
  args: {
    children: "Conservation",
  },
  render: (args) => (
    <div className="relative h-72 w-[min(56rem,calc(100vw-3rem))] overflow-hidden rounded-lg border border-border bg-muted text-muted-foreground">
      <div className="relative z-10 p-6">
        <p className="text-sm">Section content stays above the decorative watermark.</p>
      </div>
      <Watermark {...args} />
    </div>
  ),
};

export const ShortLabel: Story = {
  args: {
    children: "Field",
  },
  render: (args) => (
    <div className="relative h-72 w-[min(56rem,calc(100vw-3rem))] overflow-hidden rounded-lg border border-border bg-accent text-accent-foreground">
      <div className="relative z-10 p-6">
        <p className="text-sm">The watermark uses the current text color at low opacity.</p>
      </div>
      <Watermark {...args} />
    </div>
  ),
};

export const Positions: Story = {
  render: () => (
    <div className="grid w-[min(56rem,calc(100vw-3rem))] gap-6 sm:grid-cols-2">
      {watermarkPositionOptions.map((position) => (
        <div
          key={position}
          className="relative h-56 overflow-hidden rounded-lg border border-border bg-muted text-muted-foreground"
        >
          <div className="relative z-10 p-6">
            <p className="font-mono text-xs font-semibold uppercase">{position}</p>
          </div>
          <Watermark position={position}>Watermark</Watermark>
        </div>
      ))}
    </div>
  ),
};

export const FitPerPosition: Story = {
  render: () => (
    <div className="grid w-[min(56rem,calc(100vw-3rem))] gap-6 sm:grid-cols-2">
      {watermarkPositionOptions.map((position) => (
        <div
          key={position}
          className="relative h-56 overflow-hidden rounded-lg border border-border bg-muted text-muted-foreground"
        >
          <div className="relative z-10 p-6">
            <p className="font-mono text-xs font-semibold uppercase">fit · {position}</p>
          </div>
          <Watermark position={position} size="fit">
            Watermark
          </Watermark>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid w-[min(56rem,calc(100vw-3rem))] gap-6 sm:grid-cols-2">
      {watermarkSizeOptions.map((size) => (
        <div
          key={size}
          className="relative h-56 overflow-hidden rounded-lg border border-border bg-muted text-muted-foreground"
        >
          <div className="relative z-10 p-6">
            <p className="font-mono text-xs font-semibold uppercase">Preset: {size}</p>
          </div>
          <Watermark size={size}>Atlas</Watermark>
        </div>
      ))}
      <div className="relative h-56 overflow-hidden rounded-lg border border-border bg-accent text-accent-foreground sm:col-span-2">
        <div className="relative z-10 p-6">
          <p className="font-mono text-xs font-semibold uppercase">
            Custom: clamp(2.5rem, 10vw, 6.5rem)
          </p>
        </div>
        <Watermark size="clamp(2.5rem, 10vw, 6.5rem)">Custom</Watermark>
      </div>
    </div>
  ),
};

export const StickyInTallSection: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: () => (
    <div className="h-[24rem] overflow-y-auto border-y border-border">
      <div className="h-32 border-b border-border bg-background p-6">
        <p className="font-mono text-xs text-muted-foreground uppercase">
          Scroll down into the tall section below
        </p>
      </div>
      <section className="relative min-h-[160vh] bg-muted p-8 text-muted-foreground">
        <div className="relative z-10 flex flex-col gap-32">
          <p className="font-mono text-sm font-semibold">Top of tall section</p>
          <p className="font-mono text-sm font-semibold">Middle of tall section</p>
          <p className="font-mono text-sm font-semibold">Bottom of tall section</p>
        </div>
        <Watermark position="right" size="fit" sticky>
          CHRONICLES
        </Watermark>
      </section>
    </div>
  ),
};
