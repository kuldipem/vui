import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { toast } from "sonner";
import { Button } from "./button";
import { Toaster } from "./sonner";

const meta: Meta<typeof Toaster> = {
  title: "UI/Feedback/Sonner",
  component: Toaster,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Toaster>;

export const InteractiveToasts: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Toaster />
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast("Event has been created", { description: "Monday, November 24 at 6:00pm" })
        }
      >
        Default Toast
      </Button>
      <Button
        variant="default"
        size="sm"
        onClick={() => toast.success("Project saved successfully!")}
      >
        Success Toast
      </Button>
      <Button
        variant="destructive"
        size="sm"
        onClick={() => toast.error("Could not connect to service.")}
      >
        Error Toast
      </Button>
    </div>
  ),
};
