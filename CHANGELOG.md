# @f-ewald/components

## Unreleased

- `dag-graph`, `data-table`, `slide-panel`, and `ui-button` (1.62.0): `<dag-graph>` adds optional node corner
  badges (`DagNodeBadge`), second-row `sublabel` and inline horizontal `meter` bars (`DagNodeMeter`),
  `uniform-width` and `max-node-width` layout options, a `<slot name="toolbar">` for custom graph controls,
  roving `tabindex` with arrow/`Home`/`End` node traversal, and forced-colors styles for badges, meters, and
  highlighted nodes; `<data-table>` adds `scope="col"` on headers and an optional `caption` property;
  `<slide-panel>` restores focus to the opening trigger when closed; `<ui-button>` forwards optional `expanded`
  and `haspopup` properties to its inner `<button>`.

- Accessibility improvements (1.61.0): `<range-slider>` now delegates focus (`delegatesFocus: true`) and forwards
  optional `label` (`aria-label`) and `value-text` (`aria-valuetext`) to its shadow `<input type="range">`;
  `<photo-gallery>` adds optional localization attributes (`label`, `previous-label`, `next-label`, `indicators-label`,
  `indicator-label`, `pause-label`, `resume-label`, `play-text`, `pause-text`) and omits `aria-current` on inactive
  indicators; `<radio-pills>` adds an optional `label` attribute that sets `role="radiogroup"` and `aria-label`.

- New `<stl-viewer>` (1.58.1): flat-shaded, drag- and arrow-key-rotatable preview of a binary or ASCII STL model,
  drawn with WebGL and no 3D dependency. Fetches `src` only when set (meant for on-demand previews), fires
  `stl-load`/`stl-error`, and is colored by `--stl-viewer-color`. `parseStl()` is exported too. New `iconPhoto`. `modal-dialog`'s docs
  now say its body is unpadded.

- `audio-player` (1.56.1): a failed load is no longer a dead end. The message now comes with a retry button and a
  link to the file, a new `src` clears it, and an `audio-error` event reports the `MediaError` code and message.
  A rejected `play()` is handled, an empty `src` is not shown as a failure, and on narrow screens the seek bar
  gets a row of its own.

- `dag-graph` & `dag-graph-3d` (1.56.0): added optional `color` and `tooltip` properties to `DagEdge` for per-edge
  stroke/arrowhead/label colors (overridden when `highlighted`) and custom hover tooltips.

- `dag-graph` & `dag-graph-3d` (1.55.0): added optional `muted` and `dashed` flags to `DagEdge` so secondary or
  non-critical edges can be drawn faded and/or dashed (matching `DagNode.muted` and `DagNodeKind.dashed`).

- New `<search-field>` (1.54.0): inline search box for filtering content already on the page — a native
  `<input type="search">` with a leading magnifying glass and a clear button. No dropdown, minimum length, or
  debounce: every keystroke fires `input` with `detail.value`; the clear button or `Escape` empties it and keeps
  focus. `size="lg"` renders a prominent 3rem page-level variant.

- Fixed component lifecycle edge cases (1.53.2): `fan-chart` now shows “No data” when a fixed x range contains no points;
  `percent-bar-chart`, `distribution-chart`, and `dag-graph` resume responsive measurement after being reattached;
  `form-field` restores native/delegated floating-label wiring after reattach; and `toast-notification` drops expired
  timers and resumes active ones when its host reconnects.
- New `<line-chart>` (1.53.0): multi-series line chart with linear, logarithmic, or time x axes, linear/log y axes,
  optional shaded bands per series, dashed series lines, horizontal/vertical/diagonal (`y = x`) reference lines,
  clickable points (`line-point-select`), a `selected-x` vertical highlight, an interactive isolate/toggle
  legend (`series-visibility-change`), hover/touch/arrow-key tooltips, and `interactive`/`tooltip` toggles
  (both default `true`, accepting `"false"` in HTML).
- New `<heatmap-chart>` (1.53.0): interactive row × column matrix chart with built-in sequential and diverging color ramps
  (`heat`, `blue`, `green`, `plasma`, `diverging`) or a custom `colorScale`, automatic contrast-checked value
  labels, missing (`null`) cells, a gradient legend, sticky row headings with an optional `meta` column,
  selectable columns and cells (`heatmap-column-select`, `heatmap-cell-select`), floating tooltips, arrow-key
  grid navigation, and `interactive`/`tooltip` toggles (default `true`).
- New `<scatter-chart>` (1.53.0): interactive 2D scatter plot with grouped colors and an isolate/toggle legend,
  diagonal (`y = x`) and axis reference lines, `equal-axes` scaling, ringed clickable `linked` points
  (`scatter-point-select`), smooth keyed position transitions across updates (disabled under
  `prefers-reduced-motion`), floating tooltips, touch pinning, keyboard navigation, and `interactive`/`tooltip`
  toggles (default `true`).
- `fan-chart` (1.53.0): added `interactive` and `tooltip` properties (default `true`, accepting `"false"` in HTML) to
  disable legend toggling and hover/keyboard tooltips independently.
- `fan-chart` (1.53.0): a more flexible x axis. `x-type="linear"` or `"log"` plots against numbers instead of dates (age,
  years invested, a share, …) — every `date` field (points, events, `now`) then takes a number, and the
  `FanX`/`FanXType` types are exported. `xFormat` formats the x ticks, tooltip, legend, and summary on any axis;
  `x-label` adds an axis title; `xDomain` pins the range and rescales the y axis to the points in view; and
  `x-reverse` runs the axis right to left (the arrow keys still move visually). Time axes now show the day in the
  tooltip for data finer than monthly, events appear in the tooltip of their nearest point, and narrow log ranges
  keep readable ticks. `fan-table` accepts the same `x-type` and `xFormat` (numeric axes list every point), and
  `summarizePaths()` takes numeric x positions too.
- New `<fan-table>` (1.52.0): the tabular companion to `fan-chart`, taking the same `series`, `percentiles`, `goal`, and
  `events`. One row per year (`interval="year"`, default), month, or date, and one column per `visible` series,
  grouped into observed and projected sections around `now` (`observed-label`, `projected-label`). Projected cells
  show the median, the outer percentile range, and the share of runs reaching the goal; events are named under
  their row. Values are whole `currency` units in `locale` (default en-US, USD), or compact with `compact`;
  `valueFormat` overrides both. The header and date column stay pinned while it scrolls
  (`--fan-table-max-height`).
