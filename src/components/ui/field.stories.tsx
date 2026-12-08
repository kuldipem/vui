import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import { Input } from "./input";

const meta: Meta<typeof Field> = {
  title: "UI/Forms/Field",
  component: Field,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Field>;

export const Default: Story = {
  render: () => (
    <div className="w-80">
      <Field orientation="vertical">
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" placeholder="kuldip" />
        <FieldDescription>This will be displayed on your public portfolio.</FieldDescription>
      </Field>
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <div className="w-80">
      <Field orientation="vertical" data-invalid="true">
        <FieldLabel htmlFor="email-field">Email</FieldLabel>
        <Input id="email-field" defaultValue="not-an-email" aria-invalid="true" />
        <FieldError>Please enter a valid email address.</FieldError>
      </Field>
    </div>
  ),
};
