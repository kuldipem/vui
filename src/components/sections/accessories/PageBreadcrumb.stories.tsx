import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageSection } from "../PageSection";
import { sectionVariantOptions } from "../story-controls";
import { PageBreadcrumb } from "./PageBreadcrumb";

const meta: Meta<typeof PageBreadcrumb> = {
  title: "Sections/Accessories/PageBreadcrumb",
  component: PageBreadcrumb,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof PageBreadcrumb>;

export const Default: Story = {
  args: {
    items: [
      { label: "Home", href: "/" },
      { label: "Guides", href: "/guides" },
      { label: "Software architecture boundary checklist" },
    ],
  },
};

export const InsidePageSectionVariants: Story = {
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((variant) => (
        <PageSection key={variant} variant={variant} padding="compact">
          <PageBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Section", href: "#section" },
              { label: `Current (${variant})` },
            ]}
          />
        </PageSection>
      ))}
    </div>
  ),
};
