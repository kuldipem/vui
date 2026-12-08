# `@vedhaslabs/ui`

[![npm version](https://img.shields.io/npm/v/@vedhaslabs/ui?logo=npm&logoColor=white)](https://www.npmjs.com/package/@vedhaslabs/ui)
[![Storybook](https://img.shields.io/badge/Storybook-vedhaslabs--ui.netlify.app-FF4785?logo=storybook&logoColor=white)](https://vedhaslabs-ui.netlify.app)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)

Theme-aware React UI primitives and section layouts built on shadcn/Radix. ESM-only. Targets **React 19**, **Tailwind CSS v4**, and Vite/Astro apps.

> **Next.js App Router support is planned.** It is not supported yet. The published bundle does not preserve `"use client"` directives, so don't import this package from a Next.js App Router project. Vite and Astro React islands work today.

Storybook (theme toolbar: `pipaliya`, `developer`, `conservation`, plus light/dark): https://vedhaslabs-ui.netlify.app

## Install

```bash
pnpm add @vedhaslabs/ui @vedhaslabs/hooks
# peer: react, react-dom, tailwindcss ^4
```

```bash
npm install @vedhaslabs/ui @vedhaslabs/hooks
```

## Quick start

### 1. CSS (required)

In your app stylesheet:

```css
@import "tailwindcss";
@import "@vedhaslabs/ui/globals.css";
/* or: @import "@vedhaslabs/ui/themes.css"; */
```

`globals.css` pulls in all three OKLCH themes plus reduced-motion defaults. `portfolio.css` is a deprecated alias of `themes.css`.

### 2. Theme + mode on `<html>`

```html
<html data-theme="pipaliya" data-mode="light">
```

| `data-theme`   | Notes                   |
| -------------- | ----------------------- |
| `pipaliya`     | Default sage minimalism |
| `developer`    | Neo-grotesque craft     |
| `conservation` | Editorial nature        |

Light/dark: set `data-mode="light|dark"` and toggle the `.dark` class for Tailwind dark variant compatibility. Use `<ThemeSwitcher />` / `<ModeToggle />` from this package when you want built-in controls.

### 3. Components

```tsx
import { Button, PageHeroSection } from "@vedhaslabs/ui";

export const Hero = () => (
  <PageHeroSection title="Hello" description="Open-source UI for VedhasLabs.">
    <Button variant="default">Get started</Button>
  </PageHeroSection>
);
```

Full theming rules and token vocabulary: [DESIGN.md](../../DESIGN.md) in the monorepo.

## CSS subpath exports

| Import                            | Purpose                          |
| --------------------------------- | -------------------------------- |
| `@vedhaslabs/ui/globals.css`      | Themes + reduced-motion defaults |
| `@vedhaslabs/ui/themes.css`       | Tokens + all themes              |
| `@vedhaslabs/ui/tokens.css`       | Tailwind `@theme` bridge         |
| `@vedhaslabs/ui/developer.css`    | Single theme                     |
| `@vedhaslabs/ui/conservation.css` | Single theme                     |
| `@vedhaslabs/ui/pipaliya.css`     | Single theme                     |
| `@vedhaslabs/ui/portfolio.css`    | Alias → `themes.css`             |

## Peer dependencies

- `react` / `react-dom` `^19`
- `tailwindcss` `^4`
- Runtime dependency: `@vedhaslabs/hooks` (clipboard, escape, scroll, localStorage helpers used by ShareBar, reader shell, copy button)

Production components that use Iconify material-symbols are **compiled into `dist/`** via `unplugin-icons` at pack time. Consumers do **not** need `unplugin-icons` or `@iconify-json/material-symbols` installed. Storybook / local source still uses those as package `devDependencies`.

## Monorepo development

Workspace consumers resolve TypeScript source via package `exports` (no build required for app hot reload). Published npm tarballs use `dist/` for JS and ship CSS from `src/`.

```bash
pnpm --filter @vedhaslabs/ui build
pnpm --filter @vedhaslabs/ui test
pnpm --filter @vedhaslabs/ui verify-pack
pnpm --filter @vedhaslabs/ui storybook
pnpm --filter @vedhaslabs/ui build-storybook
```

### Storybook on Netlify

Config is the repo-root [`netlify.toml`](../../netlify.toml). Netlify reads it when the site's base directory is the repository root. Leave the package directory unset.

| Setting           | Value                                                                            |
| ----------------- | -------------------------------------------------------------------------------- |
| Repository        | `kuldipem/VL`                                                                    |
| Site name         | `vedhaslabs-ui` (URL https://vedhaslabs-ui.netlify.app)                          |
| Base directory    | repository root (`.` in `netlify.toml`)                                          |
| Package directory | unset                                                                            |
| Build command     | `pnpm install --frozen-lockfile && pnpm --filter @vedhaslabs/ui build-storybook` |
| Publish directory | `packages/ui/storybook-static`                                                   |
| Node              | 22 (`NODE_VERSION`)                                                              |
| pnpm              | 12.21.0 (`PNPM_VERSION`, same as root `packageManager`)                          |

A build is skipped when `packages/ui`, `packages/hooks`, the lockfile, the workspace catalog, the root `package.json`, and `netlify.toml` are unchanged since the last successful deploy. `build-storybook` writes to `packages/ui/storybook-static`.

### Adding a shadcn component (maintainers)

From this package directory:

```bash
pnpm dlx shadcn@latest add <component>
```

Export new public components from `src/index.ts`.

## License

MIT — see [LICENSE](./LICENSE).
