import path from "node:path";

import Icons from "unplugin-icons/vite";
import IconsRolldown from "unplugin-icons/rolldown";
import { defineConfig } from "vite-plus";

const iconsOptions = {
  compiler: "jsx" as const,
  jsx: "react" as const,
};

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  test: {
    environment: "jsdom",
  },
  pack: {
    entry: {
      index: "src/index.ts",
    },
    dts: true,
    format: ["esm"],
    platform: "neutral",
    // vp pack uses Rolldown/tsdown and does not inherit top-level Vite plugins.
    // Inline ~icons/* at build time so published dist has no unresolved imports.
    plugins: [IconsRolldown(iconsOptions)],
  },
  plugins: [Icons(iconsOptions)],
});