- New `<fan-chart>` (1.52.0): a multi-series time-series chart for forecasts such as Monte Carlo savings projections.
  Each series draws its observed history as a solid line and its projection as percentile bands around a
  dashed median (`percentiles`, default 10/25/50/75/90), starting from the last observed value at a "today"
  divider (`now`, `now-label`). Optional extras: a `goal` line (the tooltip shows the share of runs reaching
  it), labelled `events` markers, and per-series `samples` drawn as thin individual runs. The legend shows each
  series' final value under its name; clicking an entry shows only that series and clicking it again shows
  all, while Ctrl/Cmd-click or a long press toggles one (`visible`, `series-visibility-change`). The y axis
  rescales to the visible series; `log` switches it to a logarithmic scale (off by default). Hover, tap, drag,
  or the arrow keys show a tooltip with each value and a miniature range bar of its bands; on touch screens a
  tap pins it until a tap outside. Values and dates follow `locale` and `currency` (default en-US, USD), or a
  custom `valueFormat`. Data redraws in place when `series` is reassigned or bound from Lit state, or comes
  from a `loader` function re-run by `refresh()` and an optional `refresh-interval` (`fan-chart-load`,
  `fan-chart-error`). New helpers: `summarizePaths()` turns raw simulation runs into the chart's percentile
  format (optionally with each date's goal share), `samplePaths()` picks representative runs, and `sumPaths()`
  adds accounts run by run so a total series has correct percentiles.
- Dark-theme fixes (1.51.1): `code-diff` now tints added and removed lines from the theme's `--ui-success` /
  `--ui-danger` tokens instead of fixed light-theme colors, and `distribution-chart`'s default `markerColors`
  are now the theme's primary, warning, success, and danger tokens, so markers keep their contrast in dark
  themes. Custom `markerColors` may be any CSS color, including `var(...)`.
- New `<blur-background>` (1.51.0): a decorative, soft circular glow of one color that gently breathes and moves exactly
  like `particle-background`'s ring, wandering on its own (`mode="drift"`) or easing toward the pointer
  (`mode="follow"`). Like `particle-background` it fills the viewport behind the page, or its positioned
  container with `contained`. `--blur-background-color` (default `--ui-primary`), `--blur-background-size`
  (default `90cqmin`), and `--blur-background-opacity` (default `0.5`) style it. It is plain CSS (no canvas),
  rests in the center under reduced motion, and pauses while off-screen or in a hidden tab.
- New experimental `<dag-graph-3d>`: a first-person 3D view (three.js) of the same `nodes`, `edges`, and
  `kinds` as `dag-graph`, laid out like a street network. The `selected` node is in front of the viewer and
  the nodes it leads to sit further away toward the horizon. Requests set out from the roots as dots at `rate`
  per second, travel at a pace set by `speed`, and pick each outgoing edge in proportion to its `weight`;
  heavier edges are wider roads.
  Clicking a node or its label selects it and, in the street view, travels there (`node-select`). `view`
  switches the camera between that `street` view, an `overview` of the whole graph from 45°, and a `top` view,
  both with the flow running left to right (`view-change`). Drag pans, right-drag or Shift + drag rotates and
  tilts, and pinch or Ctrl/⌘ + wheel zooms, with keyboard equivalents; `controls` picks the toolbar buttons
  (Back, Home, the views, zoom, and pause), and `static` fixes the camera for a presentation; `hide-pins` draws nodes as flat disks without their pins. Reduced
  motion shows a still picture. Adds `three` as a
  dependency, loaded only by this component.

- `animate-confetti` no longer wipes confetti that is still on screen. After `duration` it only stops
  spawning, and pieces already in flight fall out of the viewport on their own (the fixed 5s cleanup
  timer is gone). A new `confetti-end` event fires once the last piece has left, or immediately under
  reduced motion, so callers can remove the element at the right time instead of guessing a timeout.

- `autocomplete-input` shows icons for `endpoint` suggestions too. JSON can't carry a template, so an
  endpoint's option may name its icon instead (`{"key": "api", "value": "API", "icon": "service"}`), which
  is looked up in the new `icons` map (e.g. `{ service: iconServer }`); any other JSON `icon` is
  ignored. The new `optionIcon` function gives an icon to every option without one, or whose name isn't
  in `icons`, in local and API mode alike; an option's own icon wins. In API mode, a selection set from
  code through `selectedKey` and `value` (in the same update) now shows `optionIcon`'s icon in the field
  until the text is edited. `selectedOption` is unchanged. Also exports the `AutocompleteIconFactory` and
  `AutocompleteOptionIcon` types.

- Added `floating-text` (1.49.0): text whose last characters float up and away as it scrolls into
  view, then bob gently in place, after antigravity.google's footer wordmark. The text is the element's
  own content, in the surrounding font and color. `float-count` sets how many trailing characters float
  (default 3), each lifting further than the one before; `lift` sets how far the last one rises (default
  `0.45` em). A sudden jump, such as a page load with the text visible, holds briefly, then floats the
  characters up; scrolling it back below the viewport lets them settle. Screen readers hear the whole
  word once, and reduced motion shows the floated pose without animating.

- Added `particle-background` (1.48.0): a decorative WebGL2 field of small color-shifting particles
  swimming on noise, swollen and parted by a pulsing ring that wanders on its own (`mode="drift"`, the
  default) or eases toward the pointer (`mode="follow"`). It fills the viewport behind the page at
  `z-index: -1`, or its positioned container with `contained` (give the container
  `isolation: isolate`). `spacing` sets the average distance between particles (default 24px), and
  `--particle-background-color-1`/`-2`/`-3` override its colors (default `--ui-primary`, `--ui-danger`,
  `--ui-warning`). It pauses off-screen and in hidden tabs, draws one still frame under reduced motion,
  and draws nothing without WebGL2. The documentation site's landing page now shows it behind its hero.

- Fixes: `dag-graph` keeps its view when it is hidden and shown again, e.g. in an inactive `tab-item`. Before,
  the graph came back shifted by half its canvas, often out of view.

- Added `drop-zone`: a form-associated area for choosing files by dragging them onto it or with its
  Choose button (clicking anywhere on the zone also opens the picker). It only collects files;
  uploading is up to the consumer. Inside a `<form>` the files are submitted under `name`, and
  `reset()` clears them. `accept`, `max-size` (bytes), and `max-files` are checked as files arrive;
  files that don't fit are listed under the zone with the reason and reported through
  `files-reject`. Without `multiple`, a new file replaces the current one. Chosen files are listed
  with their size and a remove button; `change` fires when the selection changes, and `required`
  takes part in form validation. Also exports `formatFileSize`, `matchesAccept`, and the new
  `iconArrowUpTray` icon.

- Fixes: on mobile, an open `app-shell` drawer or detail pane makes the page behind it inert, so
  Tab no longer reaches hidden controls (the ☰ toggle stays usable to close the drawer). The MCP
  server's `get_component_docs` rejects tags that aren't plain tag names, so it can't read files
  outside `docs/`. `calendar-day`, `calendar-week`, and `calendar-month` move the today highlight at
  midnight while the page stays open. `autocomplete-input` and `address-autocomplete` cancel the
  request for the previous text on every keystroke, so an old response can no longer flash under
  newer text.
- `autocomplete-input` and `address-autocomplete` now share one implementation
  (`src/autocomplete-base.ts`); their public properties, events, and labels are unchanged.
  `address-autocomplete` suggestion rows now use the same markup and tighter line height as
  `autocomplete-input` rows.

- Fixes: `calendar-day`/`calendar-week` treat a timed entry's end as exclusive, so back-to-back
  meetings (09:00–10:00, 10:00–11:00) share a lane at full width and an entry ending at 00:00 no
  longer shows on the next day. `price-history-chart` reads `"YYYY-MM-DD"` dates as local days, so
  labels no longer shift a day (or month) early west of UTC. `distribution-chart` ignores a
  superseded response when `metric` changes quickly and shows "No distribution data" instead of
  breaking on fewer than two points. On mobile, `app-shell` leaves Escape to an open dialog, popover,
  or panel instead of closing its drawer underneath it. `cron-schedule` accepts weekday ranges and
  steps ending in `7` (Sunday), such as `5-7` and `1-7`, and offers Sun as a weekday range end in the
  advanced editor. `ui-checkbox`, `range-slider`, and `multi-select` reflect `disabled`, so a
  disabled control is left out of form data.

- `dag-graph` edges accept an optional `label`, drawn midway along the edge with room reserved for it in the
  layout (long labels get an ellipsis; the full text is the tooltip), and an optional non-negative `weight`,
  which draws the edge thicker in proportion to the graph's heaviest weight (1px–6px, with a matching
  arrowhead) and is added to the edge's tooltip. Graphs without labels or weights are drawn as before.

- Added `pixel-fire`: a pixelated, 8-bit style fire like old computer games, drawn on a canvas with
  the classic retro palette. It burns full width along the bottom of the viewport as a click-through
  overlay, or along the bottom of its positioned container with `contained`. `pixel-size` sets how
  chunky the pixels are (default 4), `intensity` (0–1) sets the flame height, and `0` lets the fire
  burn out; `--pixel-fire-height` sets the strip's height (default `8rem`). It paints at `z-index: 30`,
  below `app-shell`'s chrome and every dialog, and draws one still frame under reduced motion.
- `autocomplete-input` shows the selected option's icon inside the field until the text is edited. The new
  `selectedKey` property is set when an option is picked; set it together with `value` to show a selection made
  elsewhere (it resolves against the local `options`). `selectedOption` now also returns that option.
- Added `ui-tooltip`: a hover and focus tooltip for its default-slot trigger, with plain or rich content
  in the `content` slot. It appears after `show-delay` (300 ms) on hover and at once on keyboard focus,
  stays open while the pointer is over it, closes on Escape, blur, or pointer leave, and prefers
  `placement` (`top` or `bottom`), flipping when that side lacks room. It renders in the top layer, so
  `overflow: hidden` ancestors don't clip it, and uses `--ui-tooltip`/`--ui-tooltip-text`. The content
  describes the trigger via `aria-describedby`; a trigger that can't take focus makes the host
  focusable. `disabled` suppresses it.
- `data-table` columns accept an optional decorative header `icon` (e.g. `iconClock(14)`) and an `align`
  (`start`, `center`, or `end`) applied to the header and its cells; `end` also uses tabular figures for
  numbers. New `DataTableAlign` type. Headers now align to `start` instead of `left` (no change in
  left-to-right layouts).
