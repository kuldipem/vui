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

    viteConfig.resolve = viteConfig.resolve || {};
    if (Array.isArray(alias)) {
      viteConfig.resolve.alias = [...alias, { find: "@", replacement: uiSrc }];
    } else {
      const baseAlias = alias && typeof alias === "object" ? alias : {};
      viteConfig.resolve.alias = Object.assign({}, baseAlias, {
        "@": uiSrc,
      });
    }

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
};

export default config;
