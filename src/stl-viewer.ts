import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { tokens } from "./tokens.js";
import { parseStl } from "./utils/stl.js";

const PITCH_LIMIT = 1.5;
const KEY_STEP = 0.2;

const VERTEX = `
attribute vec3 position;
attribute vec3 normal;
uniform vec3 rx, ry, rz;
uniform vec2 scale;
varying vec3 vNormal;
void main() {
  vec3 p = vec3(dot(rx, position), dot(ry, position), dot(rz, position));
  vNormal = vec3(dot(rx, normal), dot(ry, normal), dot(rz, normal));
  gl_Position = vec4(p.xy * scale, -p.z * 0.5, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform vec3 color;
varying vec3 vNormal;
void main() {
  // Light from the viewer, up and to the left; abs() lights faces of open or inside-out meshes too.
  float light = 0.3 + 0.7 * abs(dot(normalize(vNormal), normalize(vec3(-0.3, 0.45, 0.84))));
  gl_FragColor = vec4(color * light, 1.0);
}`;

interface GL {
  gl: WebGLRenderingContext;
  positions: WebGLBuffer;
  normals: WebGLBuffer;
  position: number;
  normal: number;
  rx: WebGLUniformLocation | null;
  ry: WebGLUniformLocation | null;
  rz: WebGLUniformLocation | null;
  scale: WebGLUniformLocation | null;
  color: WebGLUniformLocation | null;
}

/**
 * A small, dependency-free 3D preview of an STL model (binary or ASCII),
 * flat-shaded in one color with WebGL (no 3D library). It fetches `src` only when set, so
 * put it inside something opened on demand (e.g. a `modal-dialog`) rather than
 * in every row of a list. Drag, or focus it and use the arrow keys, to rotate.
 * The model is centered and scaled to fit, Z up, seen from slightly above.
 *
 * Set the color with `--stl-viewer-color` (default `--ui-primary`). The host
 * defaults to `20rem` tall and fills its container's width; size it with CSS.
 *
 * The whole file is downloaded before anything shows, so big files take a while.
 *
 * @element stl-viewer
 * @fires stl-load - The model parsed and drew; `detail.triangles` is its triangle count.
 * @fires stl-error - Loading or parsing failed; `detail.message` says why.
 */
@customElement("stl-viewer")
export class StlViewer extends LitElement {
  static override styles = [
    tokens,
    css`
      :host {
        --_color: var(--stl-viewer-color, var(--ui-primary, #4f46e5));
        display: block;
        position: relative;
        height: 20rem;
      }
      canvas {
        display: block;
        width: 100%;
        height: 100%;
        touch-action: none;
        cursor: grab;
        border-radius: var(--ui-radius-sm, 0.25rem);
      }
      canvas:active {
        cursor: grabbing;
      }
      canvas:focus-visible {
        outline: none;
        box-shadow: var(--ui-focus-ring, 0 0 0 3px rgb(79 70 229 / 0.35));
      }
      .status {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--ui-font-size-sm, 0.875rem);
        color: var(--ui-text-muted, #64748b);
        pointer-events: none;
      }
    `,
  ];

  /** URL of the STL file. Fetched with same-origin credentials whenever it changes. */
  @property() src = "";
  /** Accessible name of the preview. */
  @property() label = "3D model preview";

  @state() private _status: "idle" | "loading" | "ready" | "error" = "idle";
  @state() private _error = "";
  @query("canvas") private _canvas!: HTMLCanvasElement;

  private _gl?: GL;
  private _count = 0;
  private _upload?: { positions: Float32Array; normals: Float32Array };
  private _yaw = -0.6;
  private _pitch = 0.5;
  private _abort?: AbortController;
  private _frame?: number;
  private _drag?: { x: number; y: number };
  private _resize = new ResizeObserver(() => this._schedule());

