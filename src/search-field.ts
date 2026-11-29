import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { tokens } from "./tokens.js";
import { iconMagnifyingGlass, iconX } from "./icons.js";

/**
 * Inline search box for filtering content already on the page as the user
 * types: a native `<input type="search">` with a leading magnifying glass and
 * a trailing clear button. Unlike `autocomplete-input` it has no dropdown, no
 * minimum length and no debounce — every keystroke fires `input`, so a
 * consumer can re-filter a local list immediately.
 *
 * Clearing (the ✕ button or `Escape`) empties the field, fires `input` with
 * an empty value, and keeps focus in the field.
 *
 * @element search-field
 * @fires input - Fires on every keystroke and on clear; detail: { value: string }.
 */
@customElement("search-field")
export class SearchField extends LitElement {
  /** Current query text. */
  @property({ reflect: true }) value = "";
  /** Placeholder text shown when empty. */
  @property() placeholder = "Search…";
  /** Accessible name for the input (there is no visible label). */
  @property() label = "Search";
  /** Accessible name for the clear button. */
  @property({ attribute: "clear-label" }) clearLabel = "Clear search";
  /** `lg` for a prominent, page-level search (3rem tall, larger text); `md` (default) matches other form fields. */
  @property({ reflect: true }) size: "md" | "lg" = "md";

  @query("input") private _input!: HTMLInputElement;

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
      }
      .field-shell {
        position: relative;
      }
      input {
        display: block;
        box-sizing: border-box;
        width: 100%;
        height: 2rem;
        padding: 0.5rem 2rem;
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
        font-size: var(--ui-font-size, 0.875rem);
        line-height: var(--ui-line-height-tight, 1.25);
        color: var(--ui-text, #0f172a);
        background: var(--ui-surface, #ffffff);
        border: var(--ui-border-width, 1px) solid var(--ui-border, #e2e8f0);
        border-radius: var(--ui-radius-sm, 0.25rem);
        appearance: none;
      }
      /* The component draws its own clear button. */
      input::-webkit-search-cancel-button,
      input::-webkit-search-decoration {
        appearance: none;
      }
      input:focus-visible {
        outline: none;
        border-color: var(--ui-primary, #4f46e5);
        box-shadow: var(--ui-focus-ring, 0 0 0 3px rgb(79 70 229 / 0.35));
      }
      .field-icon {
        position: absolute;
        top: 50%;
        left: 0.625rem;
        display: inline-flex;
        line-height: 0;
        transform: translateY(-50%);
        color: var(--ui-text-muted, #64748b);
        pointer-events: none;
      }
      .clear-button {
        position: absolute;
        top: 0;
        right: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 2rem;
        height: 2rem;
        /* Keeps the hover background inside the input's 1px border. */
        padding: 1px;
        background-clip: content-box;
        border: 0;
        border-radius: var(--ui-radius-sm, 0.25rem);
        color: var(--ui-text-muted, #64748b);
        background-color: transparent;
        cursor: pointer;
        line-height: 0;
      }
      .clear-button:hover {
        color: var(--ui-text, #0f172a);
        background-color: var(--ui-surface-muted, #f8fafc);
      }
      .clear-button:focus-visible {
        outline: none;
        box-shadow: var(--ui-focus-ring, 0 0 0 3px rgb(79 70 229 / 0.35));
      }
      :host([size="lg"]) input {
        height: 3rem;
        padding: 0 3rem;
        font-size: var(--ui-font-size-lg, 1rem);
        border-radius: var(--ui-radius, 0.5rem);
      }
      :host([size="lg"]) .field-icon {
        left: 1rem;
      }
      :host([size="lg"]) .clear-button {
        width: 3rem;
        height: 3rem;
        border-radius: var(--ui-radius, 0.5rem);
      }
      @media (forced-colors: active) {
        input:focus-visible,
        .clear-button:focus-visible {
          outline: 2px solid CanvasText;
          outline-offset: 2px;
          box-shadow: none;
        }
      }
    `,
  ];

  /** Moves focus into the search input. */
  override focus(options?: FocusOptions): void {
    this._input?.focus(options);
  }

  private _emit(): void {
    this.dispatchEvent(
      new CustomEvent("input", { detail: { value: this.value }, bubbles: true, composed: true }),
    );
  }

  private _onInput(e: Event): void {
    // Stop the composed native event so consumers only see our CustomEvent with `detail.value`.
    e.stopPropagation();
    this.value = (e.target as HTMLInputElement).value;
    this._emit();
  }

  private _onKeydown(e: KeyboardEvent): void {
    if (e.key === "Escape" && this.value) {
      e.preventDefault();
      this._clear();
    }
  }

  private _clear(): void {
    this.value = "";
    this._input.value = "";
    this._input.focus();
    this._emit();
  }

  override render() {
    return html`
      <div class="field-shell">
        <span class="field-icon" aria-hidden="true">${this.size === "lg" ? iconMagnifyingGlass(18) : iconMagnifyingGlass(14)}</span>
        <input
          type="search"
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.label}
          autocomplete="off"
          spellcheck="false"
          @input=${this._onInput}
          @keydown=${this._onKeydown}
        />
        ${this.value
          ? html`<button
              type="button"
              class="clear-button"
              aria-label=${this.clearLabel}
              title=${this.clearLabel}
              @click=${this._clear}
            >
              ${iconX(18)}
            </button>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "search-field": SearchField;
  }
}
