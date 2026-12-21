---
name: khulnasoft-react
description: Build accessible React interfaces with KhulnaSoftUI components, React Aria Components, and Tailwind CSS v4. Use for KhulnaSoftUI component discovery, implementation, styling, forms, overlays, data presentation, and component API guidance.
---

# KhulnaSoft React

Use KhulnaSoftUI components for React interfaces instead of recreating the design system with raw HTML and custom components.

## Before editing

1. Inspect the app framework, package manager, React version, Tailwind setup, and existing UI conventions.
2. Confirm whether `@khulnasoft/react` and `@khulnasoft/styles` are already installed or available in the workspace.
3. Discover available components and inspect the exact exported API before implementation:
   - Run `node skills/khulnasoft-react/scripts/list_components.mjs --json`.
   - Inspect the component implementation and stories under `packages/react/src/components/<component>/`.
   - Inspect the styles under `packages/styles/src/components/<component>/` or `packages/styles/components/<component>.css`.
4. Use the existing package versions and public exports. Do not edit generated `dist` output.

## Component discovery

List components:

```bash
node skills/khulnasoft-react/scripts/list_components.mjs
```

Get component styles:

```bash
node skills/khulnasoft-react/scripts/get_styles.mjs button
node skills/khulnasoft-react/scripts/get_styles.mjs card --json
```

Get theme CSS:

```bash
node skills/khulnasoft-react/scripts/get_theme.mjs default
node skills/khulnasoft-react/scripts/get_theme.mjs default --json
```

The scripts resolve local workspace packages first and can emit JSON for machine-readable inspection.

## Imports

Import public components from `@khulnasoft/react`:

```tsx
import {Button, Card, TextField} from "@khulnasoft/react"
```

Prefer named compound components when they match the component API:

```tsx
<Card variant="default">
  <Card.Header>
    <Card.Title>Project title</Card.Title>
    <Card.Description>Project description</Card.Description>
  </Card.Header>
  <Card.Content>
    <p>Project content</p>
  </Card.Content>
</Card>
```

Named exports are also supported where the package exposes them, such as `CardRoot`, `CardHeader`, `CardTitle`, `ButtonRoot`, and `TextField`. Prefer compound components for composability.

Do not assume props or slots. Inspect `ComponentProps`, source types, or Storybook stories for the installed package version.

## Styling

- Use Tailwind CSS v4 utilities and KhulnaSoftUI variant props.
- Use existing semantic colors, spacing, radius, typography, shadows, breakpoints, and theme tokens.
- Prefer component variants before custom classes.
- Use `className` for layout or limited composition adjustments, not to duplicate an existing variant.
- Preserve `data-slot` hooks and library style composition.
- Add responsive utilities for layouts that must adapt across screen sizes.
- Avoid hard-coded theme colors when a design-system token or variant exists.
- Keep custom CSS in the owning source location. Do not add global overrides when a component prop or utility solves the issue.
- Preserve hover, focus, active, loading, disabled, and selected states.

## Accessibility

- Use React Aria Components and KhulnaSoftUI primitives for keyboard and screen-reader behavior.
- Use real `<button>` behavior for actions and links for navigation.
- Use `Label`, `Description`, `FieldError`, and component-supported validation props for forms.
- Preserve focus management, focus trapping, roving focus, keyboard navigation, and overlay dismissal.
- Use concise accessible names. Add `aria-label` or `aria-labelledby` only when visible text is insufficient.
- Do not add custom `tabIndex`, keyboard handlers, or ARIA state when the library primitive already provides it.
- Never communicate state by color alone.
- Keep touch targets usable and controls large enough for pointer and keyboard interaction.

## React and TypeScript

- Use TypeScript and preserve strict types.
- Avoid `any`; use existing library props and types instead.
- Use controlled props for stateful components when the surrounding app is controlled.
- Support library-provided default-value and controlled APIs.
- Use `useState`, `useReducer`, or existing app state management; avoid unnecessary effects.
- Add `"use client"` only for components that use hooks or browser APIs.
- Do not add a provider wrapper unless the implementation or external state system actually requires it.
- Split components when separation improves reuse or readability, not solely by file size.
- Handle loading, empty, error, disabled, and success states when relevant.

## Forms

Prefer `Form`, `TextField`, `TextArea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `NumberField`, `DateField`, `DatePicker`, and `TimeField`.

- Associate labels and descriptions with controls.
- Render field errors through `FieldError` or the component's supported error API.
- Define submit behavior, pending state, and validation state.
- Prevent duplicate submissions and preserve native form semantics.
- Use controlled values or library-supported state props consistently.

## Interactive composition

Use the appropriate primitive for the interaction:

- `Dialog`, `Modal`, `Popover`, `Tooltip`, `Drawer`, or `Sheet` for overlays.
- `Menu`, `ListBox`, or `Select` for selection and commands.
- `Tabs` for alternate views in one context.
- `Table` for structured tabular data.
- `Accordion` or `Disclosure` for progressive disclosure.
- `Toast` for concise asynchronous feedback.

Keep trigger and content structure with the same library API and do not replace focus or dismissal behavior with ad hoc DOM state.

## Implementation workflow

1. Inspect nearby source and stories to match established conventions.
2. Discover and inspect the exact component API.
3. Implement the smallest complete behavior.
4. Add only necessary state, validation, loading, empty, and error handling.
5. Run focused validation:
   - React lint: `pnpm --filter @khulnasoft/react lint`
   - React typecheck: `pnpm --filter @khulnasoft/react typecheck`
   - Relevant React tests: `pnpm --filter @khulnasoft/react test`
   - Browser behavior: `pnpm --filter @khulnasoft/react test:browser`
6. For broader shared changes, run relevant workspace lint, typecheck, test, and build commands.

## Review checklist

- Imports use public package exports.
- Props match the installed component types.
- Compound components use the supported parent and child structure.
- Layout is responsive and theme-aware.
- Keyboard, focus, labels, and validation remain intact.
- Loading and error states are explicit when applicable.
- No generated files or unrelated changes were modified.
