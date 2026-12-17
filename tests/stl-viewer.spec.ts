import { test, expect, type Locator } from "@playwright/test";

/** Counts painted (non-transparent) pixels on the viewer's canvas. */
const painted = (viewer: Locator) =>
  viewer.locator("canvas").evaluate((c: HTMLCanvasElement) => {
    const copy = Object.assign(document.createElement("canvas"), { width: c.width, height: c.height });
    const ctx = copy.getContext("2d")!;
    ctx.drawImage(c, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i]) n++;
    return n;
  });

const snapshot = (viewer: Locator) => viewer.locator("canvas").evaluate((c: HTMLCanvasElement) => c.toDataURL());

test.describe("stl-viewer", () => {
  test("draws a binary model and rotates with the arrow keys", async ({ page }) => {
    await page.goto("/");
    const viewer = page.locator("#stl-viewer-demo");
    await expect.poll(() => painted(viewer)).toBeGreaterThan(1000);
    const before = await snapshot(viewer);
    await viewer.locator("canvas").focus();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => snapshot(viewer)).not.toBe(before);
    await expect(viewer.getByRole("img", { name: /Stepped pyramid\. Drag or use the arrow keys/ })).toBeVisible();
  });

  test("draws an ASCII model", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => painted(page.locator("#stl-viewer-ascii"))).toBeGreaterThan(500);
  });

  test("rotates by dragging", async ({ page }) => {
    await page.goto("/");
    const viewer = page.locator("#stl-viewer-demo");
    await expect.poll(() => painted(viewer)).toBeGreaterThan(1000);
    const before = await snapshot(viewer);
    await viewer.scrollIntoViewIfNeeded();
    const box = (await viewer.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2 + 20, { steps: 4 });
    await page.mouse.up();
    await expect.poll(() => snapshot(viewer)).not.toBe(before);
  });

  test("reports a file that isn't a model", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#stl-viewer-broken").getByRole("alert")).toHaveText("The file has no triangles");
  });

  test("reports a failed request", async ({ page }) => {
    await page.route("**/missing.stl", (route) => route.fulfill({ status: 404, body: "" }));
    await page.goto("/");
    await page.locator("#stl-viewer-broken").evaluate((el) => el.setAttribute("src", "/missing.stl"));
    await expect(page.locator("#stl-viewer-broken").getByRole("alert")).toHaveText("Could not load the model (404)");
  });

  test("parseStl reads binary and ASCII and ignores a 'solid' header on binary", async ({ page }) => {
    await page.goto("/");
    const result = await page.evaluate(async () => {
      const { parseStl } = await import("/src/utils/stl.ts");
      const buf = new ArrayBuffer(84 + 50);
      new Uint8Array(buf).set(new TextEncoder().encode("solid but binary"));
      const view = new DataView(buf);
      view.setUint32(80, 1, true);
      [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach((v, k) => view.setFloat32(84 + 12 + k * 4, v, true));
      const ascii = new TextEncoder().encode("solid x\nfacet normal 0 0 1\nouter loop\nvertex 1 2 3\nvertex 4 5 6\nvertex 7 8 9e0\nendloop\nendfacet\nendsolid x");
      return [Array.from(parseStl(buf)), Array.from(parseStl(ascii.buffer as ArrayBuffer)), parseStl(new ArrayBuffer(0)).length];
    });
    expect(result).toEqual([[1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9], 0]);
  });
});
