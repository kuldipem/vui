import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight, Mail, Trash2 } from "lucide-react";
import React from "react";
import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions } from "../sections/story-controls";
import { Button } from "./button";

const buttonVariantOptions = [
  "default",
  "primary",
  "primary-dark",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "transparent",
  "outline",
  "ghost",
  "link",
] as const;

const meta: Meta<typeof Button> = {
  title: "UI/Actions/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: buttonVariantOptions,
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Button",
    variant: "default",
    size: "default",
  },
};

export const Secondary: Story = {
  args: {
    children: "Secondary Button",
    variant: "secondary",
  },
};

export const Outline: Story = {
  args: {
    children: "Outline Button",
    variant: "outline",
  },
};

export const Destructive: Story = {
  args: {
    children: "Delete Item",
    variant: "destructive",
  },
};

export const Ghost: Story = {
  args: {
    children: "Ghost Action",
    variant: "ghost",
  },
};

export const Link: Story = {
  args: {
    children: "Link Style",
    variant: "link",
  },
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">
        <Mail className="size-4" />
        <span>Email Us</span>
      </Button>
      <Button variant="outline">
        <span>Get Started</span>
        <ArrowRight className="size-4" />
      </Button>
      <Button variant="destructive" size="icon" aria-label="Delete">
        <Trash2 className="size-4" />
      </Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra Small (xs)</Button>
      <Button size="sm">Small (sm)</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large (lg)</Button>
    </div>
  ),
};

export const PageSectionSync: Story = {
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((sectionVariant) => (
        <PageSection key={sectionVariant} variant={sectionVariant} padding="compact">
          <p className="font-mono text-xs font-semibold uppercase opacity-80">
            PageSection: {sectionVariant}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {buttonVariantOptions.map((buttonVariant) => (
              <Button key={buttonVariant} variant={buttonVariant} size="sm">
                {buttonVariant}
              </Button>
            ))}
          </div>
        </PageSection>
      ))}
    </div>
  ),
};
