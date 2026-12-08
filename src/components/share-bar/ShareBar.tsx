"use client";

import { useCopyToClipboard } from "@vedhaslabs/hooks/react";
import { Check, Copy, FileText, Link2, Share2 } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

import { Button } from "../ui/button";

export type ShareBarPlatform = "x" | "linkedin" | "whatsapp" | "reddit";

export interface ShareBarLabels {
  readonly share?: string;
  readonly shareX?: string;
  readonly shareLinkedin?: string;
  readonly shareWhatsapp?: string;
  readonly shareReddit?: string;
  readonly copyLink?: string;
  readonly copiedLink?: string;
  readonly copyMarkdown?: string;
  readonly copiedMarkdown?: string;
  readonly copyText?: string;
  readonly copiedText?: string;
}

export interface ShareBarProps {
  readonly url: string;
  readonly title: string;
  readonly description?: string;
  readonly authorName?: string;
  readonly date?: string;
  readonly labels?: ShareBarLabels;
  readonly platforms?: readonly ShareBarPlatform[];
  readonly showCopyLink?: boolean;
  readonly showCopyMarkdown?: boolean;
  readonly showCopyText?: boolean;
  readonly className?: string;
}

type CopiedKind = "link" | "markdown" | "text";

const DEFAULT_LABELS: Required<ShareBarLabels> = {
  share: "Share",
  shareX: "Share on X",
  shareLinkedin: "Share on LinkedIn",
  shareWhatsapp: "Share on WhatsApp",
  shareReddit: "Share on Reddit",
  copyLink: "Copy link",
  copiedLink: "Copied",
  copyMarkdown: "Copy Markdown",
  copiedMarkdown: "Copied MD",
  copyText: "Copy text",
  copiedText: "Copied text",
};

const DEFAULT_PLATFORMS: readonly ShareBarPlatform[] = ["x", "linkedin", "whatsapp", "reddit"];

interface PlatformConfig {
  readonly label: string;
  readonly brandClass: string;
  readonly getAriaLabel: (labels: Required<ShareBarLabels>) => string;
  readonly getHref: (title: string, url: string) => string;
  readonly icon: React.JSX.Element;
}

