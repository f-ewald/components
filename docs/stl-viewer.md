# `<stl-viewer>`

A small, dependency-free 3D preview of an STL model (binary or ASCII),
flat-shaded in one color with WebGL (no 3D library). It fetches `src` only when set, so
put it inside something opened on demand (e.g. a `modal-dialog`) rather than
in every row of a list. Drag, or focus it and use the arrow keys, to rotate.
The model is centered and scaled to fit, Z up, seen from slightly above.

Set the color with `--stl-viewer-color` (default `--ui-primary`). The host
defaults to `20rem` tall and fills its container's width; size it with CSS.

The whole file is downloaded before anything shows, so big files take a while.

## Install

```js
import "@f-ewald/components/stl-viewer.js";
```

## Usage

```html
<!-- Fetches only when src is set: open it on demand, e.g. in a modal-dialog -->
<stl-viewer src="/files/bracket.stl" label="Bracket" style="height: 16rem"></stl-viewer>
```

## Attributes / properties

| Property | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `src` | `src` | `string` | `""` | URL of the STL file. Fetched with same-origin credentials whenever it changes. |
| `label` | `label` | `string` | `"3D model preview"` | Accessible name of the preview. |

## Events

| Event | Description |
| --- | --- |
| `stl-load` | The model parsed and drew; `detail.triangles` is its triangle count. |
| `stl-error` | Loading or parsing failed; `detail.message` says why. |

## Slots

_None._

## CSS custom properties

| Custom property |
| --- |
| `--ui-focus-ring` |
| `--ui-font-size-sm` |
| `--ui-primary` |
| `--ui-radius-sm` |
| `--ui-text-muted` |
