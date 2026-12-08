# `@vedhaslabs/ui`

Theme-aware React UI primitives and section layouts built on shadcn/Radix. ESM-only. Targets **React 19**, **Tailwind CSS v4**, and Vite/Astro apps.

> Next.js App Router (`"use client"` preservation in the published bundle) is a follow-up; prefer Vite or Astro islands for now.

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
pnpm --filter @vedhaslabs/ui storybook
```

### Adding a shadcn component (maintainers)

From this package directory:

```bash
pnpm dlx shadcn@latest add <component>
```

Export new public components from `src/index.ts`.

## License

MIT — see [LICENSE](./LICENSE).
