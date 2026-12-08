import type { Meta, StoryObj } from "@storybook/react";

import { PageContainer } from "./PageContainer";
import { pageContainerArgTypes, sectionVariantOptions } from "./story-controls";

const meta: Meta<typeof PageContainer> = {
  title: "Sections/PageContainer",
  component: PageContainer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: pageContainerArgTypes,
};

export default meta;
type Story = StoryObj<typeof PageContainer>;

export const Default: Story = {
  args: {
    children: (
      <div className="mx-auto w-full max-w-3xl px-6 py-16">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Main content
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
          A page starts here
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          PageContainer provides the page-level semantic element, theme background, and minimum
          height. Add sections and page content as its children.
        </p>
      </div>
    ),
  },
};

export const ThemedVariants: Story = {
  render: () => (
    <div>
      {sectionVariantOptions.map((variant) => (
        <PageContainer
          key={variant}
          id={`container-${variant}`}
          variant={variant}
          as="div"
          className="px-6 py-8"
        >
          <div className="mx-auto w-full max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase">
              Page container variant
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{variant}</h2>
          </div>
        </PageContainer>
      ))}
    </div>
  ),
};

export const FullScreen: Story = {
  args: {
    height: "screen",
    className: "items-center justify-center px-6 text-center",
    children: (
      <div>
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Full-screen page
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
          Fills the viewport
        </h1>
      </div>
    ),
  },
};

export const SemanticDiv: Story = {
  args: {
    as: "div",
    id: "custom-page-content",
    variant: "muted",
    className: "px-6 py-12",
    children: (
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="font-display text-3xl font-semibold tracking-tight">A div page wrapper</h1>
        <p className="mt-3 text-muted-foreground">
          Use the div element when a main landmark is already provided by the surrounding layout.
        </p>
      </div>
    ),
  },
};
