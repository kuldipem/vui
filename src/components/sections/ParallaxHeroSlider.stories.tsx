import { ArrowRight } from "lucide-react";
import { expect } from "storybook/test";

import { Button } from "../ui/button";
import { ParallaxHeroSlider, type ParallaxHeroSlide } from "./ParallaxHeroSlider";
import { sectionGroupStyles } from "./types";

import type { Meta, StoryObj } from "@storybook/react-vite";

const makeHeroSvgDataUri = (from: string, to: string, label: string): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${from}"/><stop offset="100%" stop-color="${to}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/><circle cx="1220" cy="240" r="180" fill="rgba(255,255,255,0.08)"/><path d="M0 680 Q400 540 820 650 T1600 580 L1600 900 L0 900 Z" fill="rgba(0,0,0,0.28)"/><text x="80" y="120" fill="rgba(255,255,255,0.22)" font-family="monospace" font-size="28">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const threeSlides: readonly ParallaxHeroSlide[] = [
  {
    id: "wetland-telemetry",
    subtitle: "FIELD EXPEDITION · GUJARAT",
    title: "Wetland Avian Telemetry & Habitat Atlas",
    description:
      "Long-term hydrological and migratory bird monitoring across coastal wetlands, built with offline-first field tooling.",
    imageUrl: makeHeroSvgDataUri("#1b4332", "#081c15", "SPECIMEN 01 · WETLAND"),
    imageAlt: "Coastal wetland horizon illustration",
  },
  {
    id: "alpine-transects",
    subtitle: "BIODIVERSITY · HIMALAYAS",
    title: "Alpine Transect & Raptor Observation",
    description:
      "Structured elevation-band surveys pairing seasonal flora records with geospatial sighting density.",
    imageUrl: makeHeroSvgDataUri("#1d3557", "#0b132b", "SPECIMEN 02 · ALPINE"),
    imageAlt: "Alpine ridge horizon illustration",
  },
  {
    id: "open-systems",
    subtitle: "SYSTEMS ARCHITECTURE · WEB",
    title: "Static-First Digital Publishing Platforms",
    description:
      "Accessible Astro and React islands backed by structured Strapi content models and OKLCH design tokens.",
    imageUrl: makeHeroSvgDataUri("#3c2a4d", "#1a1423", "SPECIMEN 03 · SYSTEMS"),
    imageAlt: "Editorial systems horizon illustration",
  },
];

const meta = {
  title: "Sections/ParallaxHeroSlider",
  component: ParallaxHeroSlider,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    autoplayMs: { control: { type: "number", min: 0, step: 500 } },
    watermark: { control: "text" },
    children: { control: false },
  },
} satisfies Meta<typeof ParallaxHeroSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    slides: threeSlides,
    autoplayMs: 0,
    watermark: "VedhasLabs",
  },
  play: async ({ canvas, userEvent }) => {
    const headings = canvas.getAllByRole("heading", { level: 1 });
    await expect(headings).toHaveLength(1);
    await expect(headings[0]).toHaveTextContent("Wetland Avian Telemetry & Habitat Atlas");

    const nextButton = canvas.getByRole("button", { name: "Next slide" });
    await userEvent.click(nextButton);

    const secondDot = canvas.getByRole("button", { name: "Go to slide 2" });
    await expect(secondDot).toHaveAttribute("aria-current", "true");
  },
};

export const WithPlaceholderFallback: Story = {
  args: {
    autoplayMs: 0,
    slides: [
      {
        id: "placeholder-1",
        subtitle: "ARCHIVE · NO MEDIA",
        title: "Dryland Scrubland Survey",
        description:
          "Falls back to the theme-aware PlaceholderImage vector frame when imageUrl is omitted or null.",
        imageUrl: null,
      },
      {
        id: "placeholder-2",
        subtitle: "ARCHIVE · NO MEDIA",
        title: "Riparian Corridor Notes",
        description: "Consistent contrast scrim keeps overlay typography legible without a photo.",
        imageUrl: "",
      },
    ],
  },
};

export const SingleSlide: Story = {
  args: {
    autoplayMs: 0,
    slides: [threeSlides[0]],
    watermark: "Field",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button", { name: "Previous slide" })).toBeNull();
    await expect(canvas.queryByRole("button", { name: "Next slide" })).toBeNull();
    await expect(canvas.queryByRole("button", { name: /Go to slide/i })).toBeNull();
  },
};

export const WithActionsAndTelemetry: Story = {
  args: {
    slides: threeSlides,
    autoplayMs: 0,
    watermark: "Telemetry",
    children: (
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" size="lg" asChild>
            <a href="#projects">
              Explore projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
          <Button variant="outline" size="lg" className={sectionGroupStyles.buttonOutline} asChild>
            <a href="#contact">Start a conversation</a>
          </Button>
        </div>

        <dl className="grid grid-cols-3 gap-6 border-t border-current/15 pt-4 sm:border-t-0 sm:pt-0">
          <div>
            <dd className="font-display text-2xl font-semibold">121+</dd>
            <dt className="font-mono text-xs uppercase opacity-75">Species</dt>
          </div>
          <div>
            <dd className="font-display text-2xl font-semibold">18</dd>
            <dt className="font-mono text-xs uppercase opacity-75">Surveys</dt>
          </div>
          <div>
            <dd className="font-display text-2xl font-semibold">24</dd>
            <dt className="font-mono text-xs uppercase opacity-75">Habitats</dt>
          </div>
        </dl>
      </div>
    ),
  },
};
