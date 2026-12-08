import { useLocalStorage } from "@vedhaslabs/hooks/react";
import { useEffect, useState } from "react";
import type { ReadingFontSize, ReadingWidth } from "./reader-toolbar";

type StoredReaderSettings = {
  width: ReadingWidth;
  fontSize: ReadingFontSize;
  isHighContrast: boolean;
  isInverted: boolean;
};

const DEFAULT_SETTINGS: StoredReaderSettings = {
  width: "full",
  fontSize: "base",
  isHighContrast: false,
  isInverted: false,
};

function isReadingFontSize(value: unknown): value is ReadingFontSize {
  return value === "sm" || value === "base" || value === "lg";
}

/** Coerces untrusted persisted JSON into a valid settings object. */
function normalizeStoredSettings(raw: unknown): StoredReaderSettings {
  if (typeof raw !== "object" || raw === null) {
    return DEFAULT_SETTINGS;
  }
  const record = raw as Partial<Record<keyof StoredReaderSettings, unknown>>;
  return {
    width: record.width === "narrow" ? "narrow" : "full",
    fontSize: isReadingFontSize(record.fontSize) ? record.fontSize : "base",
    isHighContrast: record.isHighContrast === true,
    isInverted: record.isInverted === true,
  };
}

export type ReaderSettingsOptions = {
  /** Caller-owned storage namespace, e.g. `vl-page-reader:privacy-policy`. */
  storageKeyPrefix: string;
};

export type ReaderSettings = StoredReaderSettings & {
  isDistractionFree: boolean;
  isFullscreen: boolean;
  setIsDistractionFree: (value: boolean) => void;
  setIsFullscreen: (value: boolean) => void;
  handleWidthChange: (width: ReadingWidth) => void;
  handleFontSizeChange: (fontSize: ReadingFontSize) => void;
  handleToggleHighContrast: () => void;
  handleToggleInverted: () => void;
};

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void>;
  mozCancelFullScreen?: () => Promise<void>;
  msExitFullscreen?: () => Promise<void>;
};

type FullscreenElement = Element & {
  webkitRequestFullscreen?: () => Promise<void>;
  mozRequestFullScreen?: () => Promise<void>;
  msRequestFullscreen?: () => Promise<void>;
};

/** Returns the element currently in native fullscreen across browser engines. */
export function getActiveFullscreenElement(): Element | null {
  if (typeof document === "undefined") {
    return null;
  }
  const doc = document as FullscreenDocument;
  return (
    doc.fullscreenElement ??
    doc.webkitFullscreenElement ??
    doc.mozFullScreenElement ??
    doc.msFullscreenElement ??
    null
  );
}

/** Requests native fullscreen on an element; resolves to whether it was activated. */
export async function requestNativeFullscreen(element: Element): Promise<boolean> {
  const el = element as FullscreenElement;
  try {
    if (typeof el.requestFullscreen === "function") {
      await el.requestFullscreen();
      return true;
    }
    if (typeof el.webkitRequestFullscreen === "function") {
      await el.webkitRequestFullscreen();
      return true;
    }
    if (typeof el.mozRequestFullScreen === "function") {
      await el.mozRequestFullScreen();
      return true;
    }
    if (typeof el.msRequestFullscreen === "function") {
      await el.msRequestFullscreen();
      return true;
    }
  } catch {
    // Browser denied native fullscreen (e.g. embedded context).
  }
  return false;
}

/** Exits native fullscreen across browser engines; ignores already-exited errors. */
export async function exitNativeFullscreen(): Promise<void> {
  if (typeof document === "undefined") {
    return;
  }
  const doc = document as FullscreenDocument;
  try {
    if (typeof doc.exitFullscreen === "function") {
      await doc.exitFullscreen();
    } else if (typeof doc.webkitExitFullscreen === "function") {
      await doc.webkitExitFullscreen();
    } else if (typeof doc.mozCancelFullScreen === "function") {
      await doc.mozCancelFullScreen();
    } else if (typeof doc.msExitFullscreen === "function") {
      await doc.msExitFullscreen();
    }
  } catch {
    // Already exited.
  }
}

/** Manages persisted reader preferences and shared overlay (zen / fullscreen) state. */
export function useReaderSettings(options: ReaderSettingsOptions): ReaderSettings {
  const [stored, setStored] = useLocalStorage<StoredReaderSettings>(
    `${options.storageKeyPrefix}:settings`,
    DEFAULT_SETTINGS,
  );
  const settings = normalizeStoredSettings(stored);
  const [isDistractionFree, setIsDistractionFree] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(getActiveFullscreenElement()));
    };
    const events = [
      "fullscreenchange",
      "webkitfullscreenchange",
      "mozfullscreenchange",
      "MSFullscreenChange",
    ] as const;
    for (const name of events) {
      document.addEventListener(name, handleFullscreenChange);
    }
    return () => {
      for (const name of events) {
        document.removeEventListener(name, handleFullscreenChange);
      }
    };
  }, []);

  useEffect(() => {
    if (!isDistractionFree) {
      return;
    }
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isDistractionFree]);

  const update = (patch: Partial<StoredReaderSettings>) => {
    setStored((previous) => ({
      ...normalizeStoredSettings(previous),
      ...patch,
    }));
  };

  return {
    ...settings,
    isDistractionFree,
    isFullscreen,
    setIsDistractionFree,
    setIsFullscreen,
    handleWidthChange: (width) => update({ width }),
    handleFontSizeChange: (fontSize) => update({ fontSize }),
    handleToggleHighContrast: () => {
      setStored((previous) => {
        const current = normalizeStoredSettings(previous);
        return { ...current, isHighContrast: !current.isHighContrast };
      });
    },
    handleToggleInverted: () => {
      setStored((previous) => {
        const current = normalizeStoredSettings(previous);
        return { ...current, isInverted: !current.isInverted };
      });
    },
  };
}
