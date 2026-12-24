# AGENTS.md

Instructions for AI agents working with the KhulnaSoft UI.

## Repository overview

- This is a pnpm and Turborepo monorepo for the KhulnaSoft UI design system.
- `packages/react` contains the React component library.
- `packages/styles` contains the Tailwind CSS 4 styles, themes, variants, and utilities.
- `packages/storybook` contains the local component workbench.
- `packages/testing` contains shared Vitest and browser test configuration/helpers.
- `packages/standard` contains shared repository lint and code-style configuration.
- `packages/native` contains the React Native component library (`khulnasoft-native`, built with react-native-builder-bob).
- `packages/cli` contains the `@khulnasoft/design-cli` command-line tool (bundled with tsup; sources use `@helpers/*` and `src/*` path aliases that tsup resolves via `tsconfig.json`).
- `packages/codemod` contains the `@khulnasoft/codemod` migration CLI; it currently shares `packages/cli` internals through the same `@helpers/*`/`src/*` aliases (known coupling to extract into an explicit shared internal package).
- `apps/docs` contains the documentation site (`@khulnasoft/docs`): Next.js 16 + Fumadocs, locales `en`/`bn` under `src/app/[lang]`, MDX content in `content/docs/<locale>/react`, live demos in `src/demos/<locale>` with a registry at `src/demos/<locale>/index.ts`, and machine-readable endpoints (`/llms.txt`, `/llms-full.txt`, `/llms-components.txt`, `.mdx` variants).

## Setup and package commands

- Use Node.js 24 or 26 and pnpm 12 as declared in `package.json`.
- Install dependencies with `pnpm install`.
- Use pnpm filtering for package-specific work:
  - `pnpm --filter @khulnasoft/react <script>`
  - `pnpm --filter @khulnasoft/styles <script>`
  - `pnpm --filter @khulnasoft/storybook <script>`
  - `pnpm --filter @khulnasoft/docs <script>`
- Use root scripts for workspace-wide tasks:
  - `pnpm lint`
  - `pnpm typecheck`
  - `pnpm test`
  - `pnpm format` / `pnpm format:check`
  - `pnpm build`
  - `pnpm dev:docs` / `pnpm build:docs` / `pnpm start:docs` (documentation site)
  - `pnpm lint:docs` / `pnpm typecheck:docs`

## Editing conventions

- Match the surrounding TypeScript, React, CSS, and naming conventions.
- Use 2-space indentation, semicolonless style, and existing import ordering.
- Preserve package export boundaries and update both implementation and public types/exports when a public API changes.
- Keep React components accessible and preserve React Aria integration patterns.
- Keep styles package changes in the corresponding `src`, `base`, `components`, `themes`, `utilities`, or `variants` source location rather than editing generated `dist` output.
- Do not commit generated build directories, caches, coverage reports, or local environment files.
- Use workspace dependencies (`workspace:*`) for internal package references.

## Validation

Choose the smallest relevant check, then broaden it if shared code or public APIs may be affected:

- React change: `pnpm --filter @khulnasoft/react lint`, `pnpm --filter @khulnasoft/react typecheck`, and relevant Vitest tests.
- Styles-only change: `pnpm --filter @khulnasoft/styles lint`, `pnpm --filter @khulnasoft/styles typecheck`, and `pnpm --filter @khulnasoft/styles build` when build output is relevant.
- Storybook change: `pnpm --filter @khulnasoft/storybook lint` and `pnpm --filter @khulnasoft/storybook typecheck`.
- Shared or cross-package change: run the relevant filtered lint/typecheck/test/build commands and, when practical, `pnpm lint`, `pnpm typecheck`, and `pnpm test`.
- `pnpm test` runs workspace package tests through Turbo (`turbo test --filter './packages/**'`). Use package-level test commands when iterating on a single package.
- Run `pnpm format:check` to verify formatting; use `pnpm format` only when you intend to rewrite files with Prettier.

## Tests

- Vitest unit/component tests live in or beside the React package.
- Browser tests use the Playwright-backed Vitest configuration; run `pnpm test:browser` only when browser behavior is relevant.
- Add focused tests for behavior changes and regressions. Do not write tests that only restate implementation details.
- Preserve accessibility expectations and test user-visible behavior when practical.

## Git hygiene

- Inspect `git --no-pager status --short` before and after edits.
- Review `git --no-pager diff --stat` and `git --no-pager diff` before completing a change.
- Avoid unrelated changes and do not modify or remove existing user changes.