- Added `kind-icon`: an inline icon for a named kind, looked up in a `kinds` map of label, color, and
  icon (`KindIconStyle`). `dag-graph`'s `kinds` map fits it as is, so tables, lists, and search results can
  show the same icons and colors as the graph. `show-label` adds the label as text; without it the icon is
  an image named by the label. `size` is 14 (default) or 18. A kind missing from `kinds` renders nothing.
- Added `dag-graph`: an interactive, layered drawing of a directed graph (e.g. dependencies). Nodes are
  laid out in layers with `@dagrejs/dagre` (a new runtime dependency, imported only by `dag-graph`),
  flowing left to right or top to bottom (`direction`); cycles are allowed and their closing edges are
  dashed. Nodes are compact cards sized to their labels; `kinds` configures each kind's icon, color,
  dashed border, and legend label, and `--dag-node-background`, `--dag-node-text`, `--dag-edge-color`,
  `--dag-selected-color`, `--dag-highlight-color`, and `--dag-graph-height` restyle the rest. Supports
  `selected` with a `node-select` event, `muted` and `highlighted` nodes and edges, drag to pan,
  pinch/Ctrl+wheel zoom, keyboard pan/zoom/fit, and `fit()`/`center()`/`zoomBy()`. The layout keeps the
  selected node in place when the graph changes. A built-in toolbar shows the `controls` you list (`zoom`,
  `fit`, `center`, `direction`; default `"zoom fit center"`, empty hides it); the direction control fires
  `direction-change`. `static` presents a fixed, always-fitted picture with panning, zooming, keyboard
  navigation, and the toolbar turned off, while nodes stay selectable. Under the `gradient` theme the
  toolbar strip and the node cards take the secondary-button gloss.
- Added `--ui-button-secondary-gloss-start`/`--ui-button-secondary-gloss-end`: the secondary gloss as two
  stop colors, for SVG surfaces that can't paint a CSS `linear-gradient` (`dag-graph`'s nodes). Both
  default to `--ui-surface` (a flat fill); `gradient` sets them to its secondary background's stops.
- Added optional `icon` and `description` fields to `autocomplete-input`'s `AutocompleteOption`: the
  pre-rendered icon (e.g. `iconServer(14)`) sits before the value, and the description is a smaller,
  muted line under it. Both apply to local `options`; an `endpoint` response can include `description`.
  Filtering still matches the value only.
- Added `iconServer`, `iconBookOpen`, `iconCube`, `iconMagnifyingGlassPlus`, `iconMagnifyingGlassMinus`,
  `iconViewfinderCircle`, `iconArrowLongRight`, and `iconArrowLongDown` to the icon catalog.

- `modal-dialog`, `confirm-dialog` and `slide-panel` are now built on the native `<dialog>` element
  instead of a `role="dialog"` `<div>` with a hand-rolled focus trap. `modal-dialog`/`confirm-dialog`
  use `showModal()`: they render in the top layer, make the page behind them inert, contain focus
  and restore it on close (Tab can now also leave to browser chrome, which is native behavior).
  `slide-panel` uses non-modal `show()` and keeps `--component-layer-z` stacking; its slide uses
  `@starting-style` + `display` transitions. Public API (props, `panel-close`/`confirm`/`cancel`
  events, slots, sizes) is unchanged, but code that reached into the internals must update:
  `.overlay` is gone (use `dialog[open]` / `::backdrop`), `.panel.open` is now `.panel[open]`, and
  `aria-modal` is implicit. `utils/layer-stack` is kept so `popover-panel` and `cron-schedule`
  still win Escape when opened inside a modal. A modal opened over an open `slide-panel` now
  covers it (top layer).
- `toast-notification` is a manual `popover`, so toasts render in the top layer above native modal
  dialogs. While a modal is open the rest of the page is inert, so a toast shown then is visible
  but not clickable (auto-dismiss still runs) until the modal closes.
- `progress-bar` renders a native `<progress>` (styled via `::-webkit-progress-*` /
  `::-moz-progress-bar`) instead of a `role="progressbar"` span; `.fill` is gone. Props and the
  `--fill-color`/`--track-color` hooks are unchanged.
