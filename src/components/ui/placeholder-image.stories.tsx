import { expect } from "storybook/test";

import { PlaceholderImage } from "./placeholder-image";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof PlaceholderImage> = {
  title: "UI/Media/PlaceholderImage",
  component: PlaceholderImage,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "muted", "primary", "subtle"],
    },
    pattern: {
      control: "select",
      options: ["grid", "dots", "diagonal", "none"],
    },
    backgroundColor: {
      control: "color",
    },
    border: {
      control: "boolean",
    },
    decorative: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof PlaceholderImage>;

export const Default: Story = {
  args: {
    text: "VedhasLabs Portfolio",
    eyebrow: "ARCHIVAL SPECIMEN · WEB",
    subtext: "Astro SSG + Strapi CMS + Tailwind OKLCH",
    variant: "default",
    pattern: "grid",
    border: true,
    decorative: false,
  },
  render: (args) => (
    <div className="mx-auto aspect-16/10 max-w-lg overflow-hidden rounded-xl border border-border">
      <PlaceholderImage {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const svg = canvas.getByRole("img", { name: "VedhasLabs Portfolio" });
    await expect(svg).toBeInTheDocument();
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {(["default", "muted", "primary", "subtle"] as const).map((variant) => (
        <div key={variant} className="aspect-16/10 overflow-hidden rounded-xl border border-border">
          <PlaceholderImage
            {...args}
            variant={variant}
            eyebrow={`VARIANT · ${variant.toUpperCase()}`}
            text={`Placeholder (${variant})`}
            subtext="800 × 500 SVG"
          />
        </div>
      ))}
    </div>
  ),
};

export const Patterns: Story = {
  render: (args) => (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {(["grid", "dots", "diagonal", "none"] as const).map((pattern) => (
        <div key={pattern} className="aspect-16/10 overflow-hidden rounded-xl border border-border">
          <PlaceholderImage
            {...args}
            pattern={pattern}
            eyebrow={`PATTERN · ${pattern.toUpperCase()}`}
            text={`Pattern: ${pattern}`}
            subtext="Vector SVG background"
          />
        </div>
      ))}
    </div>
  ),
};

export const LongTextWrapping: Story = {
  args: {
    eyebrow: "CASE STUDY · ARCHITECTURE",
    text: "Enterprise Multi-Tenant Conservation Telemetry & Field Expedition Platform",
    subtext: "Real-time Edge Ingestion + Offline-First Sync",
  },
  render: (args) => (
    <div className="mx-auto aspect-16/10 max-w-lg overflow-hidden rounded-xl border border-border">
      <PlaceholderImage {...args} />
    </div>
  ),
};

export const BorderAndBackground: Story = {
  render: (args) => (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      <div className="aspect-16/10 overflow-hidden rounded-xl border border-border">
        <PlaceholderImage
          {...args}
          border={false}
          eyebrow="BORDER · FALSE"
          text="Borderless SVG Placeholder"
          subtext="Inner vector frame hidden"
        />
      </div>
      <div className="aspect-16/10 overflow-hidden rounded-xl border border-border">
        <PlaceholderImage
          {...args}
          backgroundColor="var(--accent)"
          eyebrow="BACKGROUND · CUSTOM FILL"
          text="Custom Background Fill"
          subtext="backgroundColor='var(--accent)'"
        />
      </div>
    </div>
  ),
};
