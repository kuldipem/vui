import * as React from "react";
import { expect, screen } from "storybook/test";

import { MediaCard, MediaGrid } from "../media-grid";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { MediaLightbox } from "./index";

import type { MediaLightboxItem } from "./index";
import type { Meta, StoryObj } from "@storybook/react-vite";

function makeSvg(label: string, w: number, h: number, fill: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${fill}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="24">${label}</text></svg>`,
  )}`;
}

const SAMPLE_ITEMS: MediaLightboxItem[] = [
  {
    id: "lion-dawn",
    title: "Asiatic Lioness at Dawn",
    badge: "Mammals",
    subtitle: "Panthera leo persica",
    imageUrl: makeSvg("Asiatic Lioness", 1200, 800, "#1e293b"),
  },
  {
    id: "snake-eagle",
    title: "Short-toed Snake Eagle",
    badge: "Avian",
    subtitle: "Circaetus gallicus",
    imageUrl: makeSvg("Short-toed Snake Eagle", 1200, 800, "#334155"),
  },
  {
    id: "flamingo-flock",
    title: "Greater Flamingo Flock",
    badge: "Avian",
    subtitle: "Phoenicopterus roseus",
    imageUrl: makeSvg("Greater Flamingos", 1200, 800, "#0f172a"),
  },
];

const meta: Meta<typeof MediaLightbox> = {
  component: MediaLightbox,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    backdrop: {
      control: "select",
      options: ["theater", "solid"],
    },
    showThumbnails: {
      control: "boolean",
    },
    showHud: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof MediaLightbox>;

export const Standalone: Story = {
  render: (args) => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    return (
      <div className="flex flex-col items-start gap-4">
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Lightbox
        </Button>
        <MediaLightbox
          {...args}
          items={SAMPLE_ITEMS}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
        />
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Open Lightbox/i }));
    const nextBtn = await screen.findByRole("button", { name: /Next frame/i });
    await expect(nextBtn).toBeInTheDocument();
    await userEvent.click(nextBtn);
    await expect(await screen.findByText("2 / 3")).toBeInTheDocument();
  },
};

export const WithMediaGrid: Story = {
  render: (args) => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    return (
      <>
        <MediaGrid layout="grid" columns={3} gap="md">
          {SAMPLE_ITEMS.map((item, idx) => (
            <MediaCard.Root
              key={item.id}
              variant="editorial"
              rounded="xl"
              elevation="sm"
              fit="grid"
              onClick={() => {
                setActiveIndex(idx);
              }}
            >
              <MediaCard.Media aspectRatio="landscape">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="size-full object-cover transition-transform duration-500 group-hover/media-card:scale-[1.02]"
                />
                <MediaCard.Overlay reveal="hover">
                  <h3 className="font-mono text-sm font-bold text-white">{item.title}</h3>
                  {item.subtitle ? (
                    <p className="mt-0.5 font-mono text-xs text-white/75 italic">{item.subtitle}</p>
                  ) : null}
                </MediaCard.Overlay>
              </MediaCard.Media>
            </MediaCard.Root>
          ))}
        </MediaGrid>

        <MediaLightbox
          {...args}
          items={SAMPLE_ITEMS}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
        />
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Short-toed Snake Eagle/i }));
    await expect(await screen.findByText("2 / 3")).toBeInTheDocument();
  },
};

export const CustomHud: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    return (
      <>
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Custom HUD Lightbox
        </Button>
        <MediaLightbox
          items={SAMPLE_ITEMS}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          renderHud={(item) => (
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                {item.badge ? <Badge variant="default">{item.badge}</Badge> : null}
                <span className="font-bold text-white">{item.title}</span>
              </div>
              <span className="text-white/70">Custom HUD Slot</span>
            </div>
          )}
        />
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Open Custom HUD Lightbox/i }));
    await expect(await screen.findByText("Custom HUD Slot")).toBeInTheDocument();
  },
};

export const SingleItem: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    return (
      <>
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Single Frame
        </Button>
        <MediaLightbox
          items={SAMPLE_ITEMS.slice(0, 1)}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
        />
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Open Single Frame/i }));
    await expect(await screen.findByText("1 / 1")).toBeInTheDocument();
    await expect(screen.queryByRole("button", { name: /Next frame/i })).not.toBeInTheDocument();
  },
};

export const VideoItem: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
    const videoItems: MediaLightboxItem[] = [
      {
        id: "video-1",
        title: "Riverine Dawn Patrol (Clip)",
        badge: "Mammals",
        mediaType: "video",
        imageUrl: makeSvg("Video Poster", 1200, 675, "#1e293b"),
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
    ];

    return (
      <>
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Video Lightbox
        </Button>
        <MediaLightbox
          items={videoItems}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
        />
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Open Video Lightbox/i }));
    await expect(await screen.findByText(/Mammals • VIDEO/i)).toBeInTheDocument();
    await expect(screen.queryByRole("button", { name: /Zoom in/i })).not.toBeInTheDocument();
  },
};

export const AudioItem: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
    const audioItems: MediaLightboxItem[] = [
      {
        id: "audio-1",
        title: "Dawn Territorial Roar",
        subtitle: "Field audio recording — Gir Forest",
        badge: "Mammals",
        mediaType: "audio",
        imageUrl: makeSvg("Audio Cover", 1200, 675, "#1e293b"),
        audioUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3",
      },
      {
        id: "photo-after-audio",
        title: "Asiatic Lioness at Dawn",
        badge: "Mammals",
        subtitle: "Panthera leo persica",
        imageUrl: makeSvg("Asiatic Lioness", 1200, 800, "#334155"),
      },
    ];

    return (
      <>
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Audio Lightbox
        </Button>
        <MediaLightbox
          items={audioItems}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
        />
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Open Audio Lightbox/i }));
    await expect(await screen.findByText(/Mammals • AUDIO/i)).toBeInTheDocument();
    await expect(screen.queryByRole("button", { name: /Zoom in/i })).not.toBeInTheDocument();
    await expect(document.querySelector("audio")).toBeInTheDocument();
  },
};

export const Composable: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    return (
      <>
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Composable Lightbox
        </Button>
        <MediaLightbox.Root
          items={SAMPLE_ITEMS}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
        >
          <MediaLightbox.Content backdrop="solid">
            <MediaLightbox.Toolbar density="compact">
              <MediaLightbox.Counter />
              <MediaLightbox.Controls />
            </MediaLightbox.Toolbar>
            <MediaLightbox.Stage />
            <MediaLightbox.Thumbnails />
            <MediaLightbox.Hud density="compact">
              {(item) => (
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-white">{item.title}</span>
                  <Badge variant="outline" className="border-white/20 text-white/80">
                    Composed HUD
                  </Badge>
                </div>
              )}
            </MediaLightbox.Hud>
          </MediaLightbox.Content>
        </MediaLightbox.Root>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Open Composable Lightbox/i }));
    await expect(await screen.findByText("Composed HUD")).toBeInTheDocument();
  },
};

export const NoHudNoThumbnails: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    return (
      <>
        <Button
          type="button"
          onClick={() => {
            setActiveIndex(0);
          }}
          className="cursor-pointer"
        >
          Open Minimal Lightbox
        </Button>
        <MediaLightbox
          items={SAMPLE_ITEMS}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          showHud={false}
          showThumbnails={false}
        />
      </>
    );
  },
};
