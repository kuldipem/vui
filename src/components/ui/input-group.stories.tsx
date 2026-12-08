import type { Meta, StoryObj } from "@storybook/react";
import { AtSign, Eye } from "lucide-react";
import React from "react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group";

const meta: Meta<typeof InputGroup> = {
  title: "UI/Forms/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputGroup>;

export const WithPrefix: Story = {
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <AtSign className="size-4" />
        </InputGroupAddon>
        <InputGroupInput placeholder="username" />
      </InputGroup>
    </div>
  ),
};

export const WithSuffixButton: Story = {
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupInput placeholder="Enter secret token..." type="password" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" variant="ghost" aria-label="Toggle visibility">
            <Eye className="size-4" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};
