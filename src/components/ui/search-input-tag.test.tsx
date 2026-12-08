// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { SearchInput } from "./search-input";
import { Tag } from "./tag";

describe("SearchInput", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows clear button and clears uncontrolled input", () => {
    const onChange = vi.fn();
    render(<SearchInput name="q" defaultValue="birds" onChange={onChange} />);

    const input = screen.getByRole("searchbox") as HTMLInputElement;
    expect(input.value).toBe("birds");

    const clearBtn = screen.getByRole("button", { name: "Clear search" });
    fireEvent.click(clearBtn);

    expect(input.value).toBe("");
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
    expect(onChange).toHaveBeenCalled();
    const lastEvent = onChange.mock.calls.at(-1)?.[0] as React.ChangeEvent<HTMLInputElement>;
    expect(lastEvent.target.name).toBe("q");
    expect(lastEvent.target.value).toBe("");
  });
});

describe("Tag", () => {
  afterEach(() => {
    cleanup();
  });

  it("forwards props to link tags and keeps dismiss button as a sibling of <a>", () => {
    const onDismiss = vi.fn();
    render(
      <Tag href="/species" id="species-tag" aria-label="Species" onDismiss={onDismiss}>
        Birds
      </Tag>,
    );

    const link = screen.getByRole("link", { name: "Birds" });
    expect(link.getAttribute("href")).toBe("/species");

    const dismiss = screen.getByRole("button", { name: "Dismiss tag" });
    expect(link.contains(dismiss)).toBe(false);
    fireEvent.click(dismiss);
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});
