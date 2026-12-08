import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { SpecimenCard } from "../specimen-card";
import { Button } from "../ui/button";
import { CardGrid } from "./index";

const SAMPLE_CARDS = [
  {
    kicker: "SAURASHTRA · 3 DAYS",
    title: "Gir Sanctuary Open Gypsy",
    body: "Dated private gypsy expedition window through teak corridors.",
  },
  {
    kicker: "BHAL · 2 DAYS",
    title: "Velavadar Grassland Safari",
    body: "Blackbuck, harrier roosts, and golden-hour grassland tracks.",
  },
  {
    kicker: "GIR · 1 DAY",
    title: "Devaliya Safari Park",
    body: "Focused interpretation drive with seasonal timing telemetry.",
  },
  {
    kicker: "KATHIAWAR · 1 DAY",
    title: "Ambaradi Safari Park",
    body: "Open scrubland sightings and guided birding transect.",
  },
] as const;

const meta: Meta<typeof CardGrid> = {
  component: CardGrid,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    columns: {
      control: "select",
      options: [1, 2, 3],
    },
    gap: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardGrid>;

const onCardAction = fn();

export const TwoColumns: Story = {
  args: {
    columns: 2,
    gap: "md",
  },
  render: (args) => (
    <CardGrid {...args}>
      {SAMPLE_CARDS.map((card) => (
        <SpecimenCard.Root key={card.title} variant="subtle">
          <SpecimenCard.Content>
            <SpecimenCard.Kicker>{card.kicker}</SpecimenCard.Kicker>
            <SpecimenCard.Title>{card.title}</SpecimenCard.Title>
            <SpecimenCard.Body>{card.body}</SpecimenCard.Body>
          </SpecimenCard.Content>
        </SpecimenCard.Root>
      ))}
    </CardGrid>
  ),
};

export const SingleColumn: Story = {
  ...TwoColumns,
  args: {
    columns: 1,
    gap: "sm",
  },
};

export const ThreeColumns: Story = {
  ...TwoColumns,
  args: {
    columns: 3,
    gap: "lg",
  },
};

export const GapVariants: Story = {
  render: () => (
    <div className="space-y-8">
      {(["sm", "md", "lg"] as const).map((gap) => (
        <div key={gap} className="space-y-2">
          <p className="font-mono text-xs font-bold text-muted-foreground uppercase">gap: {gap}</p>
          <CardGrid columns={3} gap={gap}>
            {SAMPLE_CARDS.slice(0, 3).map((card) => (
              <SpecimenCard.Root key={card.title} variant="outline">
                <SpecimenCard.Content padding="compact">
                  <SpecimenCard.Kicker>{card.kicker}</SpecimenCard.Kicker>
                  <SpecimenCard.Title size="sm">{card.title}</SpecimenCard.Title>
                </SpecimenCard.Content>
              </SpecimenCard.Root>
            ))}
          </CardGrid>
        </div>
      ))}
    </div>
  ),
};

export const WithInteractiveCards: Story = {
  args: {
    columns: 2,
    gap: "md",
  },
  render: (args) => (
    <CardGrid {...args}>
      {SAMPLE_CARDS.slice(0, 2).map((card) => (
        <SpecimenCard.Root key={card.title} variant="default">
          <SpecimenCard.Content>
            <SpecimenCard.Kicker>{card.kicker}</SpecimenCard.Kicker>
            <SpecimenCard.Title>{card.title}</SpecimenCard.Title>
            <SpecimenCard.Body>{card.body}</SpecimenCard.Body>
            <SpecimenCard.Footer className="border-t border-border pt-4">
              <Button
                type="button"
                size="sm"
                className="cursor-pointer rounded-full"
                onClick={() => onCardAction(card.title)}
              >
                Select {card.title}
              </Button>
            </SpecimenCard.Footer>
          </SpecimenCard.Content>
        </SpecimenCard.Root>
      ))}
    </CardGrid>
  ),
  play: async ({ canvas, userEvent }) => {
    const btn = canvas.getByRole("button", { name: /Select Gir Sanctuary Open Gypsy/i });
    await userEvent.click(btn);
    await expect(onCardAction).toHaveBeenCalledWith("Gir Sanctuary Open Gypsy");
  },
};
