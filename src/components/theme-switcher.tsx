import { Moon, Sun } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ModeType = "light" | "dark";

const readModeFromRoot = (root: HTMLElement): ModeType => {
  const isDark = root.classList.contains("dark") || root.dataset.mode === "dark";
  return isDark ? "dark" : "light";
};

const applyModeToRoot = (root: HTMLElement, mode: ModeType) => {
  root.dataset.mode = mode;
  root.classList.toggle("dark", mode === "dark");
};

export interface ModeToggleProps extends Omit<React.ComponentProps<typeof Button>, "children"> {
  className?: string;
  showLabel?: boolean;
}

export const ModeToggle = ({
  className,
  showLabel = false,
  variant = "outline",
  size,
  ...props
}: ModeToggleProps) => {
  const [mode, setMode] = React.useState<ModeType>("light");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setMounted(true);
    setMode(readModeFromRoot(document.documentElement));

    const syncFromRoot = () => {
      setMode(readModeFromRoot(document.documentElement));
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "vl-mode" && (event.newValue === "light" || event.newValue === "dark")) {
        applyModeToRoot(document.documentElement, event.newValue);
        setMode(event.newValue);
      }
    };

    window.addEventListener("vl-mode-change", syncFromRoot);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("vl-mode-change", syncFromRoot);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleModeToggle = () => {
    const nextMode: ModeType = mode === "dark" ? "light" : "dark";
    setMode(nextMode);
    if (typeof window !== "undefined") {
      applyModeToRoot(document.documentElement, nextMode);
      try {
        localStorage.setItem("vl-mode", nextMode);
        window.dispatchEvent(new CustomEvent("vl-mode-change", { detail: { mode: nextMode } }));
      } catch {
        // Ignore localStorage quota errors
      }
    }
  };

  const isDark = mounted && mode === "dark";
  const resolvedSize = size ?? (showLabel ? "sm" : "icon-sm");
  const switchLabel = mounted
    ? `Switch to ${isDark ? "light" : "dark"} mode`
    : "Toggle light or dark mode";

  return (
    <Button
      type="button"
      variant={variant}
      size={resolvedSize}
      onClick={handleModeToggle}
      aria-label={switchLabel}
      title={switchLabel}
      className={cn("cursor-pointer", className)}
      {...props}
    >
      {isDark ? (
        <Sun
          className="size-3.5 text-primary transition-transform duration-200"
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="size-3.5 text-foreground transition-transform duration-200"
          aria-hidden="true"
        />
      )}
      {showLabel ? <span>{mounted ? (isDark ? "Dark" : "Light") : "Mode"}</span> : null}
    </Button>
  );
};

export const ThemeSwitcher = ModeToggle;
export const ThemeToggle = ModeToggle;
export type ThemeSwitcherProps = ModeToggleProps;
