import { ExecutiveSummaryCard } from "./ExecutiveSummaryCard";

import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof ExecutiveSummaryCard> = {
  title: "Reader/ExecutiveSummaryCard",
  component: ExecutiveSummaryCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ExecutiveSummaryCard>;

export const Default: Story = {
  args: {
    badge: "SUMMARY // AT A GLANCE",
    content:
      "This site collects only the information you explicitly submit via the contact form.\n\nNo third-party behavioral tracking or advertising cookies are loaded.",
    badges: ["No Trackers", "Local Storage Only", "DPDP Aligned", "No Data Brokerage"],
  },
};

export const ParagraphsWithoutBadges: Story = {
  args: {
    badge: "EXECUTIVE BRIEF",
    paragraphs: [
      "A concise orientation block rendered above long-form technical or policy documents.",
      "Supports multiple paragraphs passed either as an array or blank-line-separated text.",
    ],
  },
};
