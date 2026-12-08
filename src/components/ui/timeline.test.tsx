// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "./timeline";

describe("Timeline primitive", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders timeline item with connector, marker, and content slots", () => {
    render(
      <Timeline data-testid="timeline-root">
        <TimelineItem data-testid="timeline-item">
          <TimelineConnector data-testid="timeline-connector" />
          <TimelineMarker data-testid="timeline-marker">
            <span data-testid="marker-dot" />
          </TimelineMarker>
          <TimelineContent data-testid="timeline-content">
            <TimelineTime dateTime="2024">2024</TimelineTime>
            <TimelineTitle>Senior React</TimelineTitle>
            <TimelineDescription>Component architecture</TimelineDescription>
          </TimelineContent>
        </TimelineItem>
      </Timeline>,
    );

    const root = screen.getByTestId("timeline-root");
    const item = screen.getByTestId("timeline-item");
    const connector = screen.getByTestId("timeline-connector");
    const marker = screen.getByTestId("timeline-marker");
    const content = screen.getByTestId("timeline-content");

    expect(root.getAttribute("data-slot")).toBe("timeline");
    expect(item.getAttribute("data-slot")).toBe("timeline-item");
    expect(item.className).toContain("group/timeline-item");
    expect(connector.getAttribute("data-slot")).toBe("timeline-connector");
    expect(connector.className).toContain("group-last/timeline-item:hidden");
    expect(marker.getAttribute("data-slot")).toBe("timeline-marker");
    expect(content.getAttribute("data-slot")).toBe("timeline-content");

    expect(screen.getByText("2024")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Senior React" })).toBeTruthy();
    expect(screen.getByText("Component architecture")).toBeTruthy();
  });
});
