import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { tokens } from "./tokens.js";
import { transportRangeStyles } from "./utils/transport-controls.js";
import { formatClockDuration } from "./utils/duration.js";
import { iconArrowPath, iconPause, iconPlay, iconSpeakerWave, iconSpeakerXMark } from "./icons.js";
import "./icon-button.js";

/**
 * Compact audio player wrapping a native `<audio>` element (kept off-screen
 * for its decoding/playback engine and free `timeupdate`/`loadedmetadata`
 * events) behind a tokenized transport bar: a play/pause `icon-button`,
 * elapsed/total time, a seekable progress bar, and a mute toggle + volume
 * slider. The seek/volume sliders are native `<input type="range">`
 * elements (see `utils/transport-controls.ts`) for free keyboard and
 * pointer support, per this package's "native semantics before custom ARIA"
 * rule.
 *
 * A failed load shows a message with a retry button and, for web addresses, a
 * link to the file itself. On narrow screens the seek bar gets a row of its own
 * and the volume slider is dropped.
 *
 * @element audio-player
 * @fires play - The audio started playing.
 * @fires pause - The audio was paused.
 * @fires ended - Playback reached the end.
 * @fires audio-error - The file could not be loaded or decoded. `detail` is
 * `{ code, message, src }`, with `code` and `message` taken from the media element's `MediaError`.
 */
@customElement("audio-player")
export class AudioPlayer extends LitElement {
  static override styles = [
    tokens,
    transportRangeStyles,
    css`
      :host {
        display: block;
      }
      .player {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
        border: var(--ui-border-width, 1px) solid var(--ui-border, #e2e8f0);
        border-radius: var(--ui-radius, 0.5rem);
        background: var(--ui-surface, #ffffff);
        font-family: var(
          --ui-font,
          ui-sans-serif,
          system-ui,
          sans-serif,
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol",
          "Noto Color Emoji"
        );
      }
      .time {
        flex: 0 0 auto;
        min-width: 2.5rem;
        font-size: var(--ui-font-size-sm, 0.75rem);
        color: var(--ui-text-muted, #64748b);
        font-variant-numeric: tabular-nums;
        text-align: center;
      }
      .seek {
        /* Sets its own width (100%) and flex-basis: 0 (not auto) so it
           fills the row's remaining space via flex-grow — an auto basis
           would otherwise derive its hypothetical size from that same
           width:100%, resolved against an indefinite container, and
           collapse the track to 0. */
        flex: 1 1 0%;
        min-width: 0;
        width: 100%;
      }
      .volume {
        flex: 0 0 auto;
        width: 4rem;
      }
      .error {
        flex: 1 1 0%;
        min-width: 0;
        font-size: var(--ui-font-size-sm, 0.75rem);
        color: var(--ui-danger, #dc2626);
      }
      .open {
        flex: 0 0 auto;
        font-size: var(--ui-font-size-sm, 0.75rem);
        color: var(--ui-text, #0f172a);
      }
      .open:focus-visible {
        outline: none;
        box-shadow: var(--ui-focus-ring, 0 0 0 3px rgb(79 70 229 / 0.35));
      }
      audio {
        display: none;
      }
      /* Beside the other controls the seek bar would be only a few pixels wide.
         The volume slider goes: phones have hardware buttons for that. */
      @media (max-width: 48rem) {
        .player {
          flex-wrap: wrap;
          /* A pill-shaped radius does not suit two rows. */
          border-radius: min(var(--ui-radius, 0.5rem), 1rem);
        }
        .seek {
          order: -1;
          flex-basis: 100%;
        }
        .volume {
          display: none;
        }
        .time + icon-button {
          margin-left: auto;
        }
      }
      @media (forced-colors: active) {
        .player {
          border-color: CanvasText;
        }
      }
    `,
  ];

  /** URL of the audio file to play. */
  @property() src = "";
  /** Accessible name for the player, e.g. a track/episode title. */
  @property() label = "Audio player";
  /** Loops playback once it reaches the end. */
  @property({ type: Boolean }) loop = false;
  /** Native `<audio preload>` hint. */
  @property() preload: "none" | "metadata" | "auto" = "metadata";

  @state() private _playing = false;
  @state() private _currentTime = 0;
  @state() private _duration = NaN;
  @state() private _volume = 1;
  @state() private _muted = false;
  @state() private _errored = false;

  @query("audio") private _audio?: HTMLAudioElement;

  /** A new file starts from a clean slate, also after the previous one failed. */
  protected override willUpdate(changed: PropertyValues): void {
    if (!changed.has("src")) return;
    this._errored = false;
    this._playing = false;
    this._currentTime = 0;
    this._duration = NaN;
  }

  private _togglePlay(): void {
    const audio = this._audio;
    if (!audio) return;
    if (audio.paused) this._play(audio);
    else audio.pause();
  }

