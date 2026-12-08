import type { Meta, StoryObj } from "@storybook/react";
import { FolderGit2 } from "lucide-react";
import React from "react";
import { Button } from "./button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty";

const meta: Meta<typeof Empty> = {
  title: "UI/Feedback/Empty",
  component: Empty,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Empty>;

export const Default: Story = {
  render: () => (
    <Empty className="w-full max-w-md border border-border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderGit2 className="size-6 text-muted-foreground" />
        </EmptyMedia>
        <EmptyTitle>No Projects Found</EmptyTitle>
        <EmptyDescription>
          Get started by creating a new design repository or linking your existing repository.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="default" size="sm">
          Create Project
        </Button>
      </EmptyContent>
    </Empty>
  ),
};
