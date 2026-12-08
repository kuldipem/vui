import { ChevronsUpDown } from "lucide-react";
import React, { useState } from "react";

import { Button } from "./button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";

import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Collapsible> = {
  title: "UI/Overlays/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Collapsible>;

export const Default: Story = {
  render: () => {
    // oxlint-disable-next-line react-hooks/rules-of-hooks
    const [isOpen, setIsOpen] = useState(false);
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-80 space-y-2">
        <div className="flex items-center justify-between space-x-4 px-4">
          <h4 className="text-sm font-semibold text-foreground">Design System Packages</h4>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-9 p-0">
              <ChevronsUpDown className="size-4" />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border border-border px-4 py-3 font-mono text-sm text-foreground">
          @vedhaslabs/ui
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="rounded-md border border-border px-4 py-3 font-mono text-sm text-foreground">
            @vedhaslabs/hooks
          </div>
          <div className="rounded-md border border-border px-4 py-3 font-mono text-sm text-foreground">
            @vedhaslabs/config
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  },
};
