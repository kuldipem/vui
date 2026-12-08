import { cva } from "class-variance-authority";
import { cn } from "cn";
import { XIcon } from "lucide-react";

import { sanitizeHref } from "@vedhaslabs/hooks";

import type { VariantProps } from "class-variance-authority";
import type * as React from "react";

const tagVariants = cva(
  "inline-flex w-fit max-w-full items-center gap-1 rounded-md border font-mono transition-colors",
  {
    variants: {
      variant: {
        default: "border-border bg-muted text-foreground",
        brand: "border-primary/30 bg-primary/10 text-primary",
        outline: "border-border bg-transparent text-foreground",
        accent: "border-primary/30 bg-primary/10 text-primary",
      },
      size: {
        sm: "px-1.5 py-0.5 text-[10px]",
        md: "px-2 py-1 text-xs",
        lg: "px-2.5 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type TagVariant = NonNullable<VariantProps<typeof tagVariants>["variant"]>;
export type TagSize = NonNullable<VariantProps<typeof tagVariants>["size"]>;

export type TagProps = Omit<React.HTMLAttributes<HTMLElement>, "prefix"> &
  VariantProps<typeof tagVariants> & {
    label?: React.ReactNode;
    tag?: string;
    href?: string;
    target?: React.HTMLAttributeAnchorTarget;
    rel?: string;
    count?: number;
    isActive?: boolean;
    withHash?: boolean;
    prefix?: React.ReactNode;
    onDismiss?: () => void;
  };

function TagContent({
  content,
  count,
  withHash,
  prefix,
  onDismiss,
}: {
  content: React.ReactNode;
  count?: number;
  withHash?: boolean;
  prefix?: React.ReactNode;
  onDismiss?: () => void;
}) {
  return (
    <>
      {prefix ?? (withHash ? <span aria-hidden="true">#</span> : null)}
      <span className="truncate">{content}</span>
      {count === undefined ? null : (
        <span className="text-muted-foreground tabular-nums" data-slot="tag-count">
          {count}
        </span>
      )}
      {onDismiss ? (
        <button
          type="button"
          data-slot="tag-dismiss"
          className="cursor-pointer rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          aria-label="Dismiss tag"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onDismiss();
          }}
        >
          <XIcon className="size-3" aria-hidden="true" />
        </button>
      ) : null}
    </>
  );
}

function Tag({
  className,
  variant = "default",
  size = "md",
  label,
  tag,
  href,
  target,
  rel,
  count,
  isActive = false,
  withHash = false,
  prefix,
  onDismiss,
  children,
  ...props
}: TagProps) {
  const safeHref = sanitizeHref(href);
  const content = label ?? tag ?? children;
  const classes = cn(
    tagVariants({ variant, size }),
    isActive && "border-primary bg-primary/15 text-primary",
    safeHref &&
      "cursor-pointer hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
    className,
  );

  if (safeHref && onDismiss) {
    return (
      <span
        data-slot="tag"
        data-variant={variant}
        data-active={isActive ? "true" : undefined}
        className={classes}
        {...props}
      >
        <a
          href={safeHref}
          target={target}
          rel={rel}
          className="inline-flex min-w-0 items-center gap-1 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <TagContent content={content} count={count} withHash={withHash} prefix={prefix} />
        </a>
        <TagContent content={null} onDismiss={onDismiss} />
      </span>
    );
  }

  if (safeHref) {
    return (
      <a
        data-slot="tag"
        data-variant={variant}
        data-active={isActive ? "true" : undefined}
        href={safeHref}
        target={target}
        rel={rel}
        className={classes}
        {...props}
      >
        <TagContent
          content={content}
          count={count}
          withHash={withHash}
          prefix={prefix}
          onDismiss={onDismiss}
        />
      </a>
    );
  }

  return (
    <span
      data-slot="tag"
      data-variant={variant}
      data-active={isActive ? "true" : undefined}
      className={classes}
      {...props}
    >
      <TagContent
        content={content}
        count={count}
        withHash={withHash}
        prefix={prefix}
        onDismiss={onDismiss}
      />
    </span>
  );
}

export { Tag, tagVariants };
