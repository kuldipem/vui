import type { Meta, StoryObj } from "@storybook/react";
import { ChevronRight, FileText } from "lucide-react";
import React from "react";
import { Button } from "./button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "./item";

const meta: Meta<typeof Item> = {
  title: "UI/Data Display/Item",
  component: Item,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Item>;

export const Default: Story = {
  render: () => (
    <ItemGroup className="w-full max-w-lg rounded-lg border border-border bg-card p-2">
      <Item variant="default">
        <ItemMedia variant="icon">
          <FileText className="size-4" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Documentation Spec</ItemTitle>
          <ItemDescription>Comprehensive design system tokens and guidelines.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-sm">
            <ChevronRight className="size-4" />
          </Button>
        </ItemActions>
      </Item>
      <ItemSeparator />
      <Item variant="default">
        <ItemMedia variant="icon">
          <FileText className="size-4" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Storybook Integration</ItemTitle>
          <ItemDescription>Independent theme switching across all components.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-sm">
            <ChevronRight className="size-4" />
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  ),
};
