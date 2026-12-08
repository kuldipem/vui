// oxlint-disable typescript/no-unsafe-assignment typescript/no-unsafe-member-access react-hooks/rules-of-hooks
import React, { useEffect } from "react";

import type { Preview } from "@storybook/react";

import "./preview.css";

const withThemeDecorator = (Story: React.ComponentType, context: any) => {
  const selectedTheme = context.globals.theme ?? "pipaliya";
  const selectedMode = context.globals.mode ?? "light";

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = selectedTheme;
    root.dataset.mode = selectedMode;
    root.classList.toggle("dark", selectedMode === "dark");
  }, [selectedTheme, selectedMode]);

  return (
    <div
      data-theme={selectedTheme}
      data-mode={selectedMode}
      className={`${selectedMode === "dark" ? "dark" : ""}`}
    >
      <Story />
    </div>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Visual design theme",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "pipaliya", title: "🌿 Pipaliya (Portfolio)" },
          { value: "developer", title: "⚡ Developer (Neo-Grotesque)" },
          { value: "conservation", title: "🌲 Conservation (Nature)" },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      name: "Mode",
      description: "Color scheme mode",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "pipaliya",
    mode: "light",
  },
  decorators: [withThemeDecorator],
  parameters: {
    options: {
      storySort: {
        order: [
          "Theming",
          "UI",
          ["Actions", "Forms", "Data Display", "Feedback", "Navigation", "Overlays", "Layout"],
          "Sections",
          [
            "PageContainer",
            "PageSection",
            "PageSectionWithTitle",
            "PageHeroSection",
            "PageCtaSection",
            "PageQuoteSection",
            "Accessories",
          ],
          "Patterns",
          ["Cards", "Grids & Layouts", "Interactive"],
          "Reader",
          ["ReaderShell", "ReaderToolbar", "ExecutiveSummaryCard"],
        ],
      },
    },
    controls: {
      matchers: {
        // oxlint-disable-next-line prefer-named-capture-group
        color: /(background|color)$/iu,
        date: /Date$/iu,
      },
    },
    layout: "fullscreen",
  },
};

export default preview;
