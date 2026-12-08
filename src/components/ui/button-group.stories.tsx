import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Button } from "./button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";

const meta: Meta<typeof ButtonGroup> = {
  title: "UI/Actions/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Horizontal: Story = {
  render: () => (
    <ButtonGroup orientation="horizontal">
      <Button variant="outline">Left</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  ),
};

export const WithTextAndSeparator: Story = {
  render: () => (
    <ButtonGroup orientation="horizontal">
      <ButtonGroupText>Currency</ButtonGroupText>
      <ButtonGroupSeparator />
      <Button variant="outline">USD</Button>
      <Button variant="outline">EUR</Button>
      <Button variant="outline">GBP</Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Top Option</Button>
      <Button variant="outline">Center Option</Button>
      <Button variant="outline">Bottom Option</Button>
    </ButtonGroup>
  ),
};
