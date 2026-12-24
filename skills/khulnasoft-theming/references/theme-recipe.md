# Theme Recipe

How to build a complete named theme — palette, light + dark variables, and component overrides — and how to restyle a theme you didn't write.

A theme is justified when tokens alone can't express the look: a different material (raised/pressed/outlined surfaces), a distinctive shape language, or per-component treatments that must stay consistent. For anything smaller, stay on the decision ladder in SKILL.md.

## 1. Folder anatomy

```
src/themes/<name>/
├── index.css            # imports only — order matters
├── variables.css        # the full palette, BOTH modes
└── components/
    ├── index.css        # @import list, shared primitives first
    └── <component>.css  # one file per overridden component
```

```css
/* themes/<name>/index.css */
@import "./variables.css" layer(theme);
@import "./components/index.css" layer(components);
```

```css
/* app/globals.css — AFTER @khulnasoft/styles */
@import "tailwindcss";
@import "@khulnasoft/styles";
@import "../themes/<name>/index.css";
```

## 2. Step-by-step

### Step 1 — Pick the material before the palette

Decide what surfaces *do*, not just what color they are: flat vs raised, bordered vs shadowed, how far things travel when pressed. Every "on" state (checked switch, selected day, slider fill, tab indicator) should share that material — a raised primary button next to a flat switch reads as two design systems.

### Step 2 — `variables.css`: the full palette, both modes

Declare every token the theme changes, on **both** mode selectors. Missing a token means the default leaks through — which is sometimes intended (status colors you keep), but decide per token, don't discover it later.

```css
.<name>-light,
[data-theme="<name>-light"] {
  color-scheme: light;

  /* Optional primitives — re-skin snow/eclipse for a warmer/cooler base */
  --snow: oklch(0.99 0.004 150);
  --eclipse: oklch(0.2 0.02 160);

  /* Your own theme tokens, read by your component files */
  --<name>-outline: 2px;

  /* Base + surfaces + overlays + neutrals + accent/status + fields +
     lines/focus + shape + elevation — the complete list is in
     references/tokens.md. Set them all for the theme's look. */
  --background: ...;
  --foreground: ...;
  --surface: ...;
  --accent: ...;
  --accent-foreground: ...;
  --radius: ...;
  --surface-shadow: ...;
  --overlay-shadow: ...;
  --field-shadow: ...;
}

.<name>-dark,
[data-theme="<name>-dark"] {
  color-scheme: dark;
  /* the same tokens, dark values */
}
```

Rules that keep themes sane:

- **`oklch()` for colors**, steady hue across the ramp, move lightness.
- **Shadow tokens are never `none`** — use `0 0 0 0 transparent`. Focus rings compose with `box-shadow`; `none` kills them.
- **`-foreground` pairs stay readable** (WCAG AA). Soft variants too.
- **Calculated tokens** (`--accent-hover`, `--accent-soft`…) recompute from your bases — only re-declare when a `color-mix` result needs tuning (see the arcade `--accent-soft-foreground` override).
- Text in `rem`, shape (`--radius`, `--spacing`) in `px` if the app has a text-size setting.

### Step 3 — Component overrides, scoped to the theme

Overrides live in `@layer components`, **scoped under the theme's selectors** — the stylesheet is loaded globally, so an unscoped `.button` rule would restyle the default theme too:

```css
:is(
  .<name>-light,
  .<name>-dark,
  [data-theme="<name>-light"],
  [data-theme="<name>-dark"]
) {
  .button { ... }
}
```

Inside the scope, prefer **component custom properties** over new CSS (see [components.md](components.md)):

```css
.button--primary {
  --button-bg: var(--accent);
  --button-bg-hover: var(--accent-hover);
  --button-bg-pressed: var(--accent-hover);
  --button-fg: var(--accent-foreground);
}
```

When you must write real rules:

- Style states **twice**: pseudo-class + data attribute, copied from the base file.
- Use shadow utilities in `@apply` (`@apply shadow-[…]`), not raw `box-shadow`, so focus rings still compose.
- Re-assert modifiers your block-level rule clobbers (`.card` gaining a border must re-assert `.card--transparent { @apply border-none; }`).
- Match the base selector's specificity — e.g. `.switch[aria-checked="true"] .switch__thumb` beats a plain `.switch__thumb` override, so repeat the full selector.
- End transitions with `@apply motion-reduce:transition-none;`.

### Step 4 — Activate on `<html>`

```html
<html data-theme="<name>-light">
```

A class of the same name works too (`<html class="<name>-light">`). Apply it on `<html>`, not `<body>` — overlays portal to `<body>` and calculated tokens recompute on the root. Switch modes by changing the attribute (`<name>-dark`).

### Step 5 — Verify

Run the checklist in SKILL.md in **both modes**: canvas/text, every button variant + states, fields, surfaces, overlays, soft colors, shared "on"-state material, reduced motion.

## 3. Worked example: Arcade

A complete tactile theme — chunky outlines, hard offset shadows, key-cap press. Two real files from the KhulnaSoft repo (`packages/storybook/.storybook/stories/themes/arcade/`); condensed here, read them in full there.

