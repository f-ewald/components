import { test, expect, type Locator, type Page } from "@playwright/test";

/** Returns the current pan/zoom transform of a graph's scene group. */
async function transform(graph: Locator): Promise<string | null> {
  return graph.locator('svg[role="group"] > g').getAttribute("transform");
}

/** Returns the zoom factor of a transform string. */
function scale(value: string | null): number {
  return Number(value!.match(/scale\(([-\d.]+)\)/)![1]);
}

/** Returns each node's center in layout coordinates, keyed by id. */
async function positions(graph: Locator): Promise<Record<string, { x: number; y: number }>> {
  return graph.locator(".node").evaluateAll((nodes) =>
    Object.fromEntries(
      nodes.map((node) => {
        const [, x, y] = node.getAttribute("transform")!.match(/translate\(([-\d.]+),([-\d.]+)\)/)!;
        return [(node as SVGGElement).dataset.id!, { x: Number(x), y: Number(y) }];
      }),
    ),
  );
}

async function openDemo(page: Page): Promise<Locator> {
  await page.goto("/#dag-graph");
  const graph = page.locator("#dag-demo");
  await expect(graph.locator(".node")).toHaveCount(11);
  return graph;
}

test.describe("dag-graph", () => {
  test("draws every node, edge, icon, and legend entry, and fits a small graph into view", async ({ page }) => {
    const graph = await openDemo(page);

    await expect(graph.locator('svg[role="group"]')).toHaveAttribute("aria-label", "Package dependencies: 11 nodes, 14 edges");
    await expect(graph.locator(".edge")).toHaveCount(14);
    await expect(graph.locator(".node .icon svg")).toHaveCount(11);
    await expect(graph.locator(".legend li")).toHaveText(["Service", "Library", "External package", "Unknown"]);
    // The cycle auth-lib → config-lib → metrics-lib → auth-lib is closed by exactly one backward, dashed edge.
    await expect(graph.locator(".edge.backward")).toHaveCount(1);
    await expect(graph.locator('.edge[data-source="api-gateway"][data-target="legacy-tool"]')).toHaveClass(/muted/);
    await expect(graph.locator('.edge[data-source="api-gateway"][data-target="legacy-tool"]')).toHaveClass(/dashed/);
    await expect(graph.locator('.edge[data-source="api-gateway"][data-target="legacy-tool"]')).toHaveCSS("opacity", "0.55");
    await expect(graph.locator('.edge[data-source="api-gateway"][data-target="legacy-tool"]')).toHaveCSS("stroke-dasharray", "4px, 3px");
    await expect(graph.locator('.node[data-id="requests"]')).toHaveClass(/dashed/);
    await expect(graph.locator('.node[data-id="legacy-tool"]')).toHaveClass(/muted/);
    await expect(graph.locator('.node[data-id="api-gateway"]')).toHaveClass(/selected/);

    const canvas = (await graph.locator('svg[role="group"]').boundingBox())!;
    for (const box of await graph.locator(".node rect").evaluateAll((rects) =>
      rects.map((rect) => rect.getBoundingClientRect().toJSON() as DOMRect),
    )) {
      expect(box.left).toBeGreaterThanOrEqual(canvas.x);
      expect(box.right).toBeLessThanOrEqual(canvas.x + canvas.width);
    }
  });

  test("clicking or pressing Enter on a node selects it and fires node-select", async ({ page }) => {
    const graph = await openDemo(page);
    const auth = graph.locator('.node[data-id="auth-lib"]');

    await auth.click();
    await expect(auth).toHaveAttribute("aria-pressed", "true");
    await expect(graph).toHaveAttribute("selected", "auth-lib");
    await expect(page.getByTestId("dag-output")).toHaveText("auth-lib");

    const requests = graph.locator('.node[data-id="requests"]');
    await requests.focus();
    await page.keyboard.press("Enter");
    await expect(requests).toHaveClass(/selected/);
    await expect(auth).toHaveAttribute("aria-pressed", "false");
    await expect(page.getByTestId("dag-output")).toHaveText("requests");
  });

  test("dragging pans without selecting, and only Ctrl/⌘ + wheel zooms", async ({ page }) => {
    const graph = await openDemo(page);
    const before = await transform(graph);
    const box = (await graph.locator('.node[data-id="auth-lib"]').boundingBox())!;

    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2 + 30, { steps: 5 });
    await page.mouse.up();
    await expect(graph).toHaveAttribute("selected", "api-gateway");
    const panned = await transform(graph);
    expect(panned).not.toBe(before);
    expect(scale(panned)).toBe(scale(before));

    // A plain wheel scrolls the page instead of zooming, so the graph may move away from the pointer.
    await page.mouse.wheel(0, 200);
    expect(await transform(graph)).toBe(panned);
    await graph.locator('svg[role="group"]').scrollIntoViewIfNeeded();
    const canvas = (await graph.locator('svg[role="group"]').boundingBox())!;
    await page.mouse.move(canvas.x + canvas.width / 2, canvas.y + canvas.height / 2);
    await page.keyboard.down("Control");
    await page.mouse.wheel(0, -100);
    await page.keyboard.up("Control");
    await expect.poll(async () => scale(await transform(graph))).toBeGreaterThan(scale(panned));
  });

  test("keyboard and methods pan, zoom, fit, and center", async ({ page }) => {
    const graph = await openDemo(page);
    const fitted = await transform(graph);

    await graph.locator('svg[role="group"]').focus();
    await page.keyboard.press("ArrowLeft");
    expect(await transform(graph)).not.toBe(fitted);
    await page.keyboard.press("0");
    expect(await transform(graph)).toBe(fitted);
    await page.keyboard.press("+");
    expect(scale(await transform(graph))).toBeCloseTo(scale(fitted) * 1.25);

    await graph.locator('icon-button[data-control="zoom-out"]').click();
    await expect.poll(async () => scale(await transform(graph))).toBeCloseTo(scale(fitted));
    await graph.locator('icon-button[data-control="fit"]').click();
    await expect.poll(() => transform(graph)).toBe(fitted);
    await graph.locator('icon-button[data-control="zoom-in"]').click();
    await graph.locator('icon-button[data-control="center"]').click();
    // Center puts the selected node in the middle of the canvas at 100%.
    const canvas = (await graph.locator('svg[role="group"]').boundingBox())!;
    const node = (await graph.locator('.node[data-id="api-gateway"] rect').boundingBox())!;
    expect(Math.abs(node.x + node.width / 2 - (canvas.x + canvas.width / 2))).toBeLessThan(2);
    expect(Math.abs(node.y + node.height / 2 - (canvas.y + canvas.height / 2))).toBeLessThan(2);
  });

  test("hiding and showing the graph keeps its view", async ({ page }) => {
    const graph = await openDemo(page);
    await graph.locator('svg[role="group"]').focus();
    await page.keyboard.press("ArrowLeft");
    const panned = await transform(graph);
    // Two frames let the ResizeObserver report the new size.
    const settle = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));

    // Like an inactive tab panel, which measures 0×0.
    await graph.evaluate((element: HTMLElement) => (element.style.display = "none"));
    await settle();
    await graph.evaluate((element: HTMLElement) => (element.style.display = ""));
    await settle();

    expect(await transform(graph)).toBe(panned);
  });

  test("the direction control flips the flow and fires direction-change", async ({ page }) => {
    const graph = await openDemo(page);
    let layout = await positions(graph);
    expect(layout["http-utils"].x).toBeGreaterThan(layout["auth-lib"].x);

    const toggle = graph.locator('icon-button[data-control="direction"]');
    await expect(toggle).toHaveAttribute("label", "Lay out top to bottom");
    await toggle.click();
    await expect(graph).toHaveAttribute("direction", "TB");
    await expect(page.getByTestId("dag-direction-output")).toHaveText("TB");
    await expect(toggle).toHaveAttribute("label", "Lay out left to right");
    layout = await positions(graph);
    expect(layout["http-utils"].y).toBeGreaterThan(layout["auth-lib"].y);
  });

  test("controls choose which toolbar buttons are shown", async ({ page }) => {
    const graph = await openDemo(page);
    const shown = () => graph.locator(".toolbar icon-button").evaluateAll((buttons) =>
      buttons.map((button) => (button as HTMLElement).dataset.control),
    );
    expect(await shown()).toEqual(["zoom-in", "zoom-out", "fit", "center", "direction"]);

    await page.getByTestId("dag-control-zoom").click();
    await page.getByTestId("dag-control-direction").click();
    await expect.poll(shown).toEqual(["fit", "center"]);
    await expect(graph).toHaveAttribute("controls", "fit center");

    await page.getByTestId("dag-control-fit").click();
    await page.getByTestId("dag-control-center").click();
    await expect(graph.locator(".toolbar")).toHaveCount(0);
  });

  test("static presents a fitted picture without panning, zooming, or toolbar, but keeps selection", async ({
    page,
  }) => {
    const graph = await openDemo(page);
    const fitted = await transform(graph);
    await graph.locator('icon-button[data-control="zoom-in"]').click();
    expect(await transform(graph)).not.toBe(fitted);

    await page.getByTestId("dag-static").click();
    await expect(graph).toHaveAttribute("static", "");
    await expect.poll(() => transform(graph)).toBe(fitted);
    await expect(graph.locator(".toolbar")).toHaveCount(0);
    await expect(graph.locator('svg[role="group"]')).not.toHaveAttribute("tabindex");

    const box = (await graph.locator('.node[data-id="grpcio"]').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 80, box.y + 40, { steps: 5 });
    await page.mouse.up();
    await page.keyboard.down("Control");
    await page.mouse.wheel(0, -100);
    await page.keyboard.up("Control");
    expect(await transform(graph)).toBe(fitted);

    await graph.locator('.node[data-id="grpcio"]').click();
    await expect(page.getByTestId("dag-output")).toHaveText("grpcio");

    await page.getByTestId("dag-static").click();
    await expect(graph.locator(".toolbar icon-button")).toHaveCount(5);
  });

  test("highlighted nodes and edges, kind colors, and custom properties are configurable", async ({ page }) => {
    const graph = await openDemo(page);

    await page.getByTestId("dag-cycle").click();
    await expect(graph.locator(".edge.highlighted")).toHaveCount(3);
    await expect(graph.locator(".node.highlighted")).toHaveCount(3);

    // Highlighting overrides muted edge opacity, and muted edge labels fade too.
    await graph.evaluate((element: HTMLElement & { edges: Array<Record<string, unknown>> }) => {
      element.edges = element.edges.map((edge) =>
        edge.source === "api-gateway" && edge.target === "legacy-tool"
          ? { ...edge, label: "optional", highlighted: true }
          : edge,
      );
    });
    await expect(graph.locator('.edge[data-source="api-gateway"][data-target="legacy-tool"]')).toHaveCSS("opacity", "1");
    await expect(graph.locator('.edge-label[data-source="api-gateway"][data-target="legacy-tool"]')).toHaveClass(/muted/);
    await page.getByTestId("dag-cycle").click();
    await page.getByTestId("dag-cycle").click();

    const service = graph.locator('.node[data-id="api-gateway"] .icon');
    await expect(service).toHaveCSS("color", "rgb(66, 105, 208)");
    await page.getByTestId("dag-colors").click();
    await expect(service).toHaveCSS("color", "rgb(255, 114, 92)");
    await expect(graph.locator(".node.selected rect")).toHaveCSS("stroke", "rgb(255, 138, 183)");
  });

  test("edge labels get room in the layout, and weights scale edge thickness", async ({ page }) => {
    const graph = await openDemo(page);
    const edge = (source: string, target: string) =>
      graph.locator(`.edge[data-source="${source}"][data-target="${target}"]`);
    await expect(graph.locator(".edge-label")).toHaveCount(0);
    await expect(edge("api-gateway", "auth-lib")).toHaveCSS("stroke-width", "1px");

    await page.getByTestId("dag-labels").click();
    await expect(graph.locator(".edge-label text")).toHaveText([">=1.60", "~=6.0", ">=4.21", "^2.31"]);
    const layout = await positions(graph);
    const label = graph.locator('.edge-label[data-source="http-utils"]');
    const [, x] = (await label.getAttribute("transform"))!.match(/translate\(([-\d.]+),/)!;
    expect(Number(x)).toBeGreaterThan(layout["http-utils"].x);
    expect(Number(x)).toBeLessThan(layout["requests"].x);
    await expect(label.locator("title")).toHaveText("http-utils → requests: ^2.31");

    await page.getByTestId("dag-weights").click();
    await expect(edge("api-gateway", "auth-lib")).toHaveCSS("stroke-width", "6px");
    await expect(edge("api-gateway", "legacy-tool")).toHaveCSS("stroke-width", "1px");
    await expect(edge("http-utils", "requests").locator("title")).toHaveText(
      "http-utils → requests: ^2.31 (weight 15)",
    );
    await expect(edge("api-gateway", "auth-lib")).toHaveAttribute("marker-end", "url(#arrow-17)");

    // Highlighting adds a pixel on top of the weight, and labels on the hovered node's edges stay legible.
    await page.getByTestId("dag-cycle").click();
    await expect(edge("auth-lib", "config-lib")).toHaveCSS("stroke-width", "2.5px");
    await graph.locator('.node[data-id="http-utils"]').hover();
    await expect(label).toHaveCSS("opacity", "1");
    await expect(graph.locator('.edge-label[data-source="grpcio"]')).toHaveCSS("opacity", "0.25");
  });

  for (const [theme, start, end, toolbar] of [
    ["light", "rgb(255, 255, 255)", "rgb(255, 255, 255)", "none"],
    ["gradient", "rgb(248, 250, 252)", "rgb(241, 245, 249)", "linear-gradient"],
  ]) {
    test(`follows the ${theme} theme's secondary-button gloss on nodes and the toolbar`, async ({ page }) => {
      await page.goto(`/?theme=${theme}#dag-graph`);
      const graph = page.locator("#dag-demo");
      await expect(graph.locator(".node")).toHaveCount(11);

      await expect(graph.locator('.node[data-id="auth-lib"] rect')).toHaveCSS("fill", 'url("#node-fill")');
      await expect(graph.locator(".gloss-start")).toHaveCSS("stop-color", start);
      await expect(graph.locator(".gloss-end")).toHaveCSS("stop-color", end);
      expect(
        await graph.locator(".toolbar").evaluate((element) => getComputedStyle(element).backgroundImage),
      ).toContain(toolbar);
    });
  }

  test("edge color and tooltip customize edge stroke, arrowhead, label, and title", async ({ page }) => {
    const graph = await openDemo(page);
    await graph.evaluate((element: HTMLElement & { edges: Array<Record<string, unknown>> }) => {
      element.edges = element.edges.map((edge) => {
        if (edge.source === "api-gateway" && edge.target === "auth-lib") {
          return { ...edge, label: "HARD", color: "#dc2626", tooltip: "api-gateway → auth-lib: HARD (25/25)" };
        }
        return edge;
      });
    });

    const edge = graph.locator('.edge[data-source="api-gateway"][data-target="auth-lib"]');
    const label = graph.locator('.edge-label[data-source="api-gateway"][data-target="auth-lib"]');
    await expect(edge).toHaveClass(/colored/);
    await expect(edge).toHaveCSS("stroke", "rgb(220, 38, 38)");
    await expect(edge.locator("title")).toHaveText("api-gateway → auth-lib: HARD (25/25)");
    await expect(label.locator("text")).toHaveCSS("fill", "rgb(220, 38, 38)");
    await expect(label.locator("title")).toHaveText("api-gateway → auth-lib: HARD (25/25)");
    const marker = await edge.getAttribute("marker-end");
    expect(marker).toBe("url(#arrow-c0)");
    await expect(graph.locator("#arrow-c0 path")).toHaveCSS("fill", "rgb(220, 38, 38)");

    // Highlighting takes precedence over custom edge color.
    await graph.evaluate((element: HTMLElement & { edges: Array<Record<string, unknown>> }) => {
      element.edges = element.edges.map((e) =>
        e.source === "api-gateway" && e.target === "auth-lib" ? { ...e, highlighted: true } : e,
      );
    });
    await expect(edge).not.toHaveClass(/colored/);
    await expect(edge).toHaveAttribute("marker-end", "url(#arrow-highlighted)");
  });

  test("node badge renders a circular corner badge with custom color and tooltip", async ({ page }) => {
    const graph = await openDemo(page);
    await graph.evaluate((element: HTMLElement & { nodes: Array<Record<string, unknown>> }) => {
      element.nodes = element.nodes.map((node) => {
        if (node.id === "api-gateway") {
          return { ...node, badge: { text: "0", color: "#dc2626", title: "Ring 0" } };
        }
        if (node.id === "auth-lib") {
          return { ...node, badge: { text: "2" } };
        }
        return node;
      });
    });

    const gateway = graph.locator('.node[data-id="api-gateway"]');
    const badge = gateway.locator(".node-badge");
    await expect(badge).toHaveCount(1);
    await expect(badge.locator("text")).toHaveText("0");
    await expect(badge.locator("circle")).toHaveCSS("fill", "rgb(220, 38, 38)");
    await expect(badge.locator("title")).toHaveText("Ring 0");
    await expect(gateway).toHaveAttribute("aria-label", "api-gateway, Ring 0 (Service)");

    const authBadge = graph.locator('.node[data-id="auth-lib"] .node-badge');
    await expect(authBadge).toHaveCount(1);
    await expect(authBadge.locator("text")).toHaveText("2");
    await expect(graph.locator('.node[data-id="config-lib"] .node-badge')).toHaveCount(0);
  });

  test("node sublabel renders a second row in lighter text and grows the node height", async ({ page }) => {
    const graph = await openDemo(page);
    await graph.evaluate((element: HTMLElement & { nodes: Array<Record<string, unknown>> }) => {
      element.nodes = element.nodes.map((node) =>
        node.id === "auth-lib" ? { ...node, sublabel: "2× → +12 ms p99 (+15%)" } : node,
      );
    });

    const auth = graph.locator('.node[data-id="auth-lib"]');
    await expect(auth.locator(".sublabel")).toHaveText("2× → +12 ms p99 (+15%)");
    await expect(auth.locator("rect")).toHaveAttribute("height", "38");
    await expect(auth).toHaveAttribute("aria-label", "auth-lib — 2× → +12 ms p99 (+15%) (Library)");
    await expect(graph.locator('.node[data-id="config-lib"] rect')).toHaveAttribute("height", "24");
    await expect(graph.locator('.node[data-id="config-lib"] .sublabel')).toHaveCount(0);
  });

  test("node meter renders an inline horizontal bar with outlined label and grows node height", async ({ page }) => {
    const graph = await openDemo(page);
    await graph.evaluate((element: HTMLElement & { nodes: Array<Record<string, unknown>> }) => {
      element.nodes = element.nodes.map((node) =>
        node.id === "auth-lib"
          ? {
              ...node,
              meter: { value: 38.4, max: 100, label: "+39%", color: "#0d9488", title: "If 2× slower: +38.4%" },
            }
          : node,
      );
    });

    const auth = graph.locator('.node[data-id="auth-lib"]');
    const meter = auth.locator(".node-meter");
    await expect(meter).toHaveCount(1);
    await expect(auth.locator("rect").first()).toHaveAttribute("height", "38");
    await expect(meter.locator(".meter-label")).toHaveText("+39%");
    await expect(meter.locator(".meter-fill")).toHaveCSS("fill", "rgb(13, 148, 136)");
    const trackWidth = Number(await meter.locator(".meter-track").getAttribute("width"));
    const fillWidth = Number(await meter.locator(".meter-fill").getAttribute("width"));
    expect(fillWidth / trackWidth).toBeCloseTo(0.384, 2);
    await expect(auth).toHaveAttribute("aria-label", "auth-lib — If 2× slower: +38.4% (Library)");
  });

  test("uniform-width matches every node to the widest label up to max-node-width while keeping height dynamic", async ({
    page,
  }) => {
    const graph = await openDemo(page);
    await graph.evaluate((element: HTMLElement & {
      uniformWidth: boolean;
      maxNodeWidth: number;
      nodes: Array<Record<string, unknown>>;
    }) => {
      element.uniformWidth = true;
      element.maxNodeWidth = 140;
      element.nodes = element.nodes.map((node) =>
        node.id === "auth-lib" ? { ...node, meter: { value: 50, max: 100, label: "+50%" } } : node,
      );
    });

    const widths = await graph.locator(".node > rect").evaluateAll((rects) =>
      rects.map((rect) => Number(rect.getAttribute("width"))),
    );
    expect(new Set(widths).size).toBe(1);
    expect(widths[0]).toBeLessThanOrEqual(140);
    await expect(graph.locator('.node[data-id="auth-lib"] > rect')).toHaveAttribute("height", "38");
    await expect(graph.locator('.node[data-id="config-lib"] > rect')).toHaveAttribute("height", "24");
  });

  test("toolbar slot renders custom controls alongside built-in controls with a divider", async ({ page }) => {
    const graph = await openDemo(page);
    await expect(graph.locator(".toolbar-divider")).toHaveCount(0);

    await graph.evaluate((element: HTMLElement) => {
      const button = document.createElement("button");
      button.slot = "toolbar";
      button.textContent = "p99";
      element.append(button);
    });

    await expect(graph.locator(".toolbar-divider")).toHaveCount(1);
    await expect(graph.locator('button[slot="toolbar"]')).toBeVisible();
  });

  test("nodes use roving tabindex and arrow keys move focus between nodes", async ({ page }) => {
    const graph = await openDemo(page);
    await expect(graph.locator('.node[tabindex="0"]')).toHaveCount(1);
    await expect(graph.locator('.node[data-id="api-gateway"]')).toHaveAttribute("tabindex", "0");

    const gateway = graph.locator('.node[data-id="api-gateway"]');
    await gateway.focus();
    await page.keyboard.press("ArrowRight");
    await expect(graph.locator('.node[tabindex="0"]')).toHaveCount(1);
    await expect(gateway).toHaveAttribute("tabindex", "-1");
    await page.keyboard.press("Home");
    await expect(graph.locator(".node").first()).toHaveAttribute("tabindex", "0");
    await page.keyboard.press("End");
    await expect(graph.locator(".node").last()).toHaveAttribute("tabindex", "0");
  });

  test("shows the empty slot when there are no nodes", async ({ page }) => {
    await page.goto("/#dag-graph");
    const empty = page.locator("#dag-empty");

    await expect(empty.locator(".node")).toHaveCount(0);
    await expect(empty.locator('svg[role="group"]')).toHaveAttribute("aria-label", "Empty graph: 0 nodes, 0 edges");
    await expect(empty.getByText("Select a package to see its dependencies.")).toBeVisible();
  });

  test("resumes measuring after the graph is removed and reattached", async ({ page }) => {
    const graph = await openDemo(page);
    await graph.evaluate((element: HTMLElement & { isStatic: boolean }) => {
      element.style.display = "block";
      element.style.width = "300px";
      element.style.height = "240px";
      element.isStatic = true;
    });
    await expect(graph.locator('svg[role="group"]')).toBeVisible();
    const before = await transform(graph);

    await graph.evaluate((element: HTMLElement) => {
      element.remove();
      element.style.width = "600px";
      document.body.append(element);
    });
    await expect.poll(() => transform(graph)).not.toBe(before);
  });
});