  private _play(audio: HTMLAudioElement): void {
    // Load failures arrive as the `error` event. Other rejections (autoplay
    // policy, an interrupted load) leave the play button ready for another try.
    audio.play().catch(() => {});
  }

  private _retry(): void {
    const audio = this._audio;
    if (!audio) return;
    this._errored = false;
    // Both calls stay synchronous so playback still counts as started by the click.
    audio.load();
    this._play(audio);
  }

  private _toggleMute(): void {
    const audio = this._audio;
    if (!audio) return;
    audio.muted = !audio.muted;
  }

  private _onSeekInput(e: Event): void {
    const audio = this._audio;
    if (!audio) return;
    const value = Number((e.target as HTMLInputElement).value);
    audio.currentTime = value;
    this._currentTime = value;
  }

  private _onVolumeInput(e: Event): void {
    const audio = this._audio;
    if (!audio) return;
    const value = Number((e.target as HTMLInputElement).value);
    audio.volume = value;
    // Adjusting the slider while muted is treated as an implicit unmute, so
    // dragging it back up audibly takes effect instead of appearing frozen.
    if (audio.muted && value > 0) audio.muted = false;
  }

  private _onLoadedMetadata(): void {
    this._duration = this._audio?.duration ?? NaN;
    this._errored = false;
  }

  private _onTimeUpdate(): void {
    this._currentTime = this._audio?.currentTime ?? 0;
  }

  private _onPlay(): void {
    this._playing = true;
    this.dispatchEvent(new CustomEvent("play", { bubbles: true, composed: true }));
  }

  private _onPause(): void {
    this._playing = false;
    this.dispatchEvent(new CustomEvent("pause", { bubbles: true, composed: true }));
  }

  private _onEnded(): void {
    this._playing = false;
    this.dispatchEvent(new CustomEvent("ended", { bubbles: true, composed: true }));
  }

  private _onVolumeChange(): void {
    const audio = this._audio;
    if (!audio) return;
    this._volume = audio.volume;
    this._muted = audio.muted;
  }

  private _onError(): void {
    // An unset `src` is not a failure: there is nothing to load yet.
    if (!this.src) return;
    this._errored = true;
    this._playing = false;
    const error = this._audio?.error;
    this.dispatchEvent(
      new CustomEvent("audio-error", {
        bubbles: true,
        composed: true,
        detail: { code: error?.code ?? 0, message: error?.message ?? "", src: this.src },
      }),
    );
  }

  /** `src` may come from untrusted data, so only web addresses become links. */
  private _fileLink(): string | null {
    try {
      const url = new URL(this.src, document.baseURI);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch {
      return null;
    }
  }

  override render() {
    const fileLink = this._errored ? this._fileLink() : null;
    const duration = this._duration;
    const seekMax = Number.isFinite(duration) && duration > 0 ? duration : 0;
    return html`
      <div class="player" role="group" aria-label=${this.label}>
        <audio
          .src=${this.src}
          ?loop=${this.loop}
          preload=${this.preload}
          @loadedmetadata=${this._onLoadedMetadata}
          @timeupdate=${this._onTimeUpdate}
          @play=${this._onPlay}
          @pause=${this._onPause}
          @ended=${this._onEnded}
          @volumechange=${this._onVolumeChange}
          @error=${this._onError}
        ></audio>
        ${this._errored
          ? html`
              <span class="error" role="alert">Unable to load audio</span>
              <icon-button .icon=${iconArrowPath(18)} label="Try again" @click=${this._retry}></icon-button>
              ${fileLink
                ? html`<a class="open" href=${fileLink} target="_blank" rel="noopener noreferrer">Open file</a>`
                : nothing}
            `
          : html`
              <icon-button
                .icon=${this._playing ? iconPause(18) : iconPlay(18)}
                label=${this._playing ? "Pause" : "Play"}
                @click=${this._togglePlay}
              ></icon-button>
              <span class="time">${formatClockDuration(this._currentTime)}</span>
              <input
                class="seek"
                type="range"
                min="0"
                max=${seekMax}
                step="0.1"
                .value=${String(this._currentTime)}
                aria-label="Seek"
                aria-valuetext=${formatClockDuration(this._currentTime)}
                @input=${this._onSeekInput}
              />
              <span class="time">${formatClockDuration(duration)}</span>
              <icon-button
                .icon=${this._muted || this._volume === 0 ? iconSpeakerXMark(18) : iconSpeakerWave(18)}
                label=${this._muted ? "Unmute" : "Mute"}
                @click=${this._toggleMute}
              ></icon-button>
              <input
                class="volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                .value=${String(this._muted ? 0 : this._volume)}
                aria-label="Volume"
                @input=${this._onVolumeInput}
              />
            `}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "audio-player": AudioPlayer;
  }
}