`variables.css` (abridged — both blocks follow the same shape):

```css
.arcade-light,
[data-theme='arcade-light'] {
  color-scheme: light;

  --snow: oklch(0.985 0.012 95);
  --eclipse: oklch(0.24 0.03 285);

  /* Theme tokens the component files read */
  --arcade-outline: 2px;
  --arcade-depth: 3px;
  --arcade-edge: var(--eclipse);

  --background: oklch(0.972 0.02 95);
  --foreground: var(--eclipse);
  --surface: oklch(0.995 0.008 95);
  --surface-foreground: var(--foreground);
  --surface-secondary: oklch(0.955 0.022 95);
  --surface-secondary-foreground: var(--foreground);
  --surface-tertiary: oklch(0.935 0.026 95);
  --surface-tertiary-foreground: var(--foreground);
  --overlay: oklch(0.995 0.008 95);
  --overlay-foreground: var(--foreground);
  --backdrop: oklch(0.24 0.03 285 / 0.45);

  --muted: oklch(0.5 0.03 285);
  --default: oklch(0.925 0.028 95);
  --default-foreground: var(--eclipse);
  --segment: var(--surface);
  --segment-foreground: var(--foreground);

  --accent: oklch(0.74 0.17 55);
  --accent-foreground: var(--eclipse);
  --success: oklch(0.78 0.17 150);
  --success-foreground: var(--eclipse);
  --warning: oklch(0.85 0.16 90);
  --warning-foreground: var(--eclipse);
  --danger: oklch(0.65 0.22 25);
  --danger-foreground: var(--snow);

  /* Calculated token re-declared: the default mix is too pale on cream */
  --accent-soft-foreground: color-mix(in oklab, var(--accent) 45%, var(--foreground) 55%);

  --field-background: var(--surface);
  --field-foreground: var(--foreground);
  --field-placeholder: var(--muted);
  --field-border: var(--arcade-edge);
  --field-border-width: var(--arcade-outline);
  --field-border-hover: var(--arcade-edge);
  --field-border-focus: var(--focus);

  --border: var(--arcade-edge);
  --separator: oklch(0.24 0.03 285 / 0.16);
  --focus: oklch(0.55 0.22 285);
  --link: var(--foreground);

  --radius: 0.75rem;
  --field-radius: 0.875rem;

  /* Elevation: hard offsets, never blurred. Real shadow values so focus
     rings can still compose with them. */
  --surface-shadow: 0 var(--arcade-depth) 0 0 var(--arcade-edge);
  --overlay-shadow:
    0 0 0 var(--arcade-outline) var(--arcade-edge),
    0 calc(var(--arcade-depth) * 2) 0 var(--arcade-outline) var(--arcade-edge);
  --field-shadow: 0 0 0 0 transparent;
}

.arcade-dark,
[data-theme='arcade-dark'] {
  color-scheme: dark;

  --snow: oklch(0.985 0.012 95);
  --eclipse: oklch(0.24 0.03 285);

  --arcade-outline: 2px;
  --arcade-depth: 3px;
  --arcade-edge: oklch(0.11 0.02 285);

  --background: oklch(0.2 0.03 285);
  --foreground: var(--snow);

  --surface: oklch(0.26 0.035 285);
  --surface-foreground: var(--foreground);
  --surface-secondary: oklch(0.3 0.035 285);
  --surface-secondary-foreground: var(--foreground);
  --surface-tertiary: oklch(0.34 0.035 285);
  --surface-tertiary-foreground: var(--foreground);

  --overlay: oklch(0.28 0.035 285);
  --overlay-foreground: var(--foreground);
  --backdrop: oklch(0.11 0.02 285 / 0.6);

  --muted: oklch(0.74 0.03 285);
  --default: oklch(0.33 0.04 285);
  --default-foreground: var(--snow);
  --segment: oklch(0.4 0.04 285);
  --segment-foreground: var(--foreground);

  --accent: oklch(0.8 0.16 60);
  --accent-foreground: var(--eclipse);
  --success: oklch(0.8 0.17 150);
  --success-foreground: var(--eclipse);
  --warning: oklch(0.86 0.15 90);
  --warning-foreground: var(--eclipse);
  --danger: oklch(0.66 0.21 25);
  --danger-foreground: var(--snow);

  --field-background: oklch(0.24 0.03 285);
  --field-foreground: var(--foreground);
  --field-placeholder: var(--muted);
  --field-border: var(--arcade-edge);
  --field-border-width: var(--arcade-outline);
  --field-border-hover: var(--arcade-edge);
  --field-border-focus: var(--focus);

  --border: var(--arcade-edge);
  --separator: oklch(0.985 0.012 95 / 0.14);
  --focus: oklch(0.82 0.13 285);
  --link: var(--foreground);

  --radius: 0.75rem;
  --field-radius: 0.875rem;

  --surface-shadow: 0 var(--arcade-depth) 0 0 var(--arcade-edge);
  --overlay-shadow:
    0 0 0 var(--arcade-outline) var(--arcade-edge),
    0 calc(var(--arcade-depth) * 2) 0 var(--arcade-outline) var(--arcade-edge);
  --field-shadow: 0 0 0 0 transparent;
}
```

