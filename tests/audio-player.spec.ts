import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test.describe("audio-player", () => {
  test("toggles play/pause, fires play/pause events, and exposes seek/volume controls", async ({
    page,
  }) => {
    await page.goto("/");
    const player = page.locator("#audio-player-demo");
    const playButton = player.getByRole("button", { name: "Play", exact: true });
    const log = page.locator("#audio-player-log");

    // Total time resolves to the known 8s sample duration once metadata loads.
    await expect(player.locator(".time").last()).toHaveText("0:08", { timeout: 10000 });

    await expect(player.locator('input[aria-label="Seek"]')).toBeVisible();
    await expect(player.locator('input[aria-label="Volume"]')).toHaveJSProperty("value", "1");

    await playButton.click();
    await expect(player.getByRole("button", { name: "Pause", exact: true })).toBeVisible();
    await expect(log).toHaveText("play");

    await player.getByRole("button", { name: "Pause", exact: true }).click();
    await expect(playButton).toBeVisible();
    await expect(log).toHaveText("pause");
  });

  test("mute toggle flips the speaker icon's accessible name", async ({ page }) => {
    await page.goto("/");
    const player = page.locator("#audio-player-demo");
    const muteButton = player.getByRole("button", { name: "Mute", exact: true });

    await expect(muteButton).toBeVisible();
    await muteButton.click();
    await expect(player.getByRole("button", { name: "Unmute", exact: true })).toBeVisible();
  });

  test("a failed load offers a retry that recovers, and reports why", async ({ page }) => {
    let broken = true;
    const sample = readFileSync("demo/assets/audio-player/sample.mp3");
    await page.route("**/flaky.mp3", (route) =>
      broken
        ? route.fulfill({ status: 404, body: "" })
        : route.fulfill({ status: 200, contentType: "audio/mpeg", body: sample }),
    );
    await page.goto("/");
    const player = page.locator("#audio-player-demo");
    await expect(player.locator(".time").last()).toHaveText("0:08", { timeout: 10000 });
    await player.evaluate((el: any) => {
      el.addEventListener("audio-error", (e: CustomEvent) => (el.dataset.code = String(e.detail.code)));
      el.src = "/flaky.mp3";
    });

    await expect(player.getByRole("alert")).toHaveText("Unable to load audio");
    await expect(player).toHaveAttribute("data-code", "4");
    await expect(player.getByRole("link", { name: "Open file" })).toHaveAttribute("href", /\/flaky\.mp3$/);

    broken = false;
    await player.getByRole("button", { name: "Try again" }).click();
    await expect(player.getByRole("button", { name: "Pause", exact: true })).toBeVisible();
    await expect(player.getByRole("alert")).toHaveCount(0);
  });

  test("a new src clears an earlier failure, and only web addresses are linked", async ({ page }) => {
    await page.goto("/");
    const player = page.locator("#audio-player-demo");
    await expect(player.locator(".time").last()).toHaveText("0:08", { timeout: 10000 });
    const sample = await player.evaluate((el: any) => el.src);

    await player.evaluate((el: any) => (el.src = "javascript:alert(1)"));
    await expect(player.getByRole("alert")).toBeVisible();
    await expect(player.getByRole("link")).toHaveCount(0);

    // With preload="none" nothing loads yet, so only the new src can clear the message.
    await player.evaluate((el: any, src) => {
      el.preload = "none";
      el.src = src;
    }, sample);
    await expect(player.getByRole("alert")).toHaveCount(0);
    await expect(player.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  });

  test("on narrow screens the seek bar gets its own row", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/");
    const player = page.locator("#audio-player-demo");
    const seek = await player.locator('input[aria-label="Seek"]').boundingBox();
    const play = await player.getByRole("button", { name: "Play", exact: true }).boundingBox();

    expect(seek!.width).toBeGreaterThan(200);
    expect(seek!.y + seek!.height).toBeLessThanOrEqual(play!.y + 1);
    await expect(player.locator('input[aria-label="Volume"]')).toBeHidden();
  });
});
