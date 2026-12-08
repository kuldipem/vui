import { useState } from "react";

import { ReaderToolbar } from "./index";

import type { ReadingFontSize, ReadingMode, ReadingWidth } from "./index";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof ReaderToolbar> = {
  title: "Reader/ReaderToolbar",
  component: ReaderToolbar,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ReaderToolbar>;

const FONT_STEPS: readonly ReadingFontSize[] = ["sm", "base", "lg"];

const InteractiveToolbar = () => {
  const [width, setWidth] = useState<ReadingWidth>("full");
  const [fontSize, setFontSize] = useState<ReadingFontSize>("base");
  const [mode, setMode] = useState<ReadingMode>("normal");
  const [isHighContrast, setHighContrast] = useState(false);
  const [isInverted, setInverted] = useState(false);

  const fontIndex = FONT_STEPS.indexOf(fontSize);

  return (
    <div className="p-6">
      <ReaderToolbar
        width={width}
        onWidthChange={setWidth}
        fontSize={fontSize}
        onDecreaseFont={() => {
          setFontSize(FONT_STEPS[Math.max(0, fontIndex - 1)] ?? "sm");
        }}
        onIncreaseFont={() => {
          setFontSize(FONT_STEPS[Math.min(FONT_STEPS.length - 1, fontIndex + 1)] ?? "lg");
        }}
        isDistractionFree={mode !== "normal"}
        isFullscreen={mode === "zen-fullscreen"}
        onModeChange={setMode}
        isHighContrast={isHighContrast}
        onToggleHighContrast={() => {
          setHighContrast((prev) => !prev);
        }}
        isInverted={isInverted}
        onToggleInverted={() => {
          setInverted((prev) => !prev);
        }}
      />
    </div>
  );
};

export const Default: Story = {
  render: () => <InteractiveToolbar />,
};
