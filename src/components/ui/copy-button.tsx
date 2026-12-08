"use client";

import { useCopyToClipboard } from "@vedhaslabs/hooks/react";
import { CheckIcon, CopyIcon } from "lucide-react";
import type * as React from "react";

import { Button } from "./button";

export type CopyButtonProps = Omit<React.ComponentProps<typeof Button>, "children" | "onClick"> & {
  value: string;
  copyKey?: string;
  label?: string;
  copiedLabel?: string;
  durationMs?: number;
  onCopied?: (ok: boolean) => void;
};

function CopyButton({
  value,
  copyKey,
  label = "Copy",
  copiedLabel = "Copied",
  durationMs,
  onCopied,
  variant = "outline",
  size = "sm",
  className,
  disabled,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard({ durationMs });

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      disabled={disabled}
      aria-label={copied ? copiedLabel : label}
      onClick={async () => {
        const ok = await copy(value, copyKey);
        onCopied?.(ok);
      }}
      {...props}
    >
      {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      <span>{copied ? copiedLabel : label}</span>
    </Button>
  );
}

export { CopyButton };