- Added a `"blueprint"` theme (`data-theme="blueprint"` on `<html>`, alongside
  `"light"`/`"dark"`/`"gradient"`/`"metro"`): a technical spec-sheet look —
  warm ink on paper, one pure `#0000ff` accent, square corners, hard hairline
  rings in place of shadows, uppercase micro-labels, tabular figures, and a
  monospace type family. It is the first theme to override the *type family*
  and *border width*, which needed three new tokens, each defaulting to
  today's exact behavior so no existing rendering changes:
  - `--ui-border-width` (`1px`) — now carried by the 68 surface-border
    declarations across 40 components. Forced-colors `CanvasText` borders,
    decorative edges whose width *is* the effect (`range-slider`'s thumb ring,
    `tab-bar`'s underline), and data-mark geometry stay literal.
  - `--ui-label-transform` (`none`) — applied only to chrome micro-labels that
    are currently sentence-case (`data-table` headers, `stat-meter`,
    `cron-schedule`). Labels already uppercase by design keep a literal value:
    the token *adds* caps, it never removes them.
  - `--ui-numeric` (`normal`) — applied only where numerals are currently
    proportional. The nine existing literal `tabular-nums` sites stay literal,
    since the token's default would regress them.
  Primary buttons are ink rather than blue under this theme (via the
  `--ui-button-*` hooks): `--ui-primary` already drives accents everywhere
  else, and a large blue fill beside blue accents would flatten the two roles.
  `--ui-font` leads with Space Mono so a consumer loading that webfont gets the
  reference face, then falls through to the system mono stack — the playground
  deliberately adds no Google Fonts link. The blueprint dot-grid and film-grain
  page texture is demo-only (`demo/demo.css`), not part of the package.
- `blueprintTokenValues` is exported from the package root, alongside
  `tokenValues`/`darkTokenValues`/`gradientTokenValues`/`metroTokenValues`.
- Five new components, drawn from the same reference design language but
  theme-neutral under all five themes:
  - `spec-list` — a key/value spec sheet for one record's attributes as a real
    `<dl>`. Data-driven via `items`, or slot `<dt>`/`<dd>` groups when a value
    needs a link or a pill. Distinct from `data-table`, which is tabular.
  - `breadcrumb-nav` — a labelled breadcrumb trail with chevron separators and
    the current page as `aria-current="page"` text. `max-visible` collapses a
    long trail's middle behind an overflow button. Fills `page-header`'s
    previously unpopulated `breadcrumb` slot.
  - `vote-control` — up/down voting with a live score readout, an optional
    progress meter toward a `target` threshold, and `aria-pressed` buttons.
  - `empty-state` — a centered placeholder for an empty list or a zero-result
    search: optional `icon`, heading, description, and an `actions` slot.
  - `skip-link` — the package's first pure accessibility utility: a
    "Skip to main content" bypass link, clipped until keyboard focus.
- New `iconEllipsisHorizontal`, generated from `heroicons` for
  `breadcrumb-nav`'s overflow button.

- New `--ui-radius-pill` (`9999px`) and `--ui-radius-circle` (`50%`) tokens.
  Deliberate pill and circle shapes — `status-pill`, `user-avatar`,
  `loading-dots`, `scroll-dots`, `radio-pills`, `range-slider`'s track/thumb,
  `ui-button[pill]`, `multi-select`'s chips, and 12 more components — hardcoded
  `9999px`/`999px`/`50%`, which silently opted them out of every theme. All 33
  usages now read the tokens, and the inconsistent `999px`/`9999px` pair is
  normalized. A design-language contract test rejects new hardcoded values.
  Default rendering is unchanged.

- Added a `"metro"` theme (`data-theme="metro"` on `<html>`, alongside the
  existing `"light"`/`"dark"`/`"gradient"` values): square corners, hairline
  rings in place of drop shadows, and a blue accent, for a flat,
  dense-bookmarking-site look. It is the first theme to override shape rather
  than only color — `--ui-radius`/`--ui-radius-sm` go to `0`, as do the new
  `--ui-radius-pill`/`--ui-radius-circle`, so every corner in the design system
  squares. The one residual is `price-history-chart`'s SVG `rx` presentation
  attribute, which cannot take a `var()`. The shadow tokens
  become a hard 1px ring rather than `none`, so `slide-panel` — the only
  overlay without a border of its own — keeps a visible edge.
- `gradientTokenValues` and the new `metroTokenValues` are now exported from
  the package root, alongside the existing `tokenValues`/`darkTokenValues`;
  `gradientTokenValues` had been omitted.
- `tokens.css` generation now derives each light-palette theme's `[data-theme]`
  block and its `prefers-color-scheme: dark` exclusion from one list, so the
  two can no longer drift. A missing exclusion was silent but not harmless: the
  media query's selector outranks a bare `[data-theme]`, so the theme would
  render as a half-dark hybrid under an OS dark preference. Covered by a new
  design-language contract test.
- The playground gains a Theme picker, driven by the token maps in
  `src/tokens.ts` directly rather than by a hand-mirrored copy in `demo.css`.
  It replaces the separate "Button style" picker, which toggled a demo-only
  `data-button-style` attribute: gradient is a `data-theme` value like any
  other, so the playground now exercises the shipped mechanism instead of a
  parallel one. The mirror it removed had drifted into a different tuning
  altogether (indigo-500→700 rather than the shipped →600, white→slate-200
  secondaries rather than slate-50→100), so the gradient shown in the
  playground was one no consumer could actually get.
- Fixed the `"gradient"` theme leaving `--ui-button-secondary-surface-muted`
  flat. `button-group`'s unchecked segments, `pagination-nav`'s prev/next
  buttons, and `radio-cards`/`radio-pills`' checked background read that token
  rather than `--ui-button-secondary-background`, so they stayed matte while
  every actual secondary button turned glossy. It now tracks the secondary
  hover gradient.

- `dropdown-button` gains a `circular` boolean (icon variant only): renders
  the trigger's hover/focus highlight as a circle instead of the default
  rounded square, for triggers that wrap an inherently circular element
  (e.g. an avatar) where the square highlight previously looked mismatched.
  Menu items (`DropdownOption`) also gain an optional `icon` field, rendered
  ahead of the label.
- New icons: `GlobeAmericas`, `GlobeAlt`, `Signal`, `Clipboard`,
  `MagnifyingGlass`.
- `copy-link-button` now renders `iconClipboard` instead of `iconLink` — a
  chain-link glyph was a mismatch for what is actually a copy-to-clipboard
  action.
- `app-shell` gains a `no-topbar` boolean: skips rendering the built-in
  topbar row and its nav toggle entirely (the grid drops that row rather
  than leaving dead space), for consumers who already have their own
  external top bar. The `[`/Escape shortcuts stay fully active regardless —
  drive `sidebar-open` from your own UI and listen for `sidebar-toggle` to
  stay in sync with keyboard-driven changes.
- New `chevron-panel`: a generic disclosure — a clickable header (`slot="headline"`)
  that expands/collapses a slotted body, with a chevron that rotates to
  reflect state. Fires `toggle` with `{ open }`. Unlike `chat-message`'s
  built-in `collapsible` mode (only the body is slotted; the header is built
  from discrete author/timestamp/summary properties), both halves are
  slotted here, so any markup goes in either.
- New `progress-bar`: a determinate horizontal progress indicator for a
  page-level "step X of Y" bar (`value`/`max`, an optional plain-text `label`
  rendered to the right of the bar, and `color`/`track-color` overrides) —
  distinct from `stat-meter`'s inline CPU-gauge-style meter with a leading
  label and computed percent.
- `radio-cards` gains a `layout` property (`"mixed"` default / `"vertical"` /
  `"horizontal"`), a per-option `fullWidth` flag for `layout="mixed"`, and a
  `hideInput` property that visually hides the radio dot while keeping the
  native input for a11y/keyboard. Also fixes two bugs: the selected card
  bound `checked` as an attribute instead of a property, so a reused instance
  could render a stale selection once a user had clicked a radio; and `.card`
  was missing `box-sizing: border-box`, so a `fullWidth` card's `flex-basis:
  100%` overflowed its container by exactly the padding+border amount at
  narrow viewport widths (found verifying the quiz redesign at 390px in
  real-estate-map).
- `radio-cards`: an unchecked `.card` had no `background` at all, so it
  rendered transparent (see-through to whatever's behind it) instead of
  picking up a gradient theme like every other control. It now reads
  `--ui-button-secondary-background`/`-hover` and
  `--ui-button-secondary-border`/`-hover` — the same tokens `ui-button`'s
  secondary variant uses — so an unchecked card is themed exactly like a
  secondary button, with matching hover feedback (also new; there was none
  before).
- New `ui-admonition`: a bordered, rounded inline callout card (icon + text
  + an `actions` slot for a call to action, e.g. a primary `ui-button`) —
  distinct from `status-banner`, which stays the borderless full-width bar
  for a persistent app-level condition. Same tinted-background +
  accent-color variant scheme as `status-banner`/`status-pill`.
- `calendar-day`'s `time-marker` now ends its current-time line in a rounded
  pill in the hour gutter that reads the current clock time (e.g. `6:37`),
  replacing the small needle dot. The time is locale-aware with the AM/PM
  marker dropped, so 24-hour locales read `18:37` and the label stays narrow
  enough for the gutter. Whichever hour label the pill covers is hidden while
  it does, so the two never read on top of each other.
- New `cron-schedule`: a repeat-schedule picker that reads and writes a
  standard 5-field cron expression. The collapsed trigger reads as plain
  English ("Every hour", "10:17 every Monday") and opens an anchored panel
  whose frequency presets cover the common cases, with an `Advanced` mode that
  edits each cron field as a list of terms so any valid expression is
  reachable. Parsing and the English description are implemented in-repo
  (`src/utils/cron.ts`, exported alongside the component) rather than pulling
  in a cron library. Edits apply live: each change updates `value` and fires
  `change`. `@reboot` and the Quartz-only `L`/`W`/`#` characters are out of
  scope — they have no five-field representation — so an unparseable value is
  preserved verbatim and shown as-is instead of being silently rewritten.
- New `countdown-timer`: a per-second ticking count-down display (e.g.
  "Retrying in 3 seconds"), the inverse of `live-timer` — same `format`/
  `prefix`/`suffix` API, but measuring the time remaining until a target
  `until` instant instead of elapsed time since a `since` instant. Remaining
  time is clamped to zero rather than going negative.
- New `scroll-dots`: a vertical section navigator for a long scrolled page or
  a slide deck — one dot per section, the active one drawn as an elongated
  rounded bar. Controlled like `pagination-nav`: it reads no scroll position,
  because what counts as the active section differs too much between a snapped
  deck and an ordinary long page to bake in. The consumer sets `active` and
  moves the page on `dot-select`. Dots derive their gradient from a single base
  `color` using the same lighter-on-top maths as `map-circle`/`map-pin`, so a
  rail beside a map reads as the same family of marks as the pins on it. The
  active dot's size is deliberately not transitioned — height is a layout
  property, so it animates on the main thread, where a concurrent animation can
  starve it into a couple of frames and square off the bar's rounded edges.

- New `fullscreen-button`: toggles fullscreen for the page, or for a given
  `target` element. It follows the real fullscreen state rather than its own
  clicks, since Escape and the browser's own chrome both exit without touching
  it. Styled as a square `ui-button` `secondary` variant over an opaque
  `--ui-surface` base, the same construction `scroll-to-top` uses, so the
  gradient theme reaches it.

- `timeline-container` gained `layout: "left" | "alternating"`. The default
  `left` is unchanged. `alternating` centers the line and gives each entry
  three columns — label, line, body — with the sides swapping on every second
  entry, for a presentation timeline rather than an event log. The layout is
  pushed onto each entry rather than read from the container, since
  `:host-context()` is Chromium-only; sides then fall out of `nth-child`, the
  same mechanism the existing first/last line capping already uses.

- `timeline-entry` gained `label`, a free-text alternative to `datetime` for an
  axis that is not a wall clock (a year, an era, a phase), plus a matching
  `label` slot for when it needs styling the shadow DOM cannot reach. `label`
  wins over `datetime`; with neither, that side collapses rather than holding
  the head row's gap open. An alternating entry fills whatever height it is
  given, so a consumer sizing entries taller than their content still gets an
  unbroken line — which relies on a `:host` display declaration, so do not
  override the host's `display` from outside.

- `scroll-to-top`/`scroll-to-bottom` no longer render as pills: both now use
  the standard secondary button treatment (2rem tall, `--ui-radius-sm`
  corners, `0.5rem 1rem` padding, and the `--ui-button-secondary-*`
  background/border tokens, so the gradient theme reaches them), plus a
  matching `:active` state. They keep an opaque `--ui-surface` base and their
  elevation shadow — a floating control can't let scrolled content show
  through the way a flat secondary button's transparent background does.

- `radio-cards`' selected-card tint no longer reads as heavy under the
  gradient theme: it still uses the single shared
  `--ui-button-secondary-surface-muted` value (no second token), but blends
  it 45% toward `--ui-surface`, since a value tuned for a small control
  covers far more area on a card. Same hue and gradient, lighter on light
  themes and correspondingly deeper on dark ones. `radio-pills` and the
  other consumers of that token are unchanged.

- `weight-bar-chart` and `percent-bar-chart` bars are no longer pills: their
  tracks and bars now use the shared `--ui-radius-sm` control radius (4px),
  matching `distribution-chart` and `price-history-chart`, so a bar reads as
  a rectangle with soft corners rather than a lozenge. `percent-bar-chart`'s
  vertical columns lose their width-derived `rx` too, so a thin and a wide
  column now share the same corner treatment.

- `ui-button` gained an `ai` boolean modifier: an animated multi-hue ring
  that sweeps around the button, marking an action as AI-powered. It is
  orthogonal to `variant`/`size`/`pill` and to the flat/gradient themes — a
  crisp masked edge plus a blurred bloom that fades out to transparent, both
  drawn just outside the control, so the variant's own fill, border, and
  label are untouched. It sweeps slowly at rest, faster on hover and while
  `busy`, freezes while disabled or under `prefers-reduced-motion`, and drops
  the bloom for a solid `CanvasText` ring in forced-colors mode. Its four
  stops are the new `--ui-ai-1`…`--ui-ai-4` tokens (sky-400, indigo-500,
  fuchsia-500, amber-400), overridable together to retune every AI button.
  `iconSparkles` is the intended leading icon for one. One documented
  combination to avoid: `ai` + `pill` under the gradient theme, where the
  pill's defining border and top gloss get absorbed into the ring.

- `comment-composer` now supports the standard `.focus()` method: it expands
  the composer (if collapsed) and focuses its field, for an ancestor that
  wants to drive it programmatically (e.g. a "reply" link elsewhere on the
  page) rather than only visually scrolling to a one-line input.
- The gradient theme's `secondary` button gradient (white -> slate-50) was
  too subtle to read as a gradient at all at typical button sizes — shifted
  one shade darker (slate-50 -> slate-100, hover slate-100 -> slate-200) so
  it's visibly a gradient while staying clearly quieter than primary/danger.
- `comment-composer`'s Submit button now always shows a `kbd-hint` for its
  existing `Cmd`/`Ctrl`+`Enter` shortcut, so it's discoverable instead of a
  hidden power-user feature.
- The `"gradient"` theme (`data-theme="gradient"`) now also covers
  `toast-notification`: all four variants (success, error, info, warning)
  get the same glossy top-to-bottom linear-gradient treatment as `ui-button`,
  via new `--ui-toast-*-background`/`--ui-toast-highlight`/
  `--ui-toast-text-shadow` hooks (defaulting to the existing flat
  `--ui-success`/`--ui-danger`/`--ui-info`/`--ui-warning` tokens, unchanged).
  The theme is no longer button-only.
- Added a `"gradient"` theme (`data-theme="gradient"` on `<html>`, alongside
  the existing `"light"`/`"dark"` overrides): layers a glossy gradient look
  onto `ui-button`'s primary/danger/secondary variants on top of the flat
  light palette, via the new `gradientTokenValues` in `tokens.ts`. Every
  other token is left at its light-mode value — this theme is button-only by
  design. Added the `iconSparkles` heroicon for a gradient-theme toggle.
- Added `audio-player`: a compact player wrapping a native `<audio>` element
  behind a tokenized transport bar — play/pause, elapsed/total time, a
  seekable progress bar, and a mute toggle + volume slider. The seek and
  volume controls are native `<input type="range">` elements for free
  keyboard/pointer support.
- Added `video-player`: the same transport bar as `audio-player` around a
  native `<video>` element, plus a fullscreen toggle. The control bar is
  always visible (not a hover-reveal overlay) for keyboard/touch
  accessibility.
- Added `comment-composer`: a one-line text field that expands into a
  textarea with bottom-right Cancel/Submit buttons (`form-actions` +
  `ui-button`) on focus. Submitting clears the field and collapses it back to
  one line, firing `submit` with `{ value }`; `Escape` cancels; `Cmd`/`Ctrl`+
  `Enter` submits.
- Added the `iconPlay`, `iconPause`, `iconSpeakerWave`, `iconSpeakerXMark`,
  and `iconArrowsPointingIn` heroicons, for the new media player transport
  controls.
- Added `formatClockDuration` to format a duration in seconds as a
  transport-bar clock label (`M:SS`/`H:MM:SS`).
- `page-header` gains an optional `description` property: a muted supporting
  line under the heading, capped at a 48rem measure, for explaining what a
  page is for. The actions cluster now sits in the title row rather than
  beside the whole block, so its position depends on the heading alone and no
  longer shifts when a description is added, removed, or wraps to another
  line at a narrower width — it acts on what the title names, not on the
  prose beneath it. A header without a description is unchanged apart from
  its actions centering on the heading instead of bottom-aligning with it.
- `dropdown-button` now shares one trigger base across three presentations,
  selected with a reflected `variant` property: `text` (the default,
  pixel-identical to the previous primary-filled label+chevron button),
  `text-icon` (the same, with a new `icon` template ahead of the label), and
  `icon` — a borderless, square, low-emphasis trigger matching `icon-button`,
  i.e. the classic "three dot"/overflow menu. In the `icon` variant the
  existing `label` becomes the accessible name (`aria-label`/`title`) rather
  than visible text, and the chevron is dropped.
- `DropdownOption` gains an optional `danger` flag that renders a menu item in
  `--ui-danger`, for destructive actions such as Delete.
- Added the `iconWrenchScrewdriver` heroicon.
- Added the `iconEllipsisVertical` heroicon.
- Added a use-case guideline to every icon (e.g. `iconTrash` → "Delete/remove
  actions"), sourced from a JSDoc comment on each generated export in
  `src/icons.ts` and surfaced three ways: in `custom-elements.json`, in the
  new checked-in `docs/icons.md` catalog and matching `llms.txt` section, and
  via a new `list_icons` MCP tool — so consistent icon choices are
  discoverable by both humans and AI coding agents.
- Fixed the clear ("X") button in `autocomplete-input`/`address-autocomplete`
  so its hover/focus background is inset within the input's border instead of
  painting over it; the clickable hit target is unchanged.
- Fixed `timeline-entry`'s `running` spinner in Safari by eliminating
  transform-based rotation entirely. The SVG geometry remains stationary
  while `stroke-dashoffset` advances a fixed-length arc around the ring,
  avoiding Safari's transform-compositing wobble. An opaque
  `--ui-surface` backing also prevents the timeline line from showing through
  the ring.
- `autocomplete-input` and `address-autocomplete` gain an opt-in `clearable`
  in-field action that empties value, selection, form, popup, and pending
  request state without changing the normal field dimensions.
- `form-field` gains an opt-in `floating-label` mode for native text controls,
  `autocomplete-input`, `address-autocomplete`, and `text-area`. Empty labels
  rest inside the field and move to a smaller top-left position on focus or
  content; unsupported controls retain the external-label layout.
- Bordered secondary-style controls now paint an opaque `--ui-surface` base
  under the `--ui-button-secondary-*` background rather than declaring the
  token alone. That token defaults to `none`, so these controls were letting
  the page show through — invisible on a plain white page, but obviously
  broken on a tinted, textured, or image-backed one, and inconsistent with
  text fields, which were already opaque. Affects `ui-button`'s `secondary`
  variant, `confirm-dialog`'s Cancel, `button-group`'s unchecked segments,
  `pagination-nav`'s buttons, and `radio-cards`' unchecked cards; the floating
  `scroll-to-top`/`scroll-to-bottom`/`fullscreen-button` controls already did
  this. A themed gradient still paints over the base, so a theme that
  overrides the token renders exactly as before.
- Extended that same rule to bordered surfaces that had no background at all,
  which the first pass missed because they never referenced a background token
  to begin with: `radio-pills`' unchecked pill, `tile-grid`'s resting tile,
  `frame-box`'s frame, `button-group`'s strip behind its segments, and
  `calendar-day`/`calendar-week`'s hour grid, where only the weekend and today
  columns had a fill. Each now paints `var(--ui-surface, #ffffff)`, so it
  follows the theme's paper rather than showing whatever is behind it;
  `frame-box` was the clearest case, since its legend already painted
  `--ui-surface` to notch the border and so read as a stray white patch on a
  see-through frame. Translucent state tints such as `calendar-day`'s `.today`
  now composite over that paper rather than over the page. Elements that draw
  a line or a data mark rather than a surface — `content-divider`'s rule,
  `calendar-month`'s entry underline, `app-sidebar`'s footer — stay
  transparent, and are the documented allowlist in the new
  `design-tests/opaque-surfaces.spec.ts`, which walks every shadow root under
  the blueprint theme and fails on any other see-through bordered surface.
- The playground's own chrome now follows the theme instead of staying fixed
  Tailwind slate. Its example containers and bordered native controls were
  transparent, so the blueprint dot grid and grain ran straight through the
  examples themselves — the noisiest part of that theme, and the reason
  demo text sitting on an unpainted box was hard to read. Every example
  container carries a `demo-example` class that paints `--ui-surface`, and
  `demo/demo.css` maps the slate values that have a token counterpart
  (slate-50/200/500/900) onto `--ui-surface-muted`/`--ui-border`/
  `--ui-text-muted`/`--ui-text`. Slate steps with no counterpart are left
  literal rather than approximated, so the default, gradient and metro themes
  render unchanged. Playground-only; nothing here ships in the package.
- The playground theme picker now writes the theme to the URL as `?theme=`,
  so a playground link carries the theme it was viewed in. It uses the query
  string rather than the hash, which is already the section anchor, so
  `?theme=blueprint#button-group` opens that component in that theme. A theme
  in the link takes precedence over the reader's stored preference, unknown
  values fall back to the default, and switching themes uses `replaceState`
  so it doesn't bury the previous page under one back-step per switch.
- Post-release review fixes for the components added alongside the
  `blueprint` theme:
  - `skip-link` now moves focus into its fragment target, not just the scroll
    position. A plain in-page anchor only moves focus when the target is
    already focusable, so pointing one at an ordinary `<main id="main">`
    scrolled the page but stranded the keyboard user at the top — the exact
    failure the component exists to prevent. It now applies `tabindex="-1"`
    to the target on activation and focuses it, without preventing native
    navigation.
  - `skip-link` pins with `position: fixed` rather than `absolute`. Absolute
    positioning resolves against the nearest positioned ancestor, so placing
    the link inside any `position: relative` container (`app-shell`'s own
    `.shell`, for one) parked the revealed link at that container's corner
    instead of the viewport's, and an `overflow: hidden` ancestor clipped it
    away entirely.
  - `skip-link` keeps its `label` as the accessible name when the default slot
    holds only whitespace. Native slot fallback is suppressed by *any*
    assigned node, so ordinary indented markup produced an unnamed link.
  - The `blueprint` `--ui-border` darkened from `#a2a29f` to `#898883`. The
    old value was 2.56:1 against white and 2.25:1 against the muted surface,
    below the 3:1 WCAG 1.4.11 minimum for a boundary that identifies a
    control — and 1.5px of extra weight does not buy an exemption. The new
    value is 3.55:1 and 3.12:1.
  - `spec-list`'s `<dl>` is now itself the two-column grid, so slotted
    `<dt>`/`<dd>` are direct slottables the component can style. Previously
    they sat inside a wrapper `::slotted()` could not reach, so a slotted
    sheet fell back to UA defaults — 16px black keys, the `<dd>` 40px
    `margin-inline-start`, and no `min-width: 0`, which overflowed a 20rem
    component to 1072px. A `<div>`-wrapped pair still works as a full-width
    grouping row, but that form styles its own key/value text. The key's
    gutter moved from `column-gap` to `padding-right` so dividers draw as one
    unbroken rule.
  - `spec-list` seeds its slot detection from the light DOM before the first
    render, so an element given both `items` and slotted markup no longer
    renders both paths on its first update, and tolerates a non-array or
    null-containing `items` assigned at runtime instead of throwing.
  - `breadcrumb-nav` floors `max-visible` at 3 when collapsing. Lower values
    produced "Show 0 hidden" and even "Show -1 hidden" chrome, and a
    fractional value rendered two `aria-current="page"` nodes. It also renders
    nothing for an empty or non-array trail, gained `aria-controls` on the
    overflow button, and moves focus to the `<nav>` when the overflow button
    it was on disappears.
  - `empty-state` ignores whitespace-only slot content, which previously
    reserved 8px of layout, and gained a `heading-level` property
    (`aria-level` on the rendered `h2`, clamped to 1-6) so it can sit at the
    right depth in the surrounding document outline.
  - `vote-control`'s progressbar clamps `aria-valuenow` into the
    `0`-`target` range it advertises and gained an `aria-label` and an
    `aria-valuetext`.
  - The generated API docs no longer report `_None._` for a component whose
    only slot is the default one.

## 1.19.0

- Added `iconUsers` and `iconArrowRightOnRectangle` heroicons.
- `split-hero`: below the 48rem breakpoint the photo now renders as a blurred, full-bleed backdrop behind a solid card holding the slotted content, instead of disappearing outright.

## 1.18.0

- Added `split-hero`, a full-viewport split layout for sign-in/sign-up pages: a user-supplied photo (`src`/`alt`) fills one half, a default slot (typically a form) fills the other.

## 1.17.0

- Added `mapbox-map`, a thin wrapper around a `mapboxgl.Map` — construction,
  access token, style loading/switching, and container resizing only. Adds
  `mapbox-gl` as the package's first mapping-library runtime dependency. No
  layer registry, no click-handler system, no markers/popups — a consumer
  registers its own sources/layers/handlers on the `mapboxgl.Map` instance
  handed back via the `map-ready` event. Deliberately does not construct the
  map until both `access-token` and `style-url` are set, so a consumer that
  only learns the desired style asynchronously (e.g. a saved user
  preference) never flashes a default style before swapping to the real one.
- Added `range-slider`, a form-associated numeric slider restyled from a
  native `<input type="range">` to match `stat-meter`/`percent-bar-chart`'s
  track/fill look, keeping the native element's keyboard/drag/screen-reader
  support. No built-in label — compose with `form-field`, matching
  `autocomplete-input`/`form-select`.
- `ui-checkbox` gains an optional `icon` (+ `iconSize`) property — a
  pre-rendered template rendered between the box and the label, inside the
  same clickable `<label>`, for a row that pairs a checkbox with an
  icon/swatch and needs the whole row to stay one click target.

## 1.16.0

- `photo-gallery` no longer changes height as it cycles when only some slides
  have a caption: the caption row is now reserved for every slide as soon as
  any slide has one, so the carousel keeps a constant total height and never
  shifts the content below it. Galleries with no captions are unaffected.
- `tree-view` gains an opt-in `lines` boolean that draws classic file-tree
  connector guides — a vertical line for each continuing ancestor level plus a
  branch elbow (`└`) on the last child or tee (`├`) otherwise. Off by default,
  so existing trees keep their indentation-only look.
- `toast-notification` now gives every toast one shared fixed width
  (`22.5rem`, full-width below `48rem`) so stacked notifications never appear
  narrower or wider than one another based on their text length.
- `toast-notification` gains an optional `description`: `show()` and the
  `notifySuccess`/`notifyError`/`notifyInfo` helpers take a second string that
  renders as a smaller, non-bold line beneath the now-semibold headline. Toasts
  with no description stay single-line and unchanged.
- `toast-notification` now leads every toast with a matching status icon —
  success → check circle, error → exclamation circle, info → information
  circle, warning → exclamation triangle.
- `toast-notification` gains a `warning` variant (amber `--ui-warning` fill)
  plus a `notifyWarning` helper. Added the `iconExclamationCircle` icon.

## 1.15.0

- Added `loading-spinner`, an indeterminate circular spinner — a rotating arc
  over a faint track, in the style of a browser page-load indicator. Purely
  presentational with a `size` (`sm` | `md` | `lg`) and an accessible `label`
  (`role="status"`); it becomes a static ring under
  `prefers-reduced-motion`.
- Added `loading-dots`, three dots that bounce one after another as a
  lightweight indeterminate "working"/"typing" indicator. Same `size` and
  `label` API as `loading-spinner`; the dots rest (no bounce) under
  `prefers-reduced-motion`.
- The playground sidebar gains a component filter at the top: an
  `autocomplete-input` that suggests matching component names and jumps to the
  selected component's section.

## 1.11.0

- Added `markdown-view`, a component that renders a markdown string as
  sanitized, styled HTML (headings, lists, code, tables, blockquotes, links —
  wide content scrolls in its own container). Always parses with `marked` and
  sanitizes with `DOMPurify` before injecting, since the source is treated as
  untrusted. This adds `marked` and `dompurify` as new runtime `dependencies`
  (`d3-array`/`d3-scale`/`d3-shape` were already runtime deps, so these are
  not literally the package's first non-`lit` dependency, but they are its
  first dependencies whose job is parsing/sanitizing arbitrary text rather
  than rendering charts).
- `ui-button` gains a `size: "sm" | "md"` property — `sm` reduces
  height/padding/font-size one step below the default (`md`, unchanged,
  pixel-identical to before).
- `button-group` gains an `icon-only` reflected boolean: labels are hidden
  visually (sr-only clip) but stay the accessible name via `aria-label`/
  `title` on the underlying radio input.
- Added the `iconMoon`, `iconComputerDesktop`, `iconCodeBracketSquare`, and
  `iconPuzzlePiece` icons.

## 1.8.0

- `timeline-entry` gains a `compact` boolean for dense, one-line system-status
  entries (running spinners, state changes): it tightens the vertical spacing
  and renders the content smaller and muted.
- Fixed `text-area` firing `input`/`change` twice: the native textarea's events
  are composed and bubbled out alongside the component's own
  `detail.value`-carrying `CustomEvent`, so consumers saw a duplicate event with
  `detail` of `0`. The native events are now stopped at the shadow boundary.
- Added the `iconArrowDownTray` and `iconArrowsRightLeft` icons.

## 1.7.0

- `timeline-entry` now takes a `color` (from the shared `status-pill` palette —
  `primary` by default, plus `neutral`, `info`, `success`, `warning`, and
  `danger`) that tints the entry's dot, so a timeline can distinguish normal,
  success, informational, warning, and error events at a glance.

## 1.6.0

- Added `text-area`, a tokenized wrapper around a native `<textarea>` with
  readonly/disabled states and `input`/`change` events.
- Added the `queue-list` and `exclamation-triangle` icons.

## 1.5.0

- `content-divider` now applies its vertical spacing as block padding inside the
  shadow DOM — tunable via the new `--component-divider-spacing` custom property
  (default `1rem`) — instead of a `:host` margin. A `:host` margin is silently
  reset to `0` by common global resets (e.g. Tailwind's preflight
  `* { margin: 0 }`), so the previous default spacing could vanish in real apps;
  shadow-internal padding can't be reset from the outside. The plain and labeled
  forms now also reserve the same height, so adding or removing a label never
  shifts surrounding layout.

## 1.4.0

- Added `content-divider`, a horizontal rule that separates two pieces of
  content not otherwise contained in a box or frame (which would otherwise
  visually bleed together). It exposes a `role="separator"`; without a `label`
  it renders a single full-width line, and with one it centers the text between
  two line segments (the "─── OR ───" pattern). Fully tokenized, so it renders
  correctly with zero external CSS.

## 1.3.0

- Added a slot-based, token-styled dashboard layout system that composes into
  full pages: `app-shell` (the grid backbone owning the responsive sidebar
  rail/drawer and detail overlay, with a `[` collapse shortcut), `app-sidebar`,
  `action-bar`, `page-header`, `pagination-nav`, and `form-actions`.
- Added `timeline-container` (with the metadata-only `timeline-entry`): a
  vertical, gradient-dotted timeline with a headline slot, relative time, and
  freely nested content.
- Added the `list_layouts` and `get_layout` MCP tools over authored
  `docs/layouts` page-template recipes, alongside the existing per-component
  tools.

## 1.2.1

- Fixed `popover-panel`'s `.panel { overflow: hidden }` clipping a menu or
  dropdown that opens near the popover's bottom edge; corner-rounding is
  handled by `.panel-header`'s own `border-radius` instead, so this needed no
  other visual change.
- Added the `iconAcademicCap` heroicon, used by consumers' Skills-style nav
  items.

## 1.2.0

- Added `kanban-board` (with the metadata-only `kanban-column` and
  `kanban-card`), a configurable board where a card's column *is* its state.
  Drag-and-drop and keyboard both move cards between columns and reorder within
  one (disable intra-column reordering with `reorderable="false"`, e.g. when the
  server doesn't persist a rank); a card's detail opens in a centered
  `popover-panel` with a state selector and metadata, and every move — drag,
  keyboard, or state selector — emits a single `card-move` event. Set `manual`
  for a server-authoritative board: moves emit but aren't applied locally until
  you re-assign `columns` (e.g. from a WebSocket/SSE echo). A moved card briefly
  flashes the new `--ui-highlight` token so you can see where it landed.
- Added `multi-select`, a form-associated multi-selection control. A compact
  trigger opens a multi-selectable listbox popover (`variant="dropdown"`, the
  default) or renders a persistently visible, bordered list surface
  (`variant="list"`, sized by `visible-rows`); chosen values submit as repeated
  `name=value` entries like a native `<select multiple>`, and `show-chips`
  additionally renders them as a removable-chip list below the trigger. Opt into
  case-insensitive infix search with `searchable`, where typed text filters
  options without ever becoming a value.
- Standardized value-entry form fields (`autocomplete-input`,
  `address-autocomplete`, `editable-text`, `form-select`, `multi-select`) to be
  full-width by default: each field's host is now `display: block` with the
  inner control at `width: 100%`, so a field fills the column it lives in,
  matching native and reusable-component conventions. Previously `form-select`
  shrank to fit its content; to restore shrink-to-fit for a specific instance,
  set the host to `display: inline-block` (or `width: fit-content`).

## 1.1.1

- Fixed `dropdown-button`'s open menu falling back to the ambient page
  font-size instead of the tokenized `--ui-font-size-sm` control size.

## 1.1.0

- Standardized component measurements across a strict 4px spacing grid,
  11/12/14/16px typography tiers, tokenized weights/leading/tracking, 32px
  controls, 14px/18px icons, 4px/8px radii, and shared panel dimensions.
- Aligned controls, overlays, content surfaces, charts, galleries, markers,
  and selection indicators to the new measurement contract, with explicit
  domain exceptions and deterministic design checks.

## 1.0.3

- Lightened the bottom gradient stop of `stat-meter` fills without changing
  their top highlight, values, custom colors, or public API.

## 1.0.2

- Generate canonical visual baselines on the GitHub-hosted runner so screenshot
  gates are stable across local CPU architectures and CI font environments.

## 1.0.1

- `tile-grid` gained an opt-in `fileIcon` (`file-icon`) property that
  prefixes each tile with a decorative Heroicons `document` glyph, for grids
  of file-like items; off by default, so it adds no markup or layout space
  unless enabled. Existing behavior remains unchanged until the additive
  property is enabled.
- Standardized the component design language across tokens, semantic colors,
  spacing, focus/disabled/forced-colors states, dark mode, and reduced motion;
  added a canonical design contract plus deterministic catalog/style contracts
  and light/dark component screenshot baselines.
- Improved keyboard and screen-reader behavior across comboboxes, dialogs,
  panels, popovers, clickable tables/tiles, radio groups, charts, and layered
  overlays. Added additive disabled radio-group semantics and `data-table`
  `rowLabel` support for custom rendered rows.
- Added `kbd-hint`: platform-aware boxed keyboard shortcut hints with
  `+`-separated key tokens, automatic or explicit macOS modifier glyphs,
  accessible spoken labels, and `currentColor` styling for neutral or accent
  controls.
- `weight-bar-chart` bars now use a `--ui-primary`-driven vertical gradient
  matching `map-circle`, with a lighter top and darker bottom. No public API
  changes.
- `user-avatar` initial and icon fallbacks now use the same vertical gradient
  while keeping image avatars untinted. No public API changes.
- `percent-bar-chart` and `stat-meter` fills now use the same lighter-top,
  darker-bottom vertical gradient while preserving data-driven and custom
  colors. No public API changes.
- Tightened inactive multiline `editable-text` descriptions by removing
  template-generated blank lines and the read-state editor inset. Active
  textarea spacing is unchanged.

## 1.0.0

- **Breaking:** Removed `<map-point>` and the
  `@f-ewald/components/map-point.js` subpath. Use
  `<map-circle size="14" ring-width="3">` instead; it provides the same
  gradient circle and white ring while also supporting badge content and
  `highlighted` state when needed.
- Added opt-in autocomplete to `form-select` via the `searchable` attribute:
  typing filters predefined option labels with case-insensitive infix
  matching, while only an explicit option selection can change `value`.
  `SelectOption` also accepts an optional pre-rendered `icon` and square
  `iconSize`, rendered before labels without reserving space for iconless
  options.
- Fixed `calendar-month` event fills so continuous entries keep one uniform
  color across weekdays, weekends, and today rows. Hovering or focusing
  either linked segment now highlights the complete title/body entry, and
  title, detail, and footer text share the same left edge.

## 0.9.0

- Added `calendar-entry`, `calendar-month`, and `calendar-year`: a
  read-only calendar built from three composable pieces. `calendar-month`
  renders one month as a top-to-bottom day list, with weekends and today
  highlighted; `calendar-year` composes twelve of them from declarative
  `calendar-entry` children (`start`/`end`/`label`/`color`/`href`) with
  optional plain-text `title`, repeatable `detail`, and ending `footer`
  slots. Multi-day entries use continuous lane-spanning bodies with
  multiline clamping, footer priority, full-box links, and subtle linked
  hover/focus highlights; overlapping entries stack into aligned lanes and
  clip cleanly across month and year boundaries.
- Added `frame-box`: a titled frame around a slot — a gray border with a
  small uppercase, muted label overlapping the top edge (fieldset/legend
  style). Generic; built for slowmo to fence off dev-only "Debug" chrome
  from the product UI, but the label text is entirely up to the consumer.
- `popover-panel` gained a new `actions` named slot, rendered in the header
  between the title and the close button, for extra controls like an
  icon+label link. `form-select`'s trigger button now fills its host's
  width (`justify-content: space-between` keeps the chevron pinned to the
  far edge); the host itself is still `display: inline-block`, so existing
  auto-width usages are unaffected — set `form-select { width: 100%; }` on
  the host to actually go full-width. Added the `ArrowTopRightOnSquare`
  heroicon.
- Added `icon-button`: a borderless button wrapping a passed-in icon
  (`icon: TemplateResult | null`, same pattern as slowmo's `nav-item.icon`
  prop), with a rounded hover-highlight background and a required `label`
  applied as `aria-label`/`title`. Built to replace a bordered `ui-button`
  for low-emphasis row actions (e.g. an Edit pencil).
- Added `dropdown-button`: a primary-styled button with a label and chevron
  that opens an anchored menu of actions, firing `select` with `{ value }`.
  Essentially `form-select` minus "current value" semantics — a menu, not a
  select. Built for slowmo's failed-task Retry/Close/Backlog action, reusing
  `form-select`'s popover/outside-click/Escape/keyboard-nav pattern.
- Added a stdio MCP server (`src/mcp-server.ts` → `dist/mcp-server.js`,
  `npm run mcp`) exposing the component catalog to AI coding assistants:
  `list_components` and `get_component_docs(tag)`, backed by the existing
  `custom-elements.json`/`docs/*.md`. See the "MCP server" section in
  `CLAUDE.md` and `docs/mcp-evaluation.md` for design details and how
  consuming projects wire it up via `.mcp.json`.

## 0.6.0

- Added `photo-gallery`: a responsive, accessible image carousel composed
  from declarative `gallery-item` (image slide, with an optional
  `gallery-item-variant` per breakpoint/object-fit) children — prev/next
  controls, a current/total counter, clickable indicators, autoplay with an
  optional pause/play control, and swipe/keyboard navigation, firing
  `slide-change` with the active index and the reason it changed.
- Added `data-table`: a generic, presentational table shell — renders a
  `<thead>` from `columns` and one `<tr>` per `rows` entry, with each cell
  produced by `renderCell` (default: plain property lookup). Optional
  `rowHref` makes whole rows clickable without hijacking clicks on nested
  interactive elements a cell's content might contain.
- Added `form-select`: a styled dropdown select — a trigger button showing
  the current option's label, opening a listbox popover on click, firing
  `change` with `{ value }`. Drop-in generic replacement for a native
  `<select>` wherever consistent cross-browser styling is wanted.
- Added `popover-panel`: a generic anchored popover shell, positioned
  relative to its nearest `position: relative` ancestor, closing on outside
  click or Escape. Shares `slide-panel`'s header/close-button API so either
  can be swapped in for the other. Also gained a `centered` mode: set the
  `centered` attribute to render as a screen-centered modal with a
  translucent backdrop instead of the default anchored placement; clicking
  the backdrop closes it like an outside click would.
- Added `tile-grid`: a generic grid shell mirroring `data-table`'s headless
  pattern — `items`, `renderTile(item)` (default: stringify), optional
  `itemHref(item)` clickable-tile support with the same nested-`a`/`button`
  click-hijack guard as `data-table.rowHref`.
- Added icons: `chevron-down`, `document`, `squares-2x2`,
  `chat-bubble-left-right`.
- `user-avatar`'s `size` prop now also accepts named presets (`xs`=18,
  `sm`=24, `md`=32, `lg`=48) in addition to a pixel number.
- Fixed a dark-mode bug in the shared token stylesheet: every component's
  `:host` block re-declared each `--ui-*` custom property as
  `--ui-x: var(--ui-x, fallback)`, which computed to the guaranteed-invalid
  value instead of inheriting `:root`'s value — silently discarding any
  consumer override, including the new dark palette. Only unnoticed because
  every fallback happened to equal the light-mode default. Replaced with
  plain inheritance (nothing redeclared on `:host`) plus a `darkTokenValues`
  palette applied via `tokens.css`'s `@media (prefers-color-scheme: dark)` /
  `[data-theme]` rules.

## 0.4.0

- Added `map-point`: a small plain-colored map marker (gradient fill, thin
  white ring, no slotted content) for dense point layers — transit stops,
  amenities, hazard points, etc. Unlike `map-pin`/`map-circle`, it carries no
  per-marker content, since it's meant to be rasterized once per color and
  used as a Mapbox `icon-image` on a `symbol` layer rather than mounted as
  individual DOM markers.

## 0.2.1

- Fixed `ui-button`: `type="submit"`/`"reset"` now actually submits/resets
  the ancestor `<form>`. The real `<button>` lives in `ui-button`'s shadow
  root, which native HTML form association doesn't cross into from an
  ancestor light-DOM `<form>` — clicking it was a silent no-op. Now wired
  through `ElementInternals.form` (the same mechanism `address-autocomplete`
  uses), which also preserves native constraint validation (e.g. `required`
  fields still block submission).

## 0.2.0

- Added `user-avatar`: circular avatar with an image/initial/generic-icon
  fallback chain (an expired or unset photo URL never leaves a blank
  circle).
- Added `radio-cards`: single-select group of labeled cards with an optional
  description, for a handful of meaningfully different choices.
- Added `radio-pills`: single-select group of compact pills, for many short,
  same-shaped choices (e.g. a basemap style).
- Added `ui-button`: a button (or, with `href` set, a link styled the same
  way) with an optional leading icon, in `primary`/`secondary`/`danger`
  variants and a `busy` spinner state.

## 0.1.0

Modernization: token-styled, individually-importable component library.

- Replaced the toolchain: Vite (dev server + demo build) and plain `tsc`
  (npm build artifact) replace Rollup, Eleventy, web-dev-server, and
  web-test-runner. Playwright replaces the old test setup.
- Added a design-token system (`src/tokens.ts`): components use
  `var(--ui-*, <fallback>)` custom properties sourced from Tailwind's
  default palette, so every component renders correctly with zero external
  CSS and is retheme-able via CSS custom properties.
- Added subpath exports so every component, `tokens.css`,
  `custom-elements.json`, and `llms.txt` are importable individually.
- Ported and restyled 10 components from a sibling project:
  `confirm-dialog`, `toast-notification` (+ `notifySuccess`/`notifyError`/
  `notifyInfo` helpers), `slide-panel`, `copy-link-button`, `relative-time`,
  `distance-value`, `price-history-chart`, `distribution-chart`,
  `percent-bar-chart` (renamed from `race-chart`), `weight-bar-chart`,
  `address-autocomplete` (supports both an `endpoint`-based geocoding API
  and a locally-supplied `suggestions` array, filtered client-side with no
  network request).
- Added `autocomplete-input`: a generic, form-associated autocomplete for
  any `{key, value}` option list, supporting the same two suggestion
  sources as `address-autocomplete` (an `endpoint` returning
  `[{key, value}]`, or a locally-supplied `options` array).
- Added a generated icon set (`src/icons.ts`, from the `heroicons` package)
  and a Vite-based playground (`index.html`) covering all 15 components.
- Added generated LLM-consumable docs: `custom-elements.json`, `docs/*.md`
  per component, and `llms.txt`.
- Cleaned up the 3 original components (`animate-confetti`, `reveal-button`,
  `roman-numeral`): typed, restyled to tokens, no behavior changes.

## 0.0.1

Initial release.
- `<animate-confetti>`
- `<reveal-button>`