const PLATFORM_CONFIG: Record<ShareBarPlatform, PlatformConfig> = {
  x: {
    label: "X",
    brandClass: "border-white/15 bg-[#000000] text-white hover:bg-[#1a1a1a] hover:text-white",
    getAriaLabel: (l) => l.shareX,
    getHref: (title, url) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    icon: (
      <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  linkedin: {
    label: "LinkedIn",
    brandClass: "border-[#0A66C2] bg-[#0A66C2] text-white hover:bg-[#0958a8] hover:text-white",
    getAriaLabel: (l) => l.shareLinkedin,
    getHref: (_title, url) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    icon: (
      <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-3.52 0c0 .97.79 1.76 1.76 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
      </svg>
    ),
  },
  whatsapp: {
    label: "WhatsApp",
    brandClass: "border-[#128C7E] bg-[#128C7E] text-white hover:bg-[#0e7367] hover:text-white",
    getAriaLabel: (l) => l.shareWhatsapp,
    getHref: (title, url) => `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`,
    icon: (
      <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.81 13.99c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.13.65-.08.17-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z" />
      </svg>
    ),
  },
  reddit: {
    label: "Reddit",
    brandClass: "border-[#FF4500] bg-[#FF4500] text-white hover:bg-[#e03d00] hover:text-white",
    getAriaLabel: (l) => l.shareReddit,
    getHref: (title, url) =>
      `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    icon: (
      <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m5.85 11.42a1.75 1.75 0 0 1-.46 1.18c.04.22.06.45.06.68 0 2.58-2.66 4.68-5.95 4.68s-5.95-2.1-5.95-4.68c0-.21.02-.43.05-.64a1.75 1.75 0 0 1-.61-1.32 1.76 1.76 0 0 1 2.97-1.27 7.13 7.13 0 0 1 3.74-1.18l.79-3.69a.36.36 0 0 1 .43-.28l2.58.55a1.25 1.25 0 1 1-.16.71l-2.25-.48-.7 3.31a7.07 7.07 0 0 1 3.68 1.17 1.75 1.75 0 0 1 2.98 1.27M9.25 13.75a1 1 0 1 0 1 1 1 1 0 0 0-1-1m5.5 0a1 1 0 1 0 1 1 1 1 0 0 0-1-1m-5.12 3.34a3.9 3.9 0 0 0 4.74 0 .35.35 0 1 0-.42-.56 3.22 3.22 0 0 1-3.9 0 .35.35 0 0 0-.42.56" />
      </svg>
    ),
  },
};

/**
 * Reusable social share and clipboard snippet bar with fixed-width brand-colored
 * social buttons and outline utility copy buttons.
 */
export const ShareBar = ({
  url,
  title,
  description,
  authorName,
  date,
  labels,
  platforms = DEFAULT_PLATFORMS,
  showCopyLink = true,
  showCopyMarkdown = true,
  showCopyText = true,
  className,
}: ShareBarProps): React.JSX.Element => {
  const { copiedKey, copy } = useCopyToClipboard<CopiedKind>({ durationMs: 2000 });
  const mergedLabels: Required<ShareBarLabels> = { ...DEFAULT_LABELS, ...labels };
  const [failedKey, setFailedKey] = React.useState<string | null>(null);
  const failedTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (failedTimerRef.current) {
        clearTimeout(failedTimerRef.current);
      }
    },
    [],
  );

  const markdownSnippet = `[${title}](${url})${description ? ` — ${description}` : ""}`;
  const byLine = authorName
    ? `By ${authorName}${date ? ` (${date})` : ""}\n`
    : date
      ? `${date}\n`
      : "";
  const creditSnippet = `${title}\n${byLine}${url}`;

  const copyActions = [
    showCopyLink
      ? {
          kind: "link" as const,
          value: url,
          label: mergedLabels.copyLink,
          copiedLabel: mergedLabels.copiedLink,
          Icon: Link2,
        }
      : null,
    showCopyMarkdown
      ? {
          kind: "markdown" as const,
          value: markdownSnippet,
          label: mergedLabels.copyMarkdown,
          copiedLabel: mergedLabels.copiedMarkdown,
          Icon: Copy,
        }
      : null,
    showCopyText
      ? {
          kind: "text" as const,
          value: creditSnippet,
          label: mergedLabels.copyText,
          copiedLabel: mergedLabels.copiedText,
          Icon: FileText,
        }
      : null,
  ].filter((action): action is NonNullable<typeof action> => action !== null);

  return (
    <div
      data-slot="share-bar"
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-2 font-mono text-xs font-bold tracking-wider text-muted-foreground uppercase">
        <Share2 className="size-4 text-primary" aria-hidden="true" />
        <span>{mergedLabels.share}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {platforms.map((platform) => {
          const config = PLATFORM_CONFIG[platform];
          if (!config) {
            return null;
          }
          return (
            <Button
              key={platform}
              size="sm"
              className={cn(
                "w-28 cursor-pointer justify-center rounded-full border",
                config.brandClass,
              )}
              asChild
            >
              <a
                href={config.getHref(title, url)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={config.getAriaLabel(mergedLabels)}
              >
                {config.icon}
                <span>{config.label}</span>
              </a>
            </Button>
          );
        })}

        {copyActions.map(({ kind, value, label, copiedLabel, Icon }) => {
          const isCopied = copiedKey === kind;
          const isFailed = failedKey === kind;
          const buttonText = isCopied ? copiedLabel : isFailed ? "Copy failed" : label;
          return (
            <Button
              key={kind}
              type="button"
              variant="outline"
              size="sm"
              className="cursor-pointer rounded-full"
              onClick={async () => {
                setFailedKey(null);
                const ok = await copy(value, kind);
                if (!ok) {
                  setFailedKey(kind);
                  if (failedTimerRef.current) {
                    clearTimeout(failedTimerRef.current);
                  }
                  failedTimerRef.current = setTimeout(() => {
                    setFailedKey(null);
                  }, 2000);
                }
              }}
            >
              {isCopied ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <Icon className="size-3.5" aria-hidden="true" />
              )}
              <span>{buttonText}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};
