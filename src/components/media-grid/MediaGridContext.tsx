"use client";

import * as React from "react";

import type { MediaGridGap, MediaGridLayout } from "./types";

export interface MediaGridContextValue {
  readonly layout: MediaGridLayout;
  readonly gap: MediaGridGap;
}

const MediaGridContext = React.createContext<MediaGridContextValue | null>(null);

export const MediaGridProvider = MediaGridContext.Provider;

export function useMediaGridContext(): MediaGridContextValue | null {
  return React.useContext(MediaGridContext);
}
