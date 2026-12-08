import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight, Star } from "lucide-react";
import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions } from "../sections/story-controls";
import { Badge } from "../ui/badge";
import { TestimonialCard } from "./index";

const meta: Meta<typeof TestimonialCard.Root> = {
  title: "Patterns/Cards/TestimonialCard",
  component: TestimonialCard.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "muted", "transparent"],
    },
    padding: {
      control: "select",
      options: ["compact", "default"],
    },
    rounded: {
      control: "select",
      options: ["lg", "xl", "2xl"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof TestimonialCard.Root>;

export const PeerEndorsement: Story = {
  render: (args) => (
    <div className="max-w-lg">
      <TestimonialCard.Root {...args}>
        <div>
          <TestimonialCard.Header>
            <TestimonialCard.Stamp>[ENDORSEMENT // 2024]</TestimonialCard.Stamp>
            <Badge variant="outline" className="font-mono text-[10px] uppercase">
              linkedin
            </Badge>
          </TestimonialCard.Header>
          <TestimonialCard.Quote>
            Kuldip consistently ships clean, maintainable frontend architectures and brings calm
            engineering judgment to complex production systems.
          </TestimonialCard.Quote>
        </div>
        <TestimonialCard.Footer>
          <TestimonialCard.Author name="Jignesh Savaliya" headline="Senior Engineering Lead">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-primary hover:underline"
            >
              <span>linkedin</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </TestimonialCard.Author>
        </TestimonialCard.Footer>
      </TestimonialCard.Root>
    </div>
  ),
};

export const ClientFeedback: Story = {
  render: () => (
    <div className="max-w-lg">
      <TestimonialCard.Root variant="muted">
        <div>
          <TestimonialCard.Header>
            <TestimonialCard.Stamp>[FEEDBACK // 2025]</TestimonialCard.Stamp>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary">
                <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                5.0
              </span>
              <Badge variant="outline" className="font-mono text-[10px] uppercase">
                upwork
              </Badge>
            </div>
          </TestimonialCard.Header>
          <TestimonialCard.Quote>
            Delivered ahead of schedule with thoughtful UX improvements and zero regressions.
          </TestimonialCard.Quote>
        </div>
        <TestimonialCard.Footer>
          <TestimonialCard.Author name="Alex Morgan" headline="Product Director" />
        </TestimonialCard.Footer>
      </TestimonialCard.Root>
    </div>
  ),
};

export const InsidePageSectionVariants: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((variant) => (
        <PageSection key={variant} variant={variant} padding="compact">
          <div className="max-w-lg">
            <TestimonialCard.Root variant="transparent">
              <div>
                <TestimonialCard.Header>
                  <TestimonialCard.Stamp>
                    [ENDORSEMENT // {variant.toUpperCase()}]
                  </TestimonialCard.Stamp>
                </TestimonialCard.Header>
                <TestimonialCard.Quote>
                  Adapts contrast automatically to the enclosing PageSection variant.
                </TestimonialCard.Quote>
              </div>
              <TestimonialCard.Footer>
                <TestimonialCard.Author name="Collaborator" headline="Staff Engineer" />
              </TestimonialCard.Footer>
            </TestimonialCard.Root>
          </div>
        </PageSection>
      ))}
    </div>
  ),
};
