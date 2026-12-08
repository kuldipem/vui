"use client";

import type * as React from "react";

import { MediaLightboxContent } from "./MediaLightboxContent";
import { MediaLightboxControls } from "./MediaLightboxControls";
import { MediaLightboxCounter } from "./MediaLightboxCounter";
import { MediaLightboxHud } from "./MediaLightboxHud";
import { MediaLightboxRoot } from "./MediaLightboxRoot";
import { MediaLightboxStage } from "./MediaLightboxStage";
import { MediaLightboxThumbnails } from "./MediaLightboxThumbnails";
import { MediaLightboxToolbar } from "./MediaLightboxToolbar";
import type { MediaLightboxItem, MediaLightboxProps } from "./types";

/**
 * Convenience full-viewport media lightbox composed from `MediaLightbox.Root`,
 * `Content`, `Toolbar`, `Stage`, `Thumbnails`, and `Hud`.
 */
const MediaLightboxBase = <TItem extends MediaLightboxItem = MediaLightboxItem>({
  items,
  activeIndex,
  onActiveIndexChange,
  backdrop,
  labels,
  showThumbnails = true,
  showHud = true,
  className,
  renderHud,
}: MediaLightboxProps<TItem>): React.JSX.Element => (
  <MediaLightboxRoot
    items={items}
    activeIndex={activeIndex}
    onActiveIndexChange={onActiveIndexChange}
    labels={labels}
    showThumbnails={showThumbnails}
  >
    <MediaLightboxContent backdrop={backdrop} className={className}>
      <MediaLightboxToolbar />
      <MediaLightboxStage />
      <MediaLightboxThumbnails />
      {showHud ? (
        <MediaLightboxHud<TItem>>
          {renderHud ? (item) => renderHud(item) : undefined}
        </MediaLightboxHud>
      ) : null}
    </MediaLightboxContent>
  </MediaLightboxRoot>
);

export const MediaLightbox = Object.assign(MediaLightboxBase, {
  Root: MediaLightboxRoot,
  Content: MediaLightboxContent,
  Toolbar: MediaLightboxToolbar,
  Counter: MediaLightboxCounter,
  Controls: MediaLightboxControls,
  Stage: MediaLightboxStage,
  Thumbnails: MediaLightboxThumbnails,
  Hud: MediaLightboxHud,
});
