# `<radio-pills>`

Single-select group of compact pill-shaped options — for many short,
same-shaped choices (a basemap style, a unit toggle). For a handful of
choices where a description matters, use `radio-cards` instead. Wraps
native radio inputs for keyboard/a11y and fires `change` rather than
relying on form submission.

The selected pill's border/radio dot read `--ui-button-accent` (a solid
stand-in, since `border-color`/`accent-color` can't render a gradient),
and its background reads the shared `--ui-button-secondary-surface-muted`
plus `--ui-button-highlight`, so a gradient theme tints it consistently
with `button-group`/`pagination-nav`'s equivalents.

## Install

```js
import "@f-ewald/components/radio-pills.js";
```

## Usage

```html
<radio-pills></radio-pills>
<script type="module">
  const el = document.querySelector("radio-pills");
  el.options = [
    { value: "light", label: "Light" },
    { value: "streets", label: "Streets" },
  ];
  el.value = "light";
  el.addEventListener("change", (e) => console.log(e.detail.value));
</script>
```

## Attributes / properties

| Property | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `options` | _(JS property only)_ | `RadioPillOption[]` | `[]` | Options to render, one pill each. |
| `value` | `value` | `string` | `""` | Currently selected value. |
| `disabled` | `disabled` | `boolean` | `false` | Disables every native radio in the group. |
| `label` | `label` | `string` | `""` | Accessible group name; sets `role="radiogroup"` and `aria-label` when non-empty. |

## Events

| Event | Description |
| --- | --- |
| `change` | A pill was selected; detail: { value }. |

## Slots

_None._

## CSS custom properties

| Custom property |
| --- |
| `--ui-border` |
| `--ui-border-width` |
| `--ui-button-accent` |
| `--ui-button-highlight` |
| `--ui-button-secondary-surface-muted` |
| `--ui-focus-ring` |
| `--ui-font` |
| `--ui-font-size-sm` |
| `--ui-line-height-tight` |
| `--ui-primary` |
| `--ui-radius-pill` |
| `--ui-surface` |
| `--ui-surface-muted` |
| `--ui-text` |
