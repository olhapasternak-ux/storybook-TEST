# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Angular **21+** application (currently Angular 22, CLI 22.0.6) styled with **Tailwind CSS v4**. This is a **standalone prototype repository** — a sandbox for building and documenting UI components and design-system states. It is **not React and does not use SCSS**.

**Relationship to production:** This repo is **not connected to the production Xilo codebase**. The only link between this prototype and production is **through Figma** — never through shared code, imports, or packages. Do not assume production components, tokens, or utilities exist here, and do not try to wire this repo into production code.

## Node.js version

Use **Node.js LTS v24**, managed via **nvm + `.nvmrc`** (pinned to `24`). `package.json` `engines` requires `^24.15.0` and `.npmrc` sets `engine-strict=true`, so `npm install` **fails** on an unsupported version (e.g. v25). Run `nvm use` in the project root before installing or running anything.

## Commands

```bash
npm start            # ng serve — dev server at http://localhost:4200
npm run build        # ng build — production build into dist/
npm run watch        # dev build in watch mode
npm test             # ng test — Vitest test runner
npm run storybook    # Storybook dev server at http://localhost:6006
npm run build-storybook  # static Storybook into storybook-static/
```

Single test / focused run: use Vitest filters via the Angular test builder, e.g. `ng test --include='src/app/some.spec.ts'`, or narrow with `describe.only` / `it.only` inside the spec.

Scaffolding: `ng generate component <name>` (see "Component workflow" below before creating anything new).

## Architecture

Standalone-component Angular app (no NgModules):

- **`src/main.ts`** bootstraps `App` with `appConfig`.
- **`src/app/app.config.ts`** — root providers: `provideRouter(routes)` and global error listeners. Add app-wide providers here.
- **`src/app/app.routes.ts`** — route table (currently empty). Routing **is enabled**; register new routed views here.
- **`src/app/app.ts`** — root standalone component; imports `RouterOutlet`. Components use signals (e.g. `title = signal(...)`).
- Build system: `@angular/build:application` (esbuild/Vite). Global styles come from `src/styles.css` only (see `angular.json`).

## Styling & design tokens (Tailwind v4)

- All styling is done with **Tailwind utility classes** in templates. Avoid component-level CSS and never introduce SCSS.
- Tailwind v4 is wired via **`.postcssrc.json`** (`@tailwindcss/postcss` plugin) and `@import "tailwindcss";` in `src/styles.css`.
- **Design tokens live in an `@theme { … }` block in `src/styles.css`** (Tailwind v4 format) — this is the single source of truth for colors, spacing, typography, etc. Define/extend tokens there; do **not** create a `tailwind.config.js`-based token setup.

### Conventions

- **Spacing is expressed as `gap`, not `margin`.** When translating spacing values (from Figma or elsewhere), design layouts around fl/grid `gap-*` utilities rather than `margin-*`.
- Component styling flows from `@theme` tokens — reference token-backed utilities instead of hardcoded values.
- **No component ships its own `.css` file, ever** — not even for "just one weird property." Every component in this repo was hand-converted off component CSS in July 2026 specifically because this rule existed but wasn't enforced; don't reintroduce it.

### Tailwind-conversion pitfalls (learned the hard way)

