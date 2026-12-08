// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { TabFilter } from "./TabFilter";
import { TabsContent } from "./TabsContent";
import { TabsList } from "./TabsList";
import { TabsRoot } from "./TabsRoot";
import { TabsTrigger } from "./TabsTrigger";

describe("Tabs composed component", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders TabsRoot, TabsList, TabsTrigger, and TabsContent with group/tabs-list variant", () => {
    render(
      <TabsRoot defaultValue="first" variant="primary-dark">
        <TabsList variant="primary-dark" aria-label="Example tabs">
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second" count={3}>
            Second
          </TabsTrigger>
        </TabsList>
        <TabsContent value="first">First content</TabsContent>
        <TabsContent value="second">Second content</TabsContent>
      </TabsRoot>,
    );

    const tablist = screen.getByRole("tablist", { name: "Example tabs" });
    expect(tablist.getAttribute("data-variant")).toBe("primary-dark");
    expect(tablist.className).toContain("group/tabs-list");

    const firstTab = screen.getByRole("tab", { name: "First" });
    expect(firstTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByText("First content")).toBeTruthy();

    const secondTab = screen.getByRole("tab", { name: /Second/ });
    expect(secondTab.textContent).toContain("(3)");
  });

  it("renders TabFilter as an accessible button group without tab/tabpanel roles", () => {
    const onChange = vi.fn();
    render(
      <TabFilter
        label="Category filter"
        value="all"
        variant="muted"
        options={[
          { id: "all", label: "All", count: 5 },
          { id: "tech", label: "Tech", count: 2 },
        ]}
        onChange={onChange}
      />,
    );

    expect(screen.queryByRole("tabpanel")).toBeNull();
    expect(screen.queryByRole("tab")).toBeNull();
    expect(screen.getByRole("group", { name: "Category filter" })).toBeTruthy();

    const allButton = screen.getByRole("button", { name: /All/ });
    expect(allButton.getAttribute("aria-pressed")).toBe("true");

    const techButton = screen.getByRole("button", { name: /Tech/ });
    expect(techButton.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(techButton);
    expect(onChange).toHaveBeenCalledWith("tech");
  });
});
