import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { MediaCard, MediaGrid } from "./index";

const SAMPLE_FRAMES = [
  {
    id: "1",
    title: "Asiatic Lioness at Dawn",
    scientific: "Panthera leo persica",
    category: "Mammals",
    aspect: "4/5",
    color: "#1e293b",
  },
  {
    id: "2",
    title: "Short-toed Snake Eagle",
    scientific: "Circaetus gallicus",
    category: "Avian",
    aspect: "16/9",
    color: "#334155",
  },
  {
    id: "3",
    title: "Greater Flamingo Flock",
    scientific: "Phoenicopterus roseus",
    category: "Avian",
    aspect: "4/3",
    color: "#0f172a",
  },
  {
    id: "4",
    title: "Gir Monsoon Canopy",
    scientific: "Tectona grandis",
    category: "Landscapes",
    aspect: "3/4",
    color: "#1e3a2f",
  },
] as const;

function makeSvg(label: string, w: number, h: number, fill: string): string {
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${fill}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="20">${label}</text></svg>`,
    )
  );
}

const meta: Meta<typeof MediaGrid> = {
  component: MediaGrid,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    layout: {
      control: "select",
      options: ["masonry", "grid"],
    },
    columns: {
      control: "select",
      options: [2, 3, 4],
    },
    gap: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof MediaGrid>;

const onCardSelect = fn();

export const Default: Story = {
  args: {
    layout: "masonry",
    columns: 4,
    gap: "sm",
  },
  render: (args) => (
    <MediaGrid {...args}>
      {SAMPLE_FRAMES.map((frame) => {
        const [w, h] = frame.aspect.split("/").map(Number);
        return (
          <MediaCard.Root
            key={frame.id}
            variant="editorial"
            rounded="xl"
            elevation="sm"
            fit={args.layout ?? "masonry"}
            onClick={onCardSelect}
          >
            <MediaCard.Media aspectRatio={args.layout === "grid" ? "landscape" : "auto"}>
              <img
                src={makeSvg(frame.title, (w || 4) * 160, (h || 3) * 160, frame.color)}
                alt={frame.title}
                className="size-full object-cover transition-transform duration-500 group-hover/media-card:scale-[1.02]"
              />
              <MediaCard.TopBar>
                <span className="rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                  {frame.category}
                </span>
              </MediaCard.TopBar>
              <MediaCard.Overlay reveal="hover">
                <h3 className="font-mono text-base font-bold text-white">{frame.title}</h3>
                <p className="mt-0.5 font-mono text-xs text-white/75 italic">{frame.scientific}</p>
              </MediaCard.Overlay>
            </MediaCard.Media>
          </MediaCard.Root>
        );
      })}
    </MediaGrid>
  ),
  play: async ({ canvas, userEvent }) => {
    const firstCard = canvas.getByRole("button", { name: /Asiatic Lioness at Dawn/i });
    await userEvent.click(firstCard);
    await expect(onCardSelect).toHaveBeenCalled();
  },
};

export const UniformGrid: Story = {
  args: {
    layout: "grid",
    columns: 3,
    gap: "md",
  },
  render: (args) => (
    <MediaGrid {...args}>
      {SAMPLE_FRAMES.map((frame) => (
        <MediaCard.Root key={frame.id} variant="default" rounded="2xl" elevation="sm" fit="grid">
          <MediaCard.Media aspectRatio="landscape">
            <img
              src={makeSvg(frame.title, 640, 480, frame.color)}
              alt={frame.title}
              className="size-full object-cover"
            />
          </MediaCard.Media>
          <MediaCard.Body padding="compact">
            <h3 className="font-semibold text-foreground">{frame.title}</h3>
            <p className="font-mono text-xs text-muted-foreground italic">{frame.scientific}</p>
          </MediaCard.Body>
        </MediaCard.Root>
      ))}
    </MediaGrid>
  ),
};

export const CardVariants: Story = {
  args: {
    layout: "grid",
    columns: 4,
    gap: "md",
  },
  render: (args) => (
    <MediaGrid {...args}>
      {(["default", "muted", "outline", "editorial"] as const).map((variant) => (
        <MediaCard.Root key={variant} variant={variant} rounded="xl" elevation="sm" fit="grid">
          <MediaCard.Media aspectRatio="square">
            <img
              src={makeSvg(variant.toUpperCase(), 400, 400, "#1e293b")}
              alt={variant}
              className="size-full object-cover"
            />
          </MediaCard.Media>
          <MediaCard.Body padding="compact">
            <p className="font-mono text-xs font-bold uppercase">{variant}</p>
          </MediaCard.Body>
        </MediaCard.Root>
      ))}
    </MediaGrid>
  ),
};

export const NoRadiusNoGap: Story = {
  args: {
    layout: "grid",
    columns: 4,
    gap: "none",
  },
  render: (args) => (
    <MediaGrid {...args}>
      {SAMPLE_FRAMES.map((frame) => {
        const [w, h] = frame.aspect.split("/").map(Number);
        const isGrid = args.layout === "grid";
        return (
          <MediaCard.Root
            key={frame.id}
            variant="editorial"
            rounded="none"
            elevation="none"
            fit={args.layout ?? "grid"}
          >
            <MediaCard.Media aspectRatio={isGrid ? "square" : "auto"}>
              <img
                src={
                  isGrid
                    ? makeSvg(frame.title, 480, 480, frame.color)
                    : makeSvg(frame.title, (w || 4) * 160, (h || 3) * 160, frame.color)
                }
                alt={frame.title}
                className="size-full object-cover transition-transform duration-500 group-hover/media-card:scale-[1.02]"
              />
              <MediaCard.Overlay reveal="hover">
                <h3 className="font-mono text-sm font-bold text-white">{frame.title}</h3>
                <p className="mt-0.5 font-mono text-xs text-white/75 italic">{frame.scientific}</p>
              </MediaCard.Overlay>
            </MediaCard.Media>
          </MediaCard.Root>
        );
      })}
    </MediaGrid>
  ),
};

export const MasonryNoRadiusNoGap: Story = {
  ...NoRadiusNoGap,
  args: {
    layout: "masonry",
    columns: 4,
    gap: "none",
  },
};

export const VideoFrames: Story = {
  args: {
    layout: "grid",
    columns: 3,
    gap: "md",
  },
  render: (args) => (
    <MediaGrid {...args}>
      {SAMPLE_FRAMES.slice(0, 3).map((frame) => (
        <MediaCard.Root
          key={frame.id}
          variant="editorial"
          rounded="xl"
          elevation="sm"
          fit="grid"
          onClick={onCardSelect}
        >
          <MediaCard.Media aspectRatio="video">
            <img
              src={makeSvg(frame.title, 640, 360, frame.color)}
              alt={frame.title}
              className="size-full object-cover transition-transform duration-500 group-hover/media-card:scale-[1.02]"
            />
            <MediaCard.VideoIndicator />
            <MediaCard.TopBar>
              <span className="rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                {frame.category}
              </span>
              <span className="rounded-md border border-white/10 bg-primary/85 px-2 py-0.5 font-mono text-[11px] font-bold text-primary-foreground uppercase backdrop-blur-md">
                VIDEO
              </span>
            </MediaCard.TopBar>
            <MediaCard.Overlay reveal="always">
              <h3 className="font-mono text-sm font-bold text-white">{frame.title}</h3>
              <p className="mt-0.5 font-mono text-xs text-white/75 italic">{frame.scientific}</p>
            </MediaCard.Overlay>
          </MediaCard.Media>
        </MediaCard.Root>
      ))}
    </MediaGrid>
  ),
};

export const AspectRatios: Story = {
  args: {
    layout: "grid",
    columns: 4,
    gap: "md",
  },
  render: (args) => (
    <MediaGrid {...args}>
      {(["square", "landscape", "portrait", "video"] as const).map((ratio) => (
        <MediaCard.Root key={ratio} variant="outline" rounded="xl" elevation="none" fit="grid">
          <MediaCard.Media aspectRatio={ratio}>
            <img
              src={makeSvg(ratio.toUpperCase(), 640, 480, "#1e293b")}
              alt={ratio}
              className="size-full object-cover"
            />
          </MediaCard.Media>
          <MediaCard.Body padding="compact">
            <p className="font-mono text-xs font-bold uppercase">{ratio}</p>
          </MediaCard.Body>
        </MediaCard.Root>
      ))}
    </MediaGrid>
  ),
};
