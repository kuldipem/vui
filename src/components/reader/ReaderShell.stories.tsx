import { BookOpen } from "lucide-react";

import { ExecutiveSummaryCard } from "./ExecutiveSummaryCard";
import { ReaderShell } from "./ReaderShell";

import type { Meta, StoryObj } from "@storybook/react";

const SAMPLE_HTML = `
  <h2 id="overview">1. Overview &amp; Scope</h2>
  <p>This document explains how reader telemetry, width controls, font scaling, high-contrast mode, and surface inversion work together inside the shared reading shell.</p>
  <h3 id="persistence">1.1 Local Persistence</h3>
  <p>Reader preferences are persisted under a caller-provided storage namespace so individual documents or document families can remember your preferred layout.</p>
  <h2 id="reading-modes">2. Reading Modes</h2>
  <p>Switch between normal flow, distraction-free zen mode, and fullscreen zen mode at any time from the toolbar or the table-of-contents rail.</p>
  <h3 id="keyboard-exit">2.1 Keyboard Shortcuts</h3>
  <p>Pressing Escape exits zen mode or fullscreen cleanly and restores your scroll position.</p>
  <h2 id="accessibility">3. Accessibility &amp; Contrast</h2>
  <p>High-contrast mode promotes muted text to full foreground contrast and sharpens borders, while inverse mode swaps the surface background and foreground tokens.</p>
`;

const meta: Meta<typeof ReaderShell.Root> = {
  title: "Reader/ReaderShell",
  component: ReaderShell.Root,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ReaderShell.Root>;

export const Default: Story = {
  render: () => (
    <ReaderShell.Root storageKeyPrefix="storybook-reader-shell" content={SAMPLE_HTML}>
      <ReaderShell.Toolbar
        title="Privacy Policy & Data Ethics"
        icon={BookOpen}
        meta={["v1.2", "4 min read"]}
      />
      <ReaderShell.Layout
        header={
          <ExecutiveSummaryCard
            badge="SUMMARY // AT A GLANCE"
            content={
              "This portfolio runs without third-party analytics trackers or ad cookies.\n\nPreferences such as theme, dark mode, and reader settings are stored locally in your browser."
            }
            badges={["No Trackers", "Local Storage Only", "DPDP Aligned", "No Data Brokerage"]}
          />
        }
        contentHtml={SAMPLE_HTML}
        showActions
      />
    </ReaderShell.Root>
  ),
};

export const WithoutSummaryOrActions: Story = {
  render: () => (
    <ReaderShell.Root storageKeyPrefix="storybook-reader-minimal" content={SAMPLE_HTML}>
      <ReaderShell.Toolbar
        title="Technical Reference"
        meta={["8 min read"]}
        showStickyHeader={false}
      />
      <ReaderShell.Layout contentHtml={SAMPLE_HTML} showActions={false} />
    </ReaderShell.Root>
  ),
};