  override connectedCallback(): void {
    super.connectedCallback();
    this._resize.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
    this._abort?.abort();
    if (this._frame) cancelAnimationFrame(this._frame);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has("src")) void this._load();
  }

  private async _load(): Promise<void> {
    this._abort?.abort();
    this._count = 0;
    this._gl?.gl.clear(this._gl.gl.COLOR_BUFFER_BIT);
    if (!this.src) {
      this._status = "idle";
      this._schedule();
      return;
    }
    const abort = (this._abort = new AbortController());
    this._status = "loading";
    try {
      const res = await fetch(this.src, { signal: abort.signal, credentials: "same-origin" });
      if (!res.ok) throw new Error(`Could not load the model (${res.status})`);
      const tris = parseStl(await res.arrayBuffer());
      if (abort.signal.aborted) return;
      if (!tris.length) throw new Error("The file has no triangles");
      this._prepare(tris);
      this._status = "ready";
      this._schedule();
      this.dispatchEvent(new CustomEvent("stl-load", { detail: { triangles: tris.length / 9 }, bubbles: true, composed: true }));
    } catch (e) {
      if (abort.signal.aborted) return;
      this._status = "error";
      this._error = e instanceof Error ? e.message : String(e);
      this._schedule();
      this.dispatchEvent(new CustomEvent("stl-error", { detail: { message: this._error }, bubbles: true, composed: true }));
    }
  }

  /** Centers the model on the origin, scales it to a unit radius and gives each corner its face normal. */
  private _prepare(tris: Float32Array): void {
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < tris.length; i++) {
      const a = i % 3;
      if (tris[i] < min[a]) min[a] = tris[i];
      if (tris[i] > max[a]) max[a] = tris[i];
    }
    const center = [0, 1, 2].map((a) => (min[a] + max[a]) / 2);
    const radius = Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]) / 2 || 1;
    for (let i = 0; i < tris.length; i++) tris[i] = (tris[i] - center[i % 3]) / radius;

    const normals = new Float32Array(tris.length);
    for (let o = 0; o < tris.length; o += 9) {
      const ux = tris[o + 3] - tris[o], uy = tris[o + 4] - tris[o + 1], uz = tris[o + 5] - tris[o + 2];
      const vx = tris[o + 6] - tris[o], vy = tris[o + 7] - tris[o + 1], vz = tris[o + 8] - tris[o + 2];
      const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      for (let k = 0; k < 9; k++) normals[o + k] = n[k % 3];
    }
    this._count = tris.length / 3;
    this._upload = { positions: tris, normals };
  }

  private _schedule = (): void => {
    if (this._frame === undefined) this._frame = requestAnimationFrame(() => this._draw());
  };

  /** Resolves `--_color` (any CSS color syntax) to RGB by painting one pixel. */
  private _readColor(): [number, number, number] {
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!probe) return [0.31, 0.27, 0.9];
    probe.fillStyle = getComputedStyle(this).getPropertyValue("--_color").trim() || "#4f46e5";
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
    return [r / 255, g / 255, b / 255];
  }

  /** Lazily sets up WebGL: one program, flat shading from per-corner face normals. */
  private _initGl(): GL | null {
    if (this._gl) return this._gl;
    // preserveDrawingBuffer keeps the frame readable for screenshots and tests.
    const gl = this._canvas.getContext("webgl", { antialias: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    const u = (name: string) => gl.getUniformLocation(program, name);
    this._gl = {
      gl,
      positions: gl.createBuffer()!,
      normals: gl.createBuffer()!,
      position: gl.getAttribLocation(program, "position"),
      normal: gl.getAttribLocation(program, "normal"),
      rx: u("rx"), ry: u("ry"), rz: u("rz"), scale: u("scale"), color: u("color"),
    };
    return this._gl;
  }

  private _draw(): void {
    this._frame = undefined;
    const canvas = this._canvas;
    if (!canvas || this._status !== "ready") return;
    const g = this._initGl();
    if (!g) {
      this._status = "error";
      this._error = "This browser can't show 3D previews (no WebGL)";
      return;
    }
    const { gl } = g;
    if (this._upload) {
      for (const [buffer, data] of [[g.positions, this._upload.positions], [g.normals, this._upload.normals]] as const) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      }
      this._upload = undefined;
    }
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // Z-up model: spin around Z (yaw), then tilt the camera up by pitch. Rows give screen x, screen up, nearness.
    const cy = Math.cos(this._yaw), sy = Math.sin(this._yaw);
    const cp = Math.cos(this._pitch), sp = Math.sin(this._pitch);
    gl.uniform3f(g.rx, cy, -sy, 0);
    gl.uniform3f(g.ry, sp * sy, sp * cy, cp);
    gl.uniform3f(g.rz, -cp * sy, -cp * cy, sp);
    const fit = 0.92 * Math.min(w, h);
    gl.uniform2f(g.scale, fit / w, fit / h);
    gl.uniform3f(g.color, ...this._readColor());
    for (const [buffer, at] of [[g.positions, g.position], [g.normals, g.normal]] as const) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
    }
    gl.drawArrays(gl.TRIANGLES, 0, this._count);
  }

  private _rotate(dYaw: number, dPitch: number): void {
    this._yaw += dYaw;
    this._pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, this._pitch + dPitch));
    this._schedule();
  }

  private _onPointerDown = (e: PointerEvent): void => {
    this._drag = { x: e.clientX, y: e.clientY };
    this._canvas.setPointerCapture(e.pointerId);
  };

  private _onPointerMove = (e: PointerEvent): void => {
    if (!this._drag) return;
    this._rotate((e.clientX - this._drag.x) * 0.01, (e.clientY - this._drag.y) * 0.01);
    this._drag = { x: e.clientX, y: e.clientY };
  };

  private _onPointerUp = (): void => {
    this._drag = undefined;
  };

  private _onKeyDown = (e: KeyboardEvent): void => {
    const step = { ArrowLeft: [-KEY_STEP, 0], ArrowRight: [KEY_STEP, 0], ArrowUp: [0, -KEY_STEP], ArrowDown: [0, KEY_STEP] }[e.key];
    if (!step) return;
    e.preventDefault();
    this._rotate(step[0], step[1]);
  };

  override render() {
    return html`
      <canvas
        role="img"
        tabindex="0"
        aria-label="${this.label}. Drag or use the arrow keys to rotate."
        @pointerdown=${this._onPointerDown}
        @pointermove=${this._onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @keydown=${this._onKeyDown}
      ></canvas>
      ${this._status === "loading"
        ? html`<div class="status" role="status">Loading model…</div>`
        : this._status === "error"
          ? html`<div class="status" role="alert">${this._error}</div>`
          : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "stl-viewer": StlViewer;
  }
}