`components/button.css` — the material in action:

```css
:is(.arcade-light, .arcade-dark, [data-theme='arcade-light'], [data-theme='arcade-dark']) {
  .button {
    /* Shadow utility (not raw box-shadow) so the focus ring still composes */
    @apply font-semibold shadow-[0_var(--arcade-depth)_0_0_var(--arcade-edge)];
    border: var(--arcade-outline) solid var(--border);

    transition:
      translate 80ms var(--ease-out),
      box-shadow 80ms var(--ease-out),
      background-color 100ms var(--ease-out);
    @apply motion-reduce:transition-none;

    /* Replace the default scale with key travel. Both selectors, always. */
    &:active,
    &[data-pressed='true'] {
      @apply shadow-[0_0_0_0_var(--arcade-edge)];
      transform: none;
      translate: 0 var(--arcade-depth);
    }
  }

  /* Ghost stays flat: no outline, no key cap, no travel */
  .button--ghost {
    @apply border-transparent shadow-none;

    &:active,
    &[data-pressed='true'] {
      @apply shadow-none;
      translate: none;
    }
  }
}
```

`components/switch.css` — the same material on a non-button "on" state. Note the specificity dance: the base file restyles the thumb under `.switch[aria-checked='true']`, so the override repeats that full selector:

```css
:is(.arcade-light, .arcade-dark, [data-theme='arcade-light'], [data-theme='arcade-dark']) {
  .switch__control {
    @apply shadow-[inset_0_0_0_var(--arcade-outline)_var(--border)];
  }

  .switch__thumb {
    background-color: var(--snow);
    box-shadow: 0 0 0 var(--arcade-outline) var(--border);

    .switch[aria-checked='true'] &,
    .switch[data-selected='true'] & {
      background-color: var(--snow);
      box-shadow: 0 0 0 var(--arcade-outline) var(--border);
    }
  }
}
```

The remaining arcade files apply the same outline to `card`, `chip`, and invert `tooltip` (ink background, `[data-slot='overlay-arrow']` for the arrow fill). The theme activates with `<html data-theme="arcade-light">`.

### The counter-example: Ledger

`packages/storybook/.storybook/stories/themes/ledger/` is the opposite pole — editorial, square, nearly token-only. Its entire look comes from `variables.css` (hairline `--surface-shadow: 0 0 0 1px`, `--radius: 0.125rem`, one green accent) plus **two** tiny component files that only adjust type (`button` → small caps, `chip` → mono uppercase). When your material is "restrained precision", you may not need component files at all — but you still write both light and dark variable blocks.

## 4. Material: one look for every "on" state

If filled buttons are raised, so are the checked switch, the slider fill, the selected calendar day, the tab indicator, the progress/meter fill. The selectors to cover (verify each in the installed CSS — `list_component_classes.mjs <name> --css`):

| State | Typical hooks |
| --- | --- |
| Pressed buttons | `.button:active`, `[data-pressed="true"]` |
| Checked controls | `[aria-checked="true"]`, `[data-selected="true"]` on switch/checkbox/radio/toggle |
| Selected options | `[data-selected="true"]` on tabs, list-box items, calendar cells |
| Fills | slider `__fill`, progress/meter fill parts, tag/chip selected variants |

Two techniques recur:

- **Outlines via shadow, not border** — `box-shadow`/shadow utilities don't shift layout and still compose with the focus ring (`.switch__control` inset outline above).
- **`data-slot` for parts without BEM classes** — overlay arrows, backdrops (`.tooltip [data-slot='overlay-arrow']`).

## 5. Restyling a theme you didn't write

Keep the preset's material, swap its palette:

1. Import the preset first, then your `brand.css` with `layer(theme)`, keyed on **the preset's** selectors (`.<preset>-light`, `[data-theme="<preset>-light"]`, and the dark pair).
2. Override the tokens the preset tints at your palette — e.g. point `--overlay: var(--surface)`, `--field-border: var(--border)` — instead of copying its component CSS.
3. Re-declare every mode-specific token the preset sets that should change; leave its calculated tokens alone unless a `color-mix` result needs tuning.
4. If the preset's component files hardcode colors, override those component custom properties in `@layer components` under the preset's scope — do not fork the files.

## 6. Checklist before shipping a theme

- [ ] `variables.css` declares every changed token in **both** mode blocks
- [ ] No `--*: none` on shadow tokens; every `-foreground` pair passes AA
- [ ] Every component override is scoped to the theme's selectors
- [ ] States styled twice (pseudo-class + data attribute), transitions end with `motion-reduce:transition-none`
- [ ] "On" states share the material (button, switch, checkbox, radio, toggle, tabs, slider, progress, calendar)
- [ ] `<html data-theme="<name>-light">` activates it; dark switches cleanly
- [ ] Light **and** dark pass the SKILL.md verification checklist
