// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import { PlaceholderImage } from "./placeholder-image";

describe(PlaceholderImage, () => {
  afterEach(() => {
    cleanup();
  });

  it("renders an SVG with the provided text, eyebrow, and subtext", () => {
    render(
      <PlaceholderImage
        text="Field Telemetry"
        eyebrow="ARCHIVAL SPECIMEN"
        subtext="Astro + React"
        variant="primary"
        pattern="dots"
      />,
    );

    const svg = screen.getByRole("img", { name: "Field Telemetry" });
    expect(svg.tagName.toLowerCase()).toBe("svg");
    expect(svg.dataset.slot).toBe("placeholder-image");
    expect(svg.textContent).toContain("Field Telemetry");
    expect(svg.textContent).toContain("ARCHIVAL SPECIMEN");
    expect(svg.textContent).toContain("Astro + React");
  });

  it("controls the inner vector border via the border flag", () => {
    const { container, rerender } = render(<PlaceholderImage text="With Border" />);
    expect(container.querySelector('[data-slot="placeholder-image-border"]')).not.toBeNull();

    rerender(<PlaceholderImage text="Without Border" border={false} />);
    const svg = screen.getByRole("img", { name: "Without Border" });
    expect(svg.dataset.border).toBe("false");
    expect(container.querySelector('[data-slot="placeholder-image-border"]')).toBeNull();
  });

  it("renders a background fill rect and supports custom backgroundColor", () => {
    const { container, rerender } = render(<PlaceholderImage text="Default Fill" />);
    const bgRect = container.querySelector('[data-slot="placeholder-image-background"]');
    expect(bgRect).not.toBeNull();
    expect(bgRect?.getAttribute("class")).toContain("fill-muted/40");
    expect(bgRect?.getAttribute("fill")).toBeNull();

    rerender(<PlaceholderImage text="Custom Fill" backgroundColor="var(--accent)" />);
    const customBgRect = container.querySelector('[data-slot="placeholder-image-background"]');
    expect(customBgRect?.getAttribute("fill")).toBe("var(--accent)");
    expect(customBgRect?.getAttribute("class")).toBeNull();
  });

  it("wraps long text across multiple tspan elements", () => {
    const { container } = render(
      <PlaceholderImage
        text="Enterprise Multi-Tenant Conservation Telemetry and Field Expedition Platform"
        width={400}
        height={250}
      />,
    );

    const tspans = container.querySelectorAll("tspan");
    expect(tspans.length).toBeGreaterThan(1);
    expect(tspans.length).toBeLessThanOrEqual(3);
  });

  it("marks the SVG as aria-hidden when decorative is true", () => {
    const { container } = render(<PlaceholderImage text="Hidden Title" decorative />);

    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("role")).toBeNull();
    expect(container.querySelector("title")).toBeNull();
  });
});
