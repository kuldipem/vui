import React from "react";
import { expect, userEvent } from "storybook/test";
import EcoOutlineIcon from "~icons/material-symbols/eco-outline";

import { sectionVariantOptions, timelineNodeCardArgTypes } from "../sections/story-controls";
import { TimelineNodeCard } from "./TimelineNodeCard";
import { TimelineScrollReveal } from "./TimelineScrollReveal";

import type { Meta, StoryObj } from "@storybook/react-vite";

const sampleImageDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#1e293b"/><circle cx="400" cy="225" r="90" fill="#38bdf8" opacity="0.35"/><text x="400" y="232" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="24">FIELD ARCHIVE PREVIEW</text></svg>',
)}`;

const meta: Meta<typeof TimelineNodeCard> = {
  title: "Patterns/Cards/TimelineNodeCard",
  component: TimelineNodeCard,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute top-8 bottom-8 left-8 w-px -translate-x-1/2 bg-border md:left-1/2"
        />
        <Story />
      </div>
    ),
  ],
  argTypes: timelineNodeCardArgTypes,
};

export default meta;
type Story = StoryObj<typeof TimelineNodeCard>;

export const Default: Story = {
  args: {
    isEven: true,
    isPrimary: true,
    year: "2024 — Present",
    yearShort: "24",
    title: "Principal Systems Architect",
    subtitle: "Vedhas Labs",
    description:
      "Designing multi-theme Astro and React platforms paired with build-time Strapi pipelines.",
    tag: "Architecture",
    linkUrl: "/projects",
    linkLabel: "View Detail",
    badgeLabel: "Current Focus",
    badgeValue: "Monorepo & Design Systems",
  },
};

export const OddSecondary: Story = {
  args: {
    isEven: false,
    isSecondary: true,
    icon: <EcoOutlineIcon className="size-3.5" />,
    year: "2021 — 2023",
    title: "Grassland Biodiversity Survey",
    subtitle: "Banni & Kutch Field Notes",
    description:
      "Documented seasonal avian and mammalian transects with structured taxonomic checklists.",
    tag: "Conservation",
    badgeLabel: "Fieldwork",
    badgeValue: "140+ Transects",
  },
};

export const WithImageMedia: Story = {
  args: {
    isEven: true,
    year: "2022",
    yearShort: "22",
    title: "Canopy Acoustic Monitoring",
    subtitle: "Gir Landscape",
    description: "Deployed autonomous solar-powered acoustic nodes for nocturnal bird calls.",
    tag: "Telemetry",
    badgeLabel: "Archival Photo",
    badgeValue: "Station 04",
    media: {
      type: "image",
      src: sampleImageDataUri,
      alt: "Field archive preview",
      caption: "Solar acoustic array mounted at dawn.",
    },
  },
  play: async ({ canvas }) => {
    // oxlint-disable-next-line require-unicode-regexp
    const toggleBtn = canvas.getByRole("button", { name: /view photo/i });
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggleBtn);
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
    await expect(
      // oxlint-disable-next-line require-unicode-regexp
      canvas.getByRole("button", { name: /hide media/i }),
    ).toBeVisible();
    await userEvent.click(toggleBtn);
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
  },
};

export const WithVideoMedia: Story = {
  args: {
    isEven: false,
    year: "2020",
    yearShort: "20",
    title: "Wetland Migration Log",
    subtitle: "Nalsarovar",
    description: "Short field clip capturing winter flock arrivals at first light.",
    badgeLabel: "Field Clip",
    badgeValue: "00:42",
    media: {
      type: "video",
      src: "https://example.com/clip.mp4",
      poster: sampleImageDataUri,
      caption: "Dawn flock survey clip.",
    },
  },
};

export const AlternatingTimeline: Story = {
  render: () => {
    const items = [
      {
        year: "2024 — Present",
        yearShort: "24",
        isPrimary: true,
        title: "Vedhas Labs Platform",
        subtitle: "Architecture & UI",
        description: "Unified multi-theme Astro + React monorepo.",
        tag: "Engineering",
        badgeLabel: "Current",
        badgeValue: "Active",
      },
      {
        year: "2021 — 2023",
        yearShort: "21",
        isSecondary: true,
        title: "Conservation Field Atlas",
        subtitle: "Biodiversity Research",
        description: "Structured species profiles and field observations.",
        tag: "Wilderness",
        badgeLabel: "Archive",
        badgeValue: "312 Taxa",
      },
      {
        year: "2018",
        yearShort: "18",
        title: "Distributed Telemetry Engine",
        subtitle: "Systems Engineering",
        description: "Built resilient ingestion pipelines for edge sensors.",
        tag: "Systems",
        badgeLabel: "Milestone",
        badgeValue: "v1.0 Launch",
      },
    ];

    return (
      <div className="flex flex-col gap-12">
        {items.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <TimelineScrollReveal key={item.title} isEven={isEven}>
              <TimelineNodeCard {...item} isEven={isEven} />
            </TimelineScrollReveal>
          );
        })}
      </div>
    );
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-10">
      {sectionVariantOptions.map((variant, index) => (
        <TimelineNodeCard
          key={variant}
          variant={variant}
          isEven={index % 2 === 0}
          year={`202${index}`}
          yearShort={`0${index}`}
          title={`Variant: ${variant}`}
          subtitle="CVA Token Parity"
          description="Demonstrates marker, pulse ring, and metadata badge styling for each PageSection variant."
          tag={variant}
          badgeLabel="Surface Variant"
          badgeValue={variant}
        />
      ))}
    </div>
  ),
};
