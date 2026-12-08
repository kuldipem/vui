import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Badge } from "./badge";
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

const meta: Meta<typeof Timeline> = {
  title: "UI/Data Display/Timeline",
  component: Timeline,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Timeline>;

export const Default: Story = {
  render: () => (
    <Timeline className="max-w-xl">
      <TimelineItem>
        <TimelineConnector />
        <TimelineMarker>
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
        </TimelineMarker>
        <TimelineContent className="pt-0">
          <div className="rounded-xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <TimelineTime dateTime="2024">2024 — Present</TimelineTime>
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
                Role: Senior React
              </Badge>
            </div>
            <TimelineTitle className="mt-2">Engineering Leadership</TimelineTitle>
            <TimelineDescription className="mt-1">
              Designing component architectures, state workflows, and accessible interfaces.
            </TimelineDescription>
          </div>
        </TimelineContent>
      </TimelineItem>

      <TimelineItem>
        <TimelineConnector />
        <TimelineMarker className="border-primary text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
        </TimelineMarker>
        <TimelineContent className="pt-0">
          <div className="rounded-xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <TimelineTime dateTime="2018">2018 — Present</TimelineTime>
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
                Species: 121+
              </Badge>
            </div>
            <TimelineTitle className="mt-2">Wetland Field Surveys</TimelineTitle>
            <TimelineDescription className="mt-1">
              Documenting migratory bird counts and acoustic calls across Gujarat wetlands.
            </TimelineDescription>
          </div>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  ),
};
