import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { sanitizeHref } from "@vedhaslabs/hooks";

import type { ButtonVariantProps } from "@/components/ui/button";
import type React from "react";

export type ActionButtonProps = ButtonVariantProps & {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ElementType;
  iconPosition?: "left" | "right";
  external?: boolean;
  className?: string;
};

const ActionButton = ({
  label,
  href,
  onClick,
  variant,
  size,
  icon: Icon,
  iconPosition = "left",
  external = false,
  className,
}: ActionButtonProps) => {
  const iconNode = Icon ? <Icon className="size-4" aria-hidden="true" /> : null;
  const safeHref = sanitizeHref(href);

  if (safeHref) {
    return (
      <Button asChild variant={variant} size={size} className={cn("cursor-pointer", className)}>
        <a
          href={safeHref}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={onClick}
        >
          {iconPosition === "left" ? iconNode : null}
          <span>{label}</span>
          {iconPosition === "right" ? iconNode : null}
        </a>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={cn("cursor-pointer", className)}
      onClick={onClick}
    >
      {iconPosition === "left" ? iconNode : null}
      <span>{label}</span>
      {iconPosition === "right" ? iconNode : null}
    </Button>
  );
};

export { ActionButton };
