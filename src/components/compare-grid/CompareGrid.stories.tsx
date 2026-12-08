import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CameraOutlineIcon from "~icons/material-symbols/photo-camera-outline";
import CodeIcon from "~icons/material-symbols/code";
import ExploreOutlineIcon from "~icons/material-symbols/explore-outline";
import ShieldOutlineIcon from "~icons/material-symbols/shield-outline";
import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions } from "../sections/story-controls";
import { CompareGrid } from "./index";

const meta: Meta<typeof CompareGrid.Root> = {
  title: "Patterns/Grids & Layouts/CompareGrid",
  component: CompareGrid.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof CompareGrid.Root>;

export const Default: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <CompareGrid.Root>
        <CompareGrid.Header
          eyebrow="First Principles"
          title="Dual-Track Comparison"
          description="Side-by-side comparison of parallel practices, methodologies, or system guarantees."
        />
        <CompareGrid.Columns>
          <CompareGrid.Column>
            <CompareGrid.ColumnHeader
              icon={<CodeIcon className="size-5" aria-hidden="true" />}
              title="Systems Engineering"
              subtitle="Deterministic & Type-Safe"
            />
            <CompareGrid.ItemList>
              <CompareGrid.Item
                size="sm"
                icon={<ShieldOutlineIcon className="size-3.5" aria-hidden="true" />}
                label="Defensive Architecture"
                description="Strict schemas and failover boundaries keep production services resilient."
              />
              <CompareGrid.Item
                size="sm"
                icon={<CodeIcon className="size-3.5" aria-hidden="true" />}
                label="Maintainable Contracts"
                description="Clear component APIs allow systems to evolve without regressions."
              />
            </CompareGrid.ItemList>
          </CompareGrid.Column>
          <CompareGrid.Column>
            <CompareGrid.ColumnHeader
              icon={<ExploreOutlineIcon className="size-5" aria-hidden="true" />}
              title="Field Practice"
              subtitle="Patient & Zero-Trace"
            />
            <CompareGrid.ItemList>
              <CompareGrid.Item
                size="sm"
                icon={<ExploreOutlineIcon className="size-3.5" aria-hidden="true" />}
                label="Redundancy Protocol"
                description="Backup bodies and field kits keep multi-day surveys recoverable."
              />
              <CompareGrid.Item
                size="sm"
                icon={<CameraOutlineIcon className="size-3.5" aria-hidden="true" />}
                label="Non-Intrusive Observation"
                description="Ethical distances and habitat respect take priority over any frame."
              />
            </CompareGrid.ItemList>
          </CompareGrid.Column>
        </CompareGrid.Columns>
        <CompareGrid.Callout label="CORE PRINCIPLE:">
          Preparation, clear boundaries, and respect for the environment apply equally to code and
          fieldcraft.
        </CompareGrid.Callout>
      </CompareGrid.Root>
    </div>
  ),
};

export const SingleGrid: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <CompareGrid.Root>
        <CompareGrid.Header
          eyebrow="Single View"
          title="Flat Principles Grid"
          description="Use CompareGrid.Grid when displaying a single track without dual columns."
        />
        <CompareGrid.Grid>
          <CompareGrid.Item
            size="md"
            icon={<ShieldOutlineIcon className="size-4" aria-hidden="true" />}
            label="Explicit Contracts"
            description="Automated checks and strict types catch regressions before deployment."
          />
          <CompareGrid.Item
            size="md"
            icon={<CodeIcon className="size-4" aria-hidden="true" />}
            label="Composable Primitives"
            description="Small, focused building blocks replace monolithic page templates."
          />
        </CompareGrid.Grid>
      </CompareGrid.Root>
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
          <CompareGrid.Root>
            <CompareGrid.Header
              eyebrow={`Variant: ${variant}`}
              title={`CompareGrid on ${variant}`}
            />
            <CompareGrid.Columns gap="md">
              <CompareGrid.Column padding="compact">
                <CompareGrid.ColumnHeader
                  icon={<CodeIcon className="size-5" aria-hidden="true" />}
                  title="Track A"
                  subtitle="Adaptive contrast"
                />
                <CompareGrid.ItemList>
                  <CompareGrid.Item
                    size="sm"
                    icon={<ShieldOutlineIcon className="size-3.5" aria-hidden="true" />}
                    label="Group-Aware Tokens"
                    description="Adapts text, icon boxes, and borders via sectionGroupStyles."
                  />
                </CompareGrid.ItemList>
              </CompareGrid.Column>
              <CompareGrid.Column padding="compact">
                <CompareGrid.ColumnHeader
                  icon={<ExploreOutlineIcon className="size-5" aria-hidden="true" />}
                  title="Track B"
                  subtitle="CVA variants"
                />
                <CompareGrid.ItemList>
                  <CompareGrid.Item
                    size="sm"
                    icon={<CameraOutlineIcon className="size-3.5" aria-hidden="true" />}
                    label="Consistent Spacing"
                    description="Uses CVA gap, padding, and item size variants."
                  />
                </CompareGrid.ItemList>
              </CompareGrid.Column>
            </CompareGrid.Columns>
          </CompareGrid.Root>
        </PageSection>
      ))}
    </div>
  ),
};
