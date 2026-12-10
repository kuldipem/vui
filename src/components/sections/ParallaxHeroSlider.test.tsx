// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vite-plus/test";

import { ParallaxHeroSlider, type ParallaxHeroSlide } from "./ParallaxHeroSlider";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }

  if (typeof globalThis.IntersectionObserver === "undefined") {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      writable: true,
      value: class {
        observe() {}
        unobserve() {}
        disconnect() {}
        takeRecords() {
          return [];
        }
      },
    });
  }
});

const sampleSlides: readonly ParallaxHeroSlide[] = [
  {
    id: "slide-1",
    title: "Wetland Avian Telemetry",
    subtitle: "FIELD EXPEDITION · GUJARAT",
    description: "Long-term hydrological and migratory bird monitoring across coastal wetlands.",
    imageUrl: "https://example.com/wetland.jpg",
    imageAlt: "Flamingos wading in shallow coastal wetland",
  },
  {
    id: "slide-2",
    title: "Alpine Transect Mapping",
    subtitle: "BIODIVERSITY · HIMALAYAS",
    description: "High-altitude flora and raptor sightings indexed with offline-first telemetry.",
    imageUrl: "https://example.com/alpine.jpg",
    imageAlt: "High-altitude mountain ridge at dawn",
  },
];

describe(ParallaxHeroSlider, () => {
  afterEach(() => {
    cleanup();
  });

  it("renders active slide title as a single h1, along with subtitle and description", () => {
    render(<ParallaxHeroSlider slides={sampleSlides} />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toBe("Wetland Avian Telemetry");

    expect(screen.getByText("FIELD EXPEDITION · GUJARAT")).toBeTruthy();
    expect(
      screen.getByText(
        "Long-term hydrological and migratory bird monitoring across coastal wetlands.",
      ),
    ).toBeTruthy();
  });

  it("renders PlaceholderImage fallback when imageUrl is null or empty", () => {
    const slidesWithoutImages: readonly ParallaxHeroSlide[] = [
      {
        id: "no-img",
        title: "Dryland Survey",
        subtitle: "CONSERVATION",
        imageUrl: null,
      },
    ];

    const { container } = render(
      <ParallaxHeroSlider slides={slidesWithoutImages} watermark="VedhasLabs" />,
    );

    const placeholder = container.querySelector('[data-slot="placeholder-image"]');
    expect(placeholder).not.toBeNull();
    expect(placeholder?.getAttribute("class")).toContain("text-primary-dark-foreground");
    expect(container.querySelector("img")).toBeNull();

    const watermark = container.querySelector('[data-slot="watermark"]');
    expect(watermark).not.toBeNull();
    expect(watermark?.getAttribute("class")).toContain("z-10");
  });

  it("renders prev/next controls and slide dot indicators when slides.length > 1", () => {
    render(
      <ParallaxHeroSlider
        slides={sampleSlides}
        prevLabel="Previous slide"
        nextLabel="Next slide"
        slideLabelPrefix="Go to slide"
      />,
    );

    expect(screen.getByRole("button", { name: "Previous slide" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Next slide" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Go to slide 1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Go to slide 2" })).toBeTruthy();
  });

  it("hides prev/next controls and slide dot indicators when slides.length === 1", () => {
    render(
      <ParallaxHeroSlider
        slides={[sampleSlides[0]]}
        prevLabel="Previous slide"
        nextLabel="Next slide"
        slideLabelPrefix="Go to slide"
      />,
    );

    expect(screen.queryByRole("button", { name: "Previous slide" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Next slide" })).toBeNull();
    expect(screen.queryByRole("button", { name: /Go to slide/i })).toBeNull();
  });

  it("renders children slot for CTAs and telemetry", () => {
    render(
      <ParallaxHeroSlider slides={[sampleSlides[0]]}>
        <a href="/projects">Explore projects</a>
        <div data-testid="telemetry-strip">121+ species</div>
      </ParallaxHeroSlider>,
    );

    expect(screen.getByRole("link", { name: "Explore projects" })).toBeTruthy();
    expect(screen.getByTestId("telemetry-strip")).toBeTruthy();
  });

  it("marks inactive slides aria-hidden and gives pagination dots 24x24px hit targets", () => {
    const { container } = render(<ParallaxHeroSlider slides={sampleSlides} />);

    const items = container.querySelectorAll('[data-slot="carousel-item"]');
    expect(items).toHaveLength(2);
    expect(items[0].getAttribute("aria-hidden")).toBeNull();
    expect(items[1].getAttribute("aria-hidden")).toBe("true");

    const dotOne = screen.getByRole("button", { name: "Go to slide 1" });
    const dotTwo = screen.getByRole("button", { name: "Go to slide 2" });
    expect(dotOne.getAttribute("class")).toContain("min-h-6");
    expect(dotOne.getAttribute("class")).toContain("min-w-6");
    expect(dotTwo.getAttribute("class")).toContain("min-h-6");
    expect(dotTwo.getAttribute("class")).toContain("min-w-6");
    expect(dotOne.querySelector("span")?.getAttribute("class")).toContain("h-2");
  });

  it("handles dot/button clicks and resets active slide when slide IDs change", () => {
    const { rerender } = render(<ParallaxHeroSlider slides={sampleSlides} autoplayMs={0} />);

    fireEvent.click(screen.getByRole("button", { name: "Go to slide 2" }));
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));

    rerender(
      <ParallaxHeroSlider
        slides={[
          {
            id: "new-slide-1",
            title: "Coastal Mangrove Survey",
            subtitle: "ESTUARY",
          },
        ]}
        autoplayMs={0}
      />,
    );

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toBe("Coastal Mangrove Survey");
  });

  it("disables parallax transform and autoplay when prefers-reduced-motion is active", () => {
    const originalMatchMedia = window.matchMedia;
    const setIntervalSpy = vi.spyOn(window, "setInterval");

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    try {
      const { container } = render(<ParallaxHeroSlider slides={sampleSlides} autoplayMs={3000} />);

      const animatedWrapper = container.querySelector(
        ".will-change-transform",
      ) as HTMLElement | null;
      expect(animatedWrapper?.style.transform ?? "").toBe("");
      expect(setIntervalSpy).not.toHaveBeenCalled();
    } finally {
      setIntervalSpy.mockRestore();
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: originalMatchMedia,
      });
    }
  });
});
