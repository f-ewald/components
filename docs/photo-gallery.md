# `<photo-gallery>`

Responsive, accessible image carousel composed from declarative
`gallery-item` children.

The image viewport keeps a fixed `aspect-ratio`, and the caption row is
reserved for every slide whenever any slide has a caption, so the carousel's
total height stays constant as it cycles — it never shifts the page below it.

## Install

```js
import "@f-ewald/components/photo-gallery.js";
```

## Usage

```html
<photo-gallery delay="5000" show-counter show-indicators>
  <gallery-item
    src="/photos/coast.jpg"
    alt="Rocky California coastline"
    caption="California coast"
  >
    <gallery-item-variant
      media="(max-width: 640px)"
      srcset="/photos/coast-portrait.jpg"
    ></gallery-item-variant>
  </gallery-item>
  <gallery-item src="/photos/bridge.jpg" alt="Golden Gate Bridge"></gallery-item>
</photo-gallery>
<script type="module">
  document.querySelector("photo-gallery").addEventListener("slide-change", (event) => {
    console.log(event.detail.currentIndex);
  });
</script>
```

## Attributes / properties

| Property | Attribute | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `currentIndex` | `current-index` | `number` | `0` | Zero-based active image index. |
| `delay` | `delay` | `number` | `0` | Autoplay interval in milliseconds. Set to zero to disable autoplay. |
| `showControls` | `show-controls` | `boolean` | `true` | Whether previous and next buttons are shown. |
| `showCounter` | `show-counter` | `boolean` | `false` | Whether a current/total counter is shown. |
| `showIndicators` | `show-indicators` | `boolean` | `false` | Whether clickable slide indicators are shown. |
| `showAutoplayControl` | `show-autoplay-control` | `boolean` | `true` | Whether autoplay includes a built-in pause/play control. |
| `paused` | `paused` | `boolean` | `false` | Whether autoplay is explicitly paused. |
| `aspectRatio` | `aspect-ratio` | `string` | `"16 / 9"` | CSS aspect ratio used by the image viewport. |
| `objectFit` | `object-fit` | `PhotoGalleryObjectFit` | `"cover"` | How images fit within the stable viewport. |
| `label` | `label` | `string` | `"Photo gallery"` | Accessible label for the gallery region (`aria-label`). |
| `previousLabel` | `previous-label` | `string` | `"Previous image"` | Accessible label for the previous-image button. |
| `nextLabel` | `next-label` | `string` | `"Next image"` | Accessible label for the next-image button. |
| `indicatorsLabel` | `indicators-label` | `string` | `"Choose image"` | Accessible label for the slide indicator group. |
| `indicatorLabel` | `indicator-label` | `string` | `"Show image {index} of {total}"` | Accessible label template for each indicator button (`{index}` and `{total}`). |
| `pauseLabel` | `pause-label` | `string` | `"Pause slideshow"` | Accessible label for the autoplay button when playing. |
| `resumeLabel` | `resume-label` | `string` | `"Resume slideshow"` | Accessible label for the autoplay button when paused. |
| `playText` | `play-text` | `string` | `"Play"` | Visible text for the autoplay button when paused. |
| `pauseText` | `pause-text` | `string` | `"Pause"` | Visible text for the autoplay button when playing. |

## Events

| Event | Description |
| --- | --- |
| `slide-change` | The active image changed. |

## Slots

| Slot | Description |
| --- | --- |
| `(default)` | Declarative `gallery-item` elements rendered as slides. |

## CSS custom properties

| Custom property |
| --- |
| `--ui-border` |
| `--ui-border-width` |
| `--ui-focus-ring` |
| `--ui-font` |
| `--ui-font-size` |
| `--ui-font-size-sm` |
| `--ui-line-height-normal` |
| `--ui-line-height-tight` |
| `--ui-overlay` |
| `--ui-overlay-text` |
| `--ui-primary` |
| `--ui-radius` |
| `--ui-radius-pill` |
| `--ui-radius-sm` |
| `--ui-surface` |
| `--ui-surface-muted` |
| `--ui-text` |
| `--ui-text-muted` |
