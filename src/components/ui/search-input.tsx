"use client";

import { cn } from "cn";
import { SearchIcon, XIcon } from "lucide-react";
import * as React from "react";

import { Input } from "./input";

export type SearchInputProps = Omit<React.ComponentProps<"input">, "type"> & {
  onClear?: () => void;
  clearLabel?: string;
};

function SearchInput({
  className,
  value,
  defaultValue,
  onChange,
  onClear,
  clearLabel = "Clear search",
  disabled,
  ...props
}: SearchInputProps) {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
    defaultValue === undefined ? "" : String(defaultValue),
  );
  const inputRef = React.useRef<HTMLInputElement>(null);

  const resolvedValue = isControlled ? String(value) : uncontrolledValue;
  const hasValue = resolvedValue.length > 0;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setUncontrolledValue(event.target.value);
    }
    onChange?.(event);
  };

  const handleClear = () => {
    const input = inputRef.current;
    if (!isControlled) {
      setUncontrolledValue("");
    }
    onClear?.();

    if (input && (!isControlled || (!onClear && onChange))) {
      const descriptor = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      );
      if (descriptor?.set) {
        // oxlint-disable-next-line typescript/unbound-method
        Reflect.apply(descriptor.set, input, [""]);
      } else {
        input.value = "";
      }
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    input?.focus();
  };

  return (
    <div data-slot="search-input" className={cn("relative w-full", className)}>
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        ref={inputRef}
        type="search"
        value={isControlled ? value : uncontrolledValue}
        disabled={disabled}
        onChange={handleChange}
        className="pr-9 pl-9 [&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
      {hasValue && !disabled ? (
        <button
          type="button"
          data-slot="search-input-clear"
          className="absolute top-1/2 right-2 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          aria-label={clearLabel}
          onClick={(event) => {
            event.preventDefault();
            handleClear();
          }}
        >
          <XIcon className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export { SearchInput };
