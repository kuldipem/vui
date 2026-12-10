import { expect, fn } from "storybook/test";

import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions } from "../sections/story-controls";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tag } from "../ui/tag";
import { SpecimenCard } from "./index";

import type { Meta, StoryObj } from "@storybook/react-vite";

const SAMPLE_COVER = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#1e293b"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="24">FIELD SPECIMEN // 16:9</text></svg>',
)}`;

const meta: Meta<typeof SpecimenCard.Root> = {
  title: "Patterns/Cards/SpecimenCard",
  component: SpecimenCard.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "muted", "subtle", "outline", "transparent"],
    },
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
    },
    rounded: {
      control: "select",
      options: ["lg", "xl", "2xl"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof SpecimenCard.Root>;

const onDownloadSpy = fn();

export const Default: Story = {
  args: {
    variant: "default",
    rounded: "2xl",
  },
  render: (args) => (
    <div className="mx-auto max-w-md">
      <SpecimenCard.Root {...args}>
        <SpecimenCard.Media aspectRatio="video" href="#guide">
          <img
            src={SAMPLE_COVER}
            alt="Architecture checklist cover"
            className="size-full object-cover transition-transform duration-500 group-hover/specimen-card:scale-[1.02]"
          />
        </SpecimenCard.Media>
        <SpecimenCard.Content padding="default">
          <SpecimenCard.Header>
            <Badge variant="outline" className="font-mono text-xs uppercase">
              architect
            </Badge>
            <Tag label="v2.1" size="sm" />
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              12 pages
            </span>
          </SpecimenCard.Header>
          <SpecimenCard.Kicker>ARCHITECT</SpecimenCard.Kicker>
          <SpecimenCard.Title href="#guide">
            Software architecture boundary checklist
          </SpecimenCard.Title>
          <SpecimenCard.Body>
            Printable rules for ownership, failure modes, performance, security, and reversible
            delivery.
          </SpecimenCard.Body>
          <SpecimenCard.Footer>
            <Button asChild variant="outline" size="sm" className="cursor-pointer rounded-full">
              <a href="#guide">Read the guide</a>
            </Button>
            <Button
              type="button"
              variant="default"
              size="sm"
              className="cursor-pointer rounded-full"
              onClick={onDownloadSpy}
            >
              Download PDF
            </Button>
          </SpecimenCard.Footer>
        </SpecimenCard.Content>
      </SpecimenCard.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onDownloadSpy.mockClear();
    const button = canvas.getByRole("button", { name: "Download PDF" });
    await userEvent.click(button);
    await expect(onDownloadSpy).toHaveBeenCalledTimes(1);
  },
};

export const Variants: Story = {
  render: () => (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
      {(["default", "muted", "subtle", "outline", "transparent"] as const).map((variant) => (
        <SpecimenCard.Root key={variant} variant={variant}>
          <SpecimenCard.Content padding="compact">
            <SpecimenCard.Header>
              <Badge variant="outline" className="font-mono text-xs uppercase">
                {variant}
              </Badge>
            </SpecimenCard.Header>
            <SpecimenCard.Kicker>VARIANT SPECIMEN</SpecimenCard.Kicker>
            <SpecimenCard.Title size="sm">Card variant: {variant}</SpecimenCard.Title>
            <SpecimenCard.Body>
              Demonstrates CVA surface, border, and hover transitions for {variant} cards.
            </SpecimenCard.Body>
          </SpecimenCard.Content>
        </SpecimenCard.Root>
      ))}
    </div>
  ),
};

export const InsidePageSectionVariants: Story = {
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((sectionVariant) => (
        <PageSection key={sectionVariant} variant={sectionVariant} padding="compact">
          <div className="mx-auto max-w-md">
            <SpecimenCard.Root variant="default">
              <SpecimenCard.Content>
                <SpecimenCard.Header>
                  <Badge variant="outline" className="font-mono text-xs uppercase">
                    {sectionVariant}
                  </Badge>
                </SpecimenCard.Header>
                <SpecimenCard.Kicker>SECTION ADAPTATION</SpecimenCard.Kicker>
                <SpecimenCard.Title>SpecimenCard on {sectionVariant}</SpecimenCard.Title>
                <SpecimenCard.Body>
                  Maintains readable foreground, muted copy, and border contrast inside any
                  PageSection variant.
                </SpecimenCard.Body>
              </SpecimenCard.Content>
            </SpecimenCard.Root>
          </div>
        </PageSection>
      ))}
    </div>
  ),
};

export const Horizontal: Story = {
  render: (args) => (
    <div className="mx-auto max-w-4xl">
      <SpecimenCard.Root
        variant="transparent"
        orientation="horizontal"
        rounded="2xl"
        className="border-0 border-b border-border/60 p-3 hover:bg-muted/30"
        {...args}
      >
        <SpecimenCard.Media
          aspectRatio="editorial"
          bordered={false}
          href="#guide"
          className="shrink-0 rounded-xl sm:w-48 md:w-56"
        >
          <img
            src={SAMPLE_COVER}
            alt="Architecture checklist cover"
            className="size-full object-cover transition-transform duration-500 group-hover/specimen-card:scale-[1.02]"
          />
        </SpecimenCard.Media>
        <SpecimenCard.Content padding="none" className="gap-0">
          <SpecimenCard.Header className="gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
            <span className="font-semibold text-primary uppercase">architect</span>
            <span aria-hidden="true">·</span>
            <span>Dec 11, 2026</span>
          </SpecimenCard.Header>
          <SpecimenCard.Title href="#guide" className="mt-2.5 font-sans">
            Software architecture boundary checklist
          </SpecimenCard.Title>
          <SpecimenCard.Body className="mt-2 line-clamp-2 flex-none">
            Printable rules for ownership, failure modes, performance, security, and reversible
            delivery.
          </SpecimenCard.Body>
          <SpecimenCard.Footer className="mt-3.5 gap-1.5 pt-0">
            <Tag label="architecture" withHash size="sm" />
            <Tag label="typescript" withHash size="sm" />
          </SpecimenCard.Footer>
        </SpecimenCard.Content>
      </SpecimenCard.Root>
    </div>
  ),
};
