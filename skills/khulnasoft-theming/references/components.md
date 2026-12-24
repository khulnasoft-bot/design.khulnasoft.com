# Component CSS Reference

How KhulnaSoft UI component stylesheets are organized and how to override them. Generated against `@khulnasoft/styles` 1.0.0 — regenerate for your version:

```bash
node scripts/list_component_classes.mjs                  # all 85 component stylesheets
node scripts/list_component_classes.mjs button           # blocks, modifiers, states, custom properties, tokens
node scripts/list_component_classes.mjs button --css     # plus the raw CSS
node scripts/list_component_classes.mjs button --json    # machine-readable
```

## BEM conventions

- **Block**: the component root — `.button`, `.card`, `.switch`.
- **Element**: a part — `.card__header`, `.switch__thumb` (elements can nest: `.a__b__c`).
- **Modifier**: a variant — `.button--primary`, `.button--lg`, `.card--transparent`.
- Element+modifier combos exist too (`.menu__item--danger`).

React components put these classes on the DOM for you; the `className` you pass is merged on top. On plain HTML you write them yourself (see [any-framework.md](any-framework.md)).

## States: style twice

Interactive components read **both** the pseudo-class and a data/ARIA attribute, because React Aria sets the attribute and browsers set the pseudo-class at different times:

```css
.button:hover,
.button[data-hovered="true"] { ... }

.button:active,
.button[data-pressed="true"] { ... }

.button:focus-visible:not([data-focused]),
.button[data-focus-visible="true"] { outline: ... }

.button:disabled,
.button[data-disabled="true"],
.button[aria-disabled="true"] { ... }
```

Copy the exact selector list from the component's stylesheet (`--css` flag) — some components deliberately use only one form.

## Component custom properties

Components paint from their own custom properties (`--button-bg`, `--switch-control-bg-checked`…), declared **on the component class**. Set them in `@layer components` on that class — never on `:root`:

```css
@layer components {
  .button--primary {
    --button-bg: var(--foreground);
    --button-bg-hover: color-mix(in oklab, var(--foreground) 88%, var(--background));
    --button-fg: var(--background);
  }
}
```

This keeps hover/pressed/focus/disabled working, because the base rules still do the state painting.

## `data-slot` hooks

Parts without a BEM class (arrows, backdrops, scroll shadows…) expose `data-slot` attributes. Target them as descendants: `.tooltip [data-slot='overlay-arrow'] { ... }`.

## Per-component inventory

| Component | Custom properties | Theme tokens read |
| --- | --- | --- |
| `accordion` | 0 | 15 |
| `alert-dialog` | 0 | 26 |
| `alert` | 0 | 9 |
| `autocomplete` | 3 | 33 |
| `avatar-group` | 12 | 3 |
| `avatar` | 2 | 12 |
| `badge` | 3 | 22 |
| `breadcrumbs` | 0 | 2 |
| `button-group` | 0 | 2 |
| `button` | 4 | 22 |
| `calendar-year-picker` | 0 | 15 |
| `calendar` | 0 | 15 |
| `card` | 0 | 7 |
| `checkbox-group` | 0 | 0 |
| `checkbox` | 1 | 21 |
| `chip` | 2 | 21 |
| `close-button` | 0 | 11 |
| `color-area` | 0 | 8 |
| `color-field` | 0 | 0 |
| `color-input-group` | 4 | 20 |
| `color-picker` | 0 | 10 |
| `color-slider` | 0 | 10 |
| `color-swatch-picker` | 0 | 9 |
| `color-swatch` | 0 | 2 |
| `combo-box` | 1 | 17 |
| `date-field` | 0 | 0 |
| `date-input-group` | 3 | 25 |
| `date-picker` | 0 | 12 |
| `date-range-picker` | 0 | 12 |
| `description` | 0 | 1 |
| `disclosure-group` | 0 | 0 |
| `disclosure` | 0 | 8 |
| `drawer` | 4 | 17 |
| `dropdown` | 0 | 15 |
| `empty-state` | 0 | 1 |
| `error-message` | 0 | 3 |
| `field-error` | 0 | 4 |
| `fieldset` | 0 | 1 |
| `header` | 0 | 1 |
| `input-group` | 4 | 21 |
| `input-otp` | 3 | 20 |
| `input` | 5 | 20 |
| `kbd` | 0 | 3 |
| `label` | 0 | 4 |
| `link` | 0 | 11 |
| `list-box-item` | 0 | 11 |
| `list-box-section` | 0 | 0 |
| `list-box` | 0 | 0 |
| `menu-item` | 0 | 11 |
| `menu-section` | 0 | 0 |
| `menu` | 0 | 0 |
| `meter` | 1 | 10 |
| `modal` | 0 | 17 |
| `number-field` | 4 | 22 |
| `pagination` | 4 | 12 |
| `popover` | 0 | 10 |
| `progress-bar` | 2 | 10 |
| `progress-circle` | 2 | 9 |
| `radio-group` | 2 | 3 |
| `radio` | 0 | 19 |
| `range-calendar` | 0 | 16 |
| `scroll-shadow` | 6 | 3 |
| `search-field` | 4 | 20 |
| `select` | 3 | 30 |
| `separator` | 0 | 4 |
| `sheet` | 0 | 16 |
| `skeleton` | 1 | 2 |
| `slider` | 0 | 13 |
| `spinner` | 0 | 4 |
| `surface` | 0 | 7 |
| `switch-group` | 0 | 0 |
| `switch` | 6 | 18 |
| `table` | 0 | 18 |
| `tabs` | 0 | 17 |
| `tag-group` | 0 | 0 |
| `tag` | 1 | 17 |
| `textarea` | 5 | 20 |
| `textfield` | 0 | 0 |
| `time-field` | 0 | 0 |
| `toast` | 10 | 22 |
| `toggle-button-group` | 0 | 2 |
| `toggle-button` | 8 | 14 |
| `toolbar` | 0 | 3 |
| `tooltip` | 0 | 8 |
| `typography` | 0 | 7 |

For the actual property names, defaults, state selectors, and `data-slot` hooks of one component, run `list_component_classes.mjs <name>` — do not guess them.