- **Never let a static "default" class and a conditionally-toggled class fight over the same CSS property** (e.g. a base `bg-transparent` plus `[class.bg-action-transparent]="current()"`). Two *plain* (non-variant) Tailwind utilities targeting the same property don't reliably resolve in the order you'd expect — the "wrong" one can silently win, with no error. Fix: branch in a `computed()` in the `.ts` and return one full, mutually-exclusive class string per state, or bind both sides of the condition explicitly (`[class.a]="cond" [class.not-a]="!cond"`).
- **Real native pseudo-classes are safe to stack as variants** — `disabled:`, `checked:`, `focus-visible:` etc. on an actual `<button disabled>`/`<input type="checkbox">` resolve correctly via real CSS specificity regardless of class order. A persistent Angular prop on a plain `<div>` (`selected`, `current`, `error`) is *not* a real pseudo-class — treat it like the point above, not like a variant.
- **Sibling/ancestor/descendant state** → reach for Tailwind's `peer`/`peer-*` (sibling reacts to sibling, e.g. a custom checkbox's visual box reacting to the real `<input>`), `group`/`group-*` (descendant reacts to an ancestor, e.g. a badge reacting to its parent button's `:focus-visible`), and `has-*` (element reacts to its own descendant). Don't reach for custom-property hacks unless none of these fit.
- **A custom Angular component tag used inline (e.g. `<app-spinner>`) has no default `display`** — browsers treat unknown/custom elements as `inline`, so its content is subject to `vertical-align: baseline` quirks (extra space left for descenders) even though the *inner* markup looks centered. Add `inline-flex`/`flex` explicitly on the tag at each usage site.
- **Don't blindly copy Figma's literal size-variant labels into a prop's type.** Check they're consistent with how every *other* sized component in this system names its tiers (`small`/`medium`/`default`, or `sm`/`md`, or `S`/`M`) before locking in a Figma-only name like `inline` for what's really just the smallest tier.

## Component workflow

**Before creating a new component, check whether something similar already exists in the project** (search `src/` and the design-system skill). Reuse or extend existing components rather than duplicating.

**Figma → per-state colors — never guess.** `get_variable_defs` on a whole variant set returns the *set* of tokens used, not which token binds to which state. Do not infer per-state mapping from that list or from token names — get tokens per-variant (each state's node id; note this MCP reads the desktop *selection*, not the passed nodeId). Before declaring done, diff every rendered state against the Figma reference screenshot; if a per-state value can't be confirmed, ask before writing code. (A radio's disabled fill was once wrongly set to the focus-ring color #a9b3fe instead of grey #d6d8db this way.)

**Icons must be the real Figma SVG, 1:1 — never a CSS-drawn approximation.** Every icon glyph (info, close/×, chevrons, status glyphs, etc.) has to come from the actual vector Figma exports for that node, with paths copied unchanged — not a hand-built placeholder shape (a bordered square, a CSS circle+dot, two rotated `::before`/`::after` lines) standing in for it. `get_design_context`'s generated code often renders a swapped icon instance as a generic placeholder square instead of the real glyph (a recurring extraction gap — hit on Chip's dismiss icon, InputControl's clear icon, and InputLabel's info icon); when that happens, don't take the exported code at face value — pull the actual asset (`get_screenshot` to see the true glyph, then fetch the icon's own asset URL from `get_design_context`/`get_screenshot` output, which resolves to real inline SVG markup) and inline that SVG's exact `<path>` data with `stroke="currentColor"`/`fill="currentColor"` so it still follows token-based color. Treat any existing icon in this codebase that is still a CSS placeholder as a bug to fix, not an accepted shortcut.

## Storybook

Storybook 10 (`@storybook/angular-vite`, Vite-based) documents components; it is the source of truth for states Figma prototypes can't show (empty, error, loading, edge cases). Setup notes that are easy to get wrong:

- **Shared styles:** `.storybook/preview.ts` imports `../src/styles.css`, so Storybook renders with the exact same Tailwind v4 + `@theme` tokens as the app — components look identical.
- **`@source` is required:** `src/styles.css` declares `@source "./**/*.{html,ts}"`. Without it, Tailwind's auto content-detection finds no templates under the Storybook Vite build (this is not a git repo), so utility classes silently fail to generate even though `@theme` `:root` vars still load. Changing `@source`/`@theme` needs a Storybook **restart** (not just HMR).
- **Stories are excluded from the app build:** `tsconfig.app.json` excludes `src/**/*.stories.ts`; otherwise `ng build` type-checks them and fails on Storybook imports.
- **Install caveat:** `.npmrc` sets `legacy-peer-deps=true` because Storybook 10's peer range targets TS ^5.9 while Angular 22 pins TS 6.0 (compatible in practice). Run installs/Storybook under Node 24 (`nvm use`).

This repo carries a project skill at `.claude/skills/dobzha-storybook-ds/` (Storybook design system: setup, story templates, Figma→token pipeline, Figma MCP, developer guidelines). Consult it for design-system, component-documentation, and Figma-to-code work — Storybook is intended as the source of truth for component states Figma prototypes can't show (empty, error, loading, edge cases).
