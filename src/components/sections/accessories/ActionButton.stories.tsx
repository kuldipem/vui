import { ArrowRight, Calendar, Download, Mail } from "lucide-react";
import React from "react";

import { ActionButton } from "./ActionButton";

import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof ActionButton> = {
  title: "Sections/Accessories/ActionButton",
  component: ActionButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    iconPosition: {
      control: "select",
      options: ["left", "right"],
    },
    external: {
      control: "boolean",
    },
    icon: {
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof ActionButton>;

export const Default: Story = {
  args: {
    label: "Get started",
    variant: "default",
    size: "default",
  },
};

export const Link: Story = {
  args: {
    label: "View project",
    href: "/projects",
    variant: "outline",
    icon: ArrowRight,
    iconPosition: "right",
  },
};

export const ExternalLink: Story = {
  args: {
    label: "Open repository",
    href: "https://github.com/kuldipem/VL",
    variant: "secondary",
    external: true,
    icon: ArrowRight,
    iconPosition: "right",
  },
};

export const IconPositions: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <ActionButton label="Send email" icon={Mail} iconPosition="left" />
      <ActionButton label="Schedule call" icon={Calendar} iconPosition="right" variant="outline" />
      <ActionButton label="Download" icon={Download} iconPosition="right" variant="secondary" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["default", "secondary", "outline", "ghost", "link", "destructive"] as const).map(
        (variant) => (
          <ActionButton key={variant} label={variant} variant={variant} onClick={undefined} />
        ),
      )}
    </div>
  ),
};
