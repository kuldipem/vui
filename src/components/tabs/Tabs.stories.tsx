import { Code, Leaf, Sparkles } from "lucide-react";
import { useState } from "react";

import { TabFilter } from "./TabFilter";
import { TabsContent } from "./TabsContent";
import { TabsList } from "./TabsList";
import { TabsRoot } from "./TabsRoot";
import { TabsTrigger } from "./TabsTrigger";

import type { TabFilterOption, TabsVariant } from "./types";
import type { Meta, StoryObj } from "@storybook/react";

const variantOptions: readonly TabsVariant[] = [
  "default",
  "primary",
  "primary-dark",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "transparent",
];

type Category = "all" | "engineering" | "conservation";

const filterOptions: readonly TabFilterOption<Category>[] = [
  { id: "all", label: "All", count: 12, icon: <Sparkles className="size-3.5" /> },
  { id: "engineering", label: "Engineering", count: 7, icon: <Code className="size-3.5" /> },
  { id: "conservation", label: "Conservation", count: 5, icon: <Leaf className="size-3.5" /> },
];

const meta: Meta<typeof TabsRoot> = {
  title: "Patterns/Interactive/Tabs",
  component: TabsRoot,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: variantOptions,
    },
  },
};

export default meta;
type Story = StoryObj<typeof TabsRoot>;

export const WithContent: Story = {
  args: {
    variant: "muted",
  },
  render: (args) => (
    <TabsRoot defaultValue="overview" variant={args.variant}>
      <TabsList variant={args.variant}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="architecture" count={4}>
          Architecture
        </TabsTrigger>
        <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border border-border p-4 text-sm">
        Overview panel content rendered with Radix Tabs primitives and pill-rail variants.
      </TabsContent>
      <TabsContent value="architecture" className="rounded-lg border border-border p-4 text-sm">
        Architecture panel content.
      </TabsContent>
      <TabsContent value="telemetry" className="rounded-lg border border-border p-4 text-sm">
        Telemetry panel content.
      </TabsContent>
    </TabsRoot>
  ),
};

const StatefulTabFilter = ({ variant = "muted" }: { variant?: TabsVariant }) => {
  const [value, setValue] = useState<Category>("all");

  return (
    <TabFilter
      label="Filter categories"
      value={value}
      options={filterOptions}
      onChange={setValue}
      variant={variant}
    />
  );
};

export const FilterOnly: Story = {
  args: {
    variant: "muted",
  },
  render: (args) => <StatefulTabFilter variant={args.variant} />,
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {variantOptions.map((variant) => (
        <div key={variant} className="flex flex-col gap-1.5">
          <span className="font-mono text-xs text-muted-foreground">{variant}</span>
          <StatefulTabFilter variant={variant} />
        </div>
      ))}
    </div>
  ),
};
