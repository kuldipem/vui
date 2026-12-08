import type { Meta, StoryObj } from "@storybook/react-vite";
import { Camera, MapPin } from "lucide-react";
import { expect, fn } from "storybook/test";
import { PageSection } from "../sections/PageSection";
import { sectionVariantOptions } from "../sections/story-controls";
import { Button } from "../ui/button";
import {
  ChronicleCard,
  chronicleCardAccentVariants,
  chronicleCardMediaButtonVariants,
  chronicleCardSubtextVariants,
} from "./index";

const SAMPLE_MEDIA =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#1e293b"/><circle cx="560" cy="225" r="120" fill="#334155"/><text x="560" y="232" dominant-baseline="middle" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="22">SPECIMEN</text></svg>',
  );

const meta: Meta<typeof ChronicleCard.Root> = {
  title: "Patterns/Cards/ChronicleCard",
  component: ChronicleCard.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    tone: {
      control: "select",
      options: ["card", "underlay"],
    },
    density: {
      control: "select",
      options: ["compact", "balanced", "cinema"],
    },
    layout: {
      control: "select",
      options: ["timeline", "grid"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChronicleCard.Root>;

const onInspectSpy = fn();

export const Default: Story = {
  args: {
    tone: "card",
    density: "balanced",
    layout: "timeline",
  },
  render: (args) => (
    <div className="mx-auto max-w-4xl">
      <ChronicleCard.Root {...args}>
        <ChronicleCard.Backdrop
          src={SAMPLE_MEDIA}
          imageFit="contain"
          action={
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={onInspectSpy}
              className={chronicleCardMediaButtonVariants({ tone: args.tone ?? "card" })}
            >
              <Camera className="size-3 text-primary" aria-hidden="true" />
              <span>Photo</span>
            </Button>
          }
        />
        <ChronicleCard.Header>
          <span className={chronicleCardAccentVariants({ tone: args.tone ?? "card" })}>#001</span>
          <span aria-hidden="true">·</span>
          <time
            className={chronicleCardSubtextVariants({
              tone: args.tone ?? "card",
              emphasis: "strong",
            })}
          >
            14 Feb 2025
          </time>
          <span aria-hidden="true">·</span>
          <ChronicleCard.Pill>3 sightings</ChronicleCard.Pill>
        </ChronicleCard.Header>
        <ChronicleCard.Body>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <ChronicleCard.Title>Indian Grey Hornbill</ChronicleCard.Title>
            <span className="font-serif text-xs italic text-muted-foreground sm:text-sm">
              Ocyceros birostris
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>Gir National Park, Gujarat</span>
          </div>
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Observed foraging on fig fruits along the dry deciduous riverine canopy at dawn.
          </p>
        </ChronicleCard.Body>
      </ChronicleCard.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onInspectSpy.mockClear();
    const button = canvas.getByRole("button", { name: "Photo" });
    await userEvent.click(button);
    await expect(onInspectSpy).toHaveBeenCalledTimes(1);
  },
};

export const GridLayout: Story = {
  render: () => (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
      {(["card", "underlay"] as const).map((tone, idx) => (
        <ChronicleCard.Root key={tone} tone={tone} density="cinema" layout="grid">
          <ChronicleCard.Backdrop src={SAMPLE_MEDIA} imageFit="cover" tone={tone} />
          <ChronicleCard.Header tone={tone} layout="grid">
            <span className={chronicleCardAccentVariants({ tone })}>#00{idx + 1}</span>
            <span aria-hidden="true">·</span>
            <ChronicleCard.Pill tone={tone}>tone: {tone}</ChronicleCard.Pill>
          </ChronicleCard.Header>
          <ChronicleCard.Body layout="grid" density="cinema">
            <ChronicleCard.Title density="cinema">
              {tone === "card" ? "Light Card Surface" : "Dark Underlay Surface"}
            </ChronicleCard.Title>
            <p className={chronicleCardSubtextVariants({ tone, emphasis: "subtle" })}>
              Cinema-density grid card with protective gradient scrim and CVA tone adaptation.
            </p>
          </ChronicleCard.Body>
        </ChronicleCard.Root>
      ))}
    </div>
  ),
};

export const InsidePageSectionVariants: Story = {
  render: () => (
    <div className="flex flex-col">
      {sectionVariantOptions.map((variant) => (
        <PageSection key={variant} variant={variant} padding="compact">
          <ChronicleCard.Root tone="card" density="compact" layout="grid">
            <ChronicleCard.Header tone="card" layout="grid">
              <span className="font-semibold text-primary">#001</span>
              <span aria-hidden="true">·</span>
              <ChronicleCard.Pill tone="card">{variant}</ChronicleCard.Pill>
            </ChronicleCard.Header>
            <ChronicleCard.Body layout="grid" density="compact">
              <ChronicleCard.Title density="compact">
                ChronicleCard inside {variant}
              </ChronicleCard.Title>
              <p className="mt-1 text-xs text-muted-foreground">
                Maintains crisp contrast across all PageSection surface variants.
              </p>
            </ChronicleCard.Body>
          </ChronicleCard.Root>
        </PageSection>
      ))}
    </div>
  ),
};
