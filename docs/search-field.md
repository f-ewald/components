# `<search-field>`

Inline search box for filtering content already on the page as the user
types: a native `<input type="search">` with a leading magnifying glass and
a trailing clear button. Unlike `autocomplete-input` it has no dropdown, no
minimum length and no debounce — every keystroke fires `input`, so a
consumer can re-filter a local list immediately.

Clearing (the ✕ button or `Escape`) empties the field, fires `input` with
an empty value, and keeps focus in the field.

## Install

```js
import "@f-ewald/components/search-field.js";
```

## Usage

```html
<search-field placeholder="Filter fruit…" label="Filter fruit"></search-field>
<script type="module">
  document.querySelector("search-field").addEventListener("input", (e) => {
    render(items.filter((item) => item.includes(e.detail.value.toLowerCase())));
  });
</script>
```

## Attributes / properties

| Property | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `value` | `string` | `""` | Current query text. |
| `placeholder` | `placeholder` | `string` | `"Search…"` | Placeholder text shown when empty. |
| `label` | `label` | `string` | `"Search"` | Accessible name for the input (there is no visible label). |
| `clearLabel` | `clear-label` | `string` | `"Clear search"` | Accessible name for the clear button. |
| `size` | `size` | `"md" | "lg"` | `"md"` | `lg` for a prominent, page-level search (3rem tall, larger text); `md` (default) matches other form fields. |

## Events

| Event | Description |
| --- | --- |
| `input` | Fires on every keystroke and on clear; detail: { value: string }. |

## Slots

_None._

## CSS custom properties

| Custom property |
| --- |
| `--ui-border` |
| `--ui-border-width` |
| `--ui-focus-ring` |
| `--ui-font` |
| `--ui-font-size` |
| `--ui-font-size-lg` |
| `--ui-line-height-tight` |
| `--ui-primary` |
| `--ui-radius` |
| `--ui-radius-sm` |
| `--ui-surface` |
| `--ui-surface-muted` |
| `--ui-text` |
| `--ui-text-muted` |
