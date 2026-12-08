import { cva } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

import type { VariantProps } from "class-variance-authority";

export const placeholderImageVariants = cva("block size-full select-none", {
  variants: {
    variant: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-foreground",
      subtle: "text-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const placeholderBackgroundVariants = cva("", {
  variants: {
    variant: {
      default: "fill-muted/40",
      muted: "fill-muted",
      primary: "fill-primary/10",
      subtle: "fill-background",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type PlaceholderImagePattern = "grid" | "dots" | "diagonal" | "none";

export type PlaceholderImageProps = Omit<React.ComponentProps<"svg">, "children"> &
  VariantProps<typeof placeholderImageVariants> & {
    /** Primary text rendered inside the SVG placeholder image. */
    readonly text: string;
    /** Optional secondary caption rendered below the primary text. */
    readonly subtext?: string;
    /** Optional uppercase label rendered above the primary text. */
    readonly eyebrow?: string;
    /** Background SVG pattern style. */
    readonly pattern?: PlaceholderImagePattern;
    /** Optional SVG background color fill (CSS color or token, e.g. `var(--card)`). */
    readonly backgroundColor?: string;
    /** Whether to render the inner vector border frame. */
    readonly border?: boolean;
    /** Coordinate-space width for the SVG viewBox. */
    readonly width?: number;
    /** Coordinate-space height for the SVG viewBox. */
    readonly height?: number;
    /** Marks the SVG as purely decorative (`aria-hidden="true"`). */
    readonly decorative?: boolean;
  };

const truncateLine = (value: string, maxChars: number): string => {
  if (value.length <= maxChars) {
    return value;
  }
  return `${value.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
};

const wrapSvgText = (value: string, maxCharsPerLine: number, maxLines: number): string[] => {
  const words = value.trim().split(/\s+/u).filter(Boolean);
  if (words.length === 0) {
    return [];
  }

  const lines: string[] = [];
  let currentLine = "";

  for (let index = 0; index < words.length; index += 1) {
    const word = words[index];
    const candidate = currentLine ? `${currentLine} ${word}` : word;

    if (candidate.length <= maxCharsPerLine) {
      currentLine = candidate;
      continue;
    }

    if (currentLine) {
      lines.push(currentLine);
      if (lines.length === maxLines) {
        const remaining = [word, ...words.slice(index + 1)].join(" ");
        lines[maxLines - 1] = truncateLine(`${lines[maxLines - 1]} ${remaining}`, maxCharsPerLine);
        return lines;
      }
      currentLine = word.length > maxCharsPerLine ? truncateLine(word, maxCharsPerLine) : word;
    } else {
      lines.push(truncateLine(word, maxCharsPerLine));
      if (lines.length === maxLines) {
        return lines;
      }
      currentLine = "";
    }
  }

  if (currentLine && lines.length < maxLines) {
    lines.push(currentLine);
  }

  return lines;
};

/** Theme-aware SVG placeholder image that renders customizable text within a vector frame. */
// oxlint-disable-next-line complexity
export const PlaceholderImage = ({
  text,
  subtext,
  eyebrow,
  variant = "default",
  pattern = "grid",
  backgroundColor,
  border = true,
  width = 800,
  height = 500,
  decorative = false,
  className,
  "aria-label": ariaLabel,
  ...props
}: PlaceholderImageProps): React.JSX.Element => {
  const rawId = React.useId();
  const patternId = `placeholder-pattern-${rawId.replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;

  const maxCharsPerLine = Math.max(16, Math.floor((width * 0.78) / 17));
  const lines = wrapSvgText(text, maxCharsPerLine, 3);
  const lineHeight = 36;
  const blockHeight = lines.length * lineHeight;

  const centerX = width / 2;
  const centerY = height / 2;
  const firstLineY = centerY - blockHeight / 2 + lineHeight * 0.72;
  const eyebrowY = firstLineY - 34;
  const subtextY = firstLineY + (lines.length - 1) * lineHeight + 34;
  const accessibleLabel = ariaLabel ?? text;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      data-slot="placeholder-image"
      data-variant={variant}
      data-pattern={pattern}
      data-border={border ? "true" : "false"}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : accessibleLabel}
      className={cn(placeholderImageVariants({ variant }), className)}
      {...props}
    >
      {decorative ? null : <title>{accessibleLabel}</title>}

      {pattern === "none" ? null : (
        <defs>
          {pattern === "grid" ? (
            <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            </pattern>
          ) : null}
          {pattern === "dots" ? (
            <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="12" r="1.5" fill="currentColor" fillOpacity="0.14" />
            </pattern>
          ) : null}
          {pattern === "diagonal" ? (
            <pattern
              id={patternId}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="20"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1.5"
              />
            </pattern>
          ) : null}
        </defs>
      )}

      <rect
        data-slot="placeholder-image-background"
        width={width}
        height={height}
        fill={backgroundColor}
        className={backgroundColor ? undefined : placeholderBackgroundVariants({ variant })}
      />

      {pattern === "none" ? null : (
        <rect width={width} height={height} fill={`url(#${patternId})`} />
      )}

      {border ? (
        <rect
          data-slot="placeholder-image-border"
          x="20"
          y="20"
          width={Math.max(0, width - 40)}
          height={Math.max(0, height - 40)}
          rx="12"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
      ) : null}

      {eyebrow ? (
        <text
          x={centerX}
          y={eyebrowY}
          textAnchor="middle"
          fill="currentColor"
          fillOpacity="0.65"
          fontSize="13"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          {truncateLine(eyebrow.trim(), Math.max(20, Math.floor((width * 0.78) / 9)))}
        </text>
      ) : null}

      {lines.length > 0 ? (
        <text
          x={centerX}
          y={firstLineY}
          textAnchor="middle"
          fill="currentColor"
          fontSize="28"
          fontWeight="700"
          letterSpacing="-0.4"
          className="font-sans"
        >
          {lines.map((line, index) => (
            <tspan key={`${index}-${line}`} x={centerX} dy={index === 0 ? 0 : lineHeight}>
              {line}
            </tspan>
          ))}
        </text>
      ) : null}

      {subtext ? (
        <text
          x={centerX}
          y={subtextY}
          textAnchor="middle"
          fill="currentColor"
          fillOpacity="0.65"
          fontSize="15"
          fontWeight="500"
          className="font-mono"
        >
          {truncateLine(subtext.trim(), Math.max(24, Math.floor((width * 0.78) / 10)))}
        </text>
      ) : null}
    </svg>
  );
};
