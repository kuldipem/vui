import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CameraOutlineIcon from "~icons/material-symbols/photo-camera-outline";
import CodeIcon from "~icons/material-symbols/code";
import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions } from "../sections/story-controls";
import { SplitTrack } from "./index";

const meta: Meta<typeof SplitTrack.Root> = {
  title: "Patterns/Grids & Layouts/SplitTrack",
  component: SplitTrack.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof SplitTrack.Root>;

export const Default: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <SplitTrack.Root>
        <SplitTrack.Header
          eyebrow="Operating Specs"
          title="Dual-Track Inventory"
          description="Parallel specification lists for engineering workstations and field kits."
        />
        <SplitTrack.Columns gap="lg" className="mt-12">
          <SplitTrack.Track>
            <SplitTrack.Badge icon={<CodeIcon className="size-4" aria-hidden="true" />}>
              Software Rig
            </SplitTrack.Badge>
            <SplitTrack.Title>Workstation & Shell</SplitTrack.Title>
            <SplitTrack.Description>
              Local runtimes, containers, and frameworks for static-first delivery.
            </SplitTrack.Description>
            <SplitTrack.SpecList>
              <SplitTrack.Spec name="OS" detail="Ubuntu Linux LTS & macOS" />
              <SplitTrack.Spec name="Runtime" detail="Node.js 22, pnpm, Vite+" />
              <SplitTrack.Spec name="Frameworks" detail="React 19, Astro, Tailwind v4" />
            </SplitTrack.SpecList>
          </SplitTrack.Track>

          <SplitTrack.Track>
            <SplitTrack.Badge icon={<CameraOutlineIcon className="size-4" aria-hidden="true" />}>
              Field Optics
            </SplitTrack.Badge>
            <SplitTrack.Title>Camera & Field Kit</SplitTrack.Title>
            <SplitTrack.Description>
              Bodies, telephoto glass, and catalog tooling for ethical documentation.
            </SplitTrack.Description>
            <SplitTrack.SpecList>
              <SplitTrack.Spec name="Bodies" detail="Sony Alpha 7 III & Canon 1500D" />
              <SplitTrack.Spec name="Telephoto" detail="FE 200–600mm G OSS" />
              <SplitTrack.Spec name="Catalog" detail="digiKam & Darktable" />
            </SplitTrack.SpecList>
          </SplitTrack.Track>
        </SplitTrack.Columns>
      </SplitTrack.Root>
    </div>
  ),
};

export const SingleTrackCompact: Story = {
  render: () => (
    <div className="mx-auto max-w-3xl">
      <SplitTrack.Root>
        <SplitTrack.Header
          eyebrow="Single Track"
          title="Compact Spec List"
          description="Uses density='compact' on SplitTrack.Spec for tighter rows."
        />
        <SplitTrack.SpecList className="mt-8">
          <SplitTrack.Spec density="compact" name="OS" detail="Ubuntu Linux LTS" />
          <SplitTrack.Spec density="compact" name="Runtime" detail="Node.js 22 + pnpm" />
          <SplitTrack.Spec density="compact" name="UI Layer" detail="Radix + Tailwind v4" />
        </SplitTrack.SpecList>
      </SplitTrack.Root>
    </div>
  ),
};

export const InsidePageSectionVariants: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((variant) => (
        <PageSection key={variant} variant={variant} padding="compact">
          <SplitTrack.Root>
            <SplitTrack.Header eyebrow={`Variant: ${variant}`} title={`SplitTrack on ${variant}`} />
            <SplitTrack.Columns gap="md" className="mt-8">
              <SplitTrack.Track>
                <SplitTrack.Badge icon={<CodeIcon className="size-4" aria-hidden="true" />}>
                  Track 01
                </SplitTrack.Badge>
                <SplitTrack.Title>Adaptive Contrast</SplitTrack.Title>
                <SplitTrack.SpecList>
                  <SplitTrack.Spec name="Tokens" detail="sectionGroupStyles" />
                  <SplitTrack.Spec name="Dividers" detail="dividerBorder" />
                </SplitTrack.SpecList>
              </SplitTrack.Track>
              <SplitTrack.Track>
                <SplitTrack.Badge
                  icon={<CameraOutlineIcon className="size-4" aria-hidden="true" />}
                >
                  Track 02
                </SplitTrack.Badge>
                <SplitTrack.Title>CVA Variants</SplitTrack.Title>
                <SplitTrack.SpecList>
                  <SplitTrack.Spec name="Columns" detail="gap: md | lg" />
                  <SplitTrack.Spec name="Rows" detail="density: compact | default" />
                </SplitTrack.SpecList>
              </SplitTrack.Track>
            </SplitTrack.Columns>
          </SplitTrack.Root>
        </PageSection>
      ))}
    </div>
  ),
};
