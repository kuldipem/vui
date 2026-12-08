// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import { PageSection } from "../sections/PageSection";
import { variantsValues } from "../sections/types";
import { Button } from "./button";

describe("Button primitive", () => {
  afterEach(() => {
    cleanup();
  });

  it("supports all page variants in addition to button action variants", () => {
    const pageVariants = Object.keys(variantsValues) as (keyof typeof variantsValues)[];

    render(
      <div>
        {pageVariants.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </div>,
    );

    for (const variant of pageVariants) {
      const btn = screen.getByRole("button", { name: variant });
      expect(btn.getAttribute("data-slot")).toBe("button");
      expect(btn.getAttribute("data-variant")).toBe(variant);
    }
  });

  it("applies group/page-section variant-sync classes for contrast adaptation", () => {
    render(
      <PageSection variant="primary-dark" dataSlot="test-section">
        <Button variant="primary-dark">Inverted</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </PageSection>,
    );

    const inverted = screen.getByRole("button", { name: "Inverted" });
    const outline = screen.getByRole("button", { name: "Outline" });
    const ghost = screen.getByRole("button", { name: "Ghost" });
    const link = screen.getByRole("button", { name: "Link" });

    expect(inverted.className).toContain(
      "group-data-[variant=primary-dark]/page-section:bg-primary-dark-foreground",
    );
    expect(outline.className).toContain(
      "group-data-[variant=primary-dark]/page-section:border-current/30",
    );
    expect(outline.className).toContain(
      "group-data-[variant=primary-dark]/page-section:bg-transparent",
    );
    expect(ghost.className).toContain(
      "group-data-[variant=primary-dark]/page-section:text-current",
    );
    expect(link.className).toContain("group-data-[variant=primary-dark]/page-section:text-current");
  });
});
