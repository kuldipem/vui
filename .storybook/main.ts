import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";
import type { StorybookConfig } from "@storybook/react-vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    {
      name: "addon-storybook-sync",
      options: {
        port: Number(process.env.WEBSTORM_ADDON_STORYBOOK_SYNC_PORT) || undefined,
      },
    },
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  viteFinal: async (viteConfig) => {
    const alias = viteConfig.resolve?.alias;
    const uiSrc = path.resolve(__dirname, "../src");
    // Storybook bundles workspace source. `dist/` is gitignored, and Rolldown
    // does not resolve the hooks `import` export condition on a clean install.
    // The longer subpath alias must be listed first so it is not prefix-matched
    // by `@vedhaslabs/hooks`.
    const hooksSrc = path.resolve(__dirname, "../../hooks/src");
    const hooksAliases = {
      "@vedhaslabs/hooks/react": path.join(hooksSrc, "react/index.ts"),
      "@vedhaslabs/hooks": path.join(hooksSrc, "index.ts"),
    };

    const baseAliases = Array.isArray(alias)
      ? alias
      : alias && typeof alias === "object"
        ? Object.entries(alias).map(([find, replacement]) => ({ find, replacement }))
        : [];

    viteConfig.resolve = viteConfig.resolve || {};
    viteConfig.resolve.alias = [
      { find: "@vedhaslabs/hooks/react", replacement: hooksAliases["@vedhaslabs/hooks/react"] },
      { find: "@vedhaslabs/hooks", replacement: hooksAliases["@vedhaslabs/hooks"] },
      ...baseAliases,
      { find: "@", replacement: uiSrc },
    ];

    const repoRoot = path.resolve(__dirname, "../../..");
    viteConfig.server = viteConfig.server || {};
    const allow = new Set(viteConfig.server.fs?.allow ?? []);
    allow.add(repoRoot);
    viteConfig.server.fs = { ...viteConfig.server.fs, allow: [...allow] };

    viteConfig.plugins = viteConfig.plugins || [];
    viteConfig.plugins.push(
      tailwindcss(),
      Icons({
        compiler: "jsx",
        jsx: "react",
      }),
    );
    return viteConfig;
  },
  storySorts: [
    {
      order: [
        "Theming",
        "UI",
        ["Actions", "Forms", "Data Display", "Feedback", "Navigation", "Overlays", "Layout"],
        "Sections",
        [
          "PageContainer",
          "PageSection",
          "PageSectionWithTitle",
          "PageHeroSection",
          "PageCtaSection",
          "PageQuoteSection",
          "Accessories",
        ],
        "Patterns",
        ["Cards", "Grids & Layouts", "Interactive"],
        "Reader",
        ["ReaderShell", "ReaderToolbar", "ExecutiveSummaryCard"],
      ],
    },
  ],
};

export default config;
