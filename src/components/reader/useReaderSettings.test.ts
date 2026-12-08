// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vite-plus/test";
import { useReaderSettings } from "./useReaderSettings";

describe("useReaderSettings", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("defaults to full width and base font", () => {
    const { result } = renderHook(() => useReaderSettings({ storageKeyPrefix: "vl-test" }));
    expect(result.current.width).toBe("full");
    expect(result.current.fontSize).toBe("base");
    expect(result.current.isHighContrast).toBe(false);
    expect(result.current.isInverted).toBe(false);
  });

  it("persists width and font changes", () => {
    const { result } = renderHook(() => useReaderSettings({ storageKeyPrefix: "vl-test" }));

    act(() => {
      result.current.handleWidthChange("narrow");
      result.current.handleFontSizeChange("lg");
    });

    expect(result.current.width).toBe("narrow");
    expect(result.current.fontSize).toBe("lg");

    const { result: next } = renderHook(() => useReaderSettings({ storageKeyPrefix: "vl-test" }));
    expect(next.current.width).toBe("narrow");
    expect(next.current.fontSize).toBe("lg");
  });
});
