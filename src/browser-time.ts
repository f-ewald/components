import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { tokens } from "./tokens.js";
import { formatRelativeTime, parseTimestamp } from "./utils/time.js";
import "./ui-tooltip.js";

const localDateTimeFormatter = new Intl.DateTimeFormat(undefined, {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});
const englishRelativeTimeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "always" });

/**
 * Displays a timestamp in the browser's local time zone. Hover or focus the
 * timestamp to show its English relative time in a tooltip.
 *
 * @element browser-time
 */
@customElement("browser-time")
export class BrowserTime extends LitElement {
  static override styles = [
    tokens,
    css`
      :host {
        display: inline;
      }
      time {
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  /** ISO 8601 or SQLite UTC timestamp to display. */
  @property() datetime: string | null = null;

  @state() private _now = Date.now();

  protected override render() {
    if (!this.datetime) return nothing;
    const date = parseTimestamp(this.datetime);
    if (Number.isNaN(date.getTime())) return html`${this.datetime}`;
    return html`
      <ui-tooltip
        @pointerenter=${this._refreshRelativeTime}
        @focusin=${this._refreshRelativeTime}
      >
        <time datetime=${date.toISOString()}>${localDateTimeFormatter.format(date)}</time>
        <span slot="content">${formatRelativeTime(date, this._now, englishRelativeTimeFormatter)}</span>
      </ui-tooltip>
    `;
  }

  /** Refreshes relative time immediately before the tooltip becomes visible. */
  private _refreshRelativeTime(): void {
    this._now = Date.now();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "browser-time": BrowserTime;
  }
}
