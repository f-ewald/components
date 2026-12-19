import { test, expect } from "@playwright/test";

test.describe("browser-time", () => {
  test("renders local time and refreshes its accessible relative-time tooltip", async ({ page }) => {
    await page.clock.install({ time: new Date("2026-07-21T12:00:00Z") });
    await page.goto("/");
    const host = page.getByTestId("browser-time-demo");
    const tooltipHost = host.locator("ui-tooltip");
    const tooltip = host.getByRole("tooltip");

    await host.evaluate(async (element) => {
      const component = element as HTMLElement & {
        datetime: string;
        updateComplete: Promise<boolean>;
      };
      component.datetime = "2026-07-21T11:58:00Z";
      await component.updateComplete;
    });

    const expectedTime = await host.evaluate(() => {
      return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(new Date("2026-07-21T11:58:00Z"));
    });
    await expect(host.locator("time")).toHaveText(expectedTime);
    await expect(host.locator("time")).toHaveAttribute("datetime", "2026-07-21T11:58:00.000Z");
    await expect(tooltipHost).toHaveAttribute("tabindex", "0");

    await tooltipHost.focus();
    await expect(tooltip).toBeVisible();
    await expect(tooltipHost).toHaveAccessibleDescription("2 minutes ago");

    await tooltipHost.blur();
    await page.clock.fastForward(60_000);
    await tooltipHost.focus();
    await expect(host.locator('[slot="content"]')).toHaveText("3 minutes ago");
    await expect(tooltipHost).toHaveAccessibleDescription("3 minutes ago");

    await page.keyboard.press("Escape");
    await expect(tooltip).toBeHidden();
  });

  test("preserves invalid input and accepts SQLite UTC timestamps", async ({ page }) => {
    await page.goto("/");
    const host = page.getByTestId("browser-time-demo");

    await host.evaluate(async (element) => {
      const component = element as HTMLElement & {
        datetime: string;
        updateComplete: Promise<boolean>;
      };
      component.datetime = "not-a-date";
      await component.updateComplete;
    });
    await expect(host).toHaveText("not-a-date");
    await expect(host.locator("time")).toHaveCount(0);

    await host.evaluate(async (element) => {
      const component = element as HTMLElement & {
        datetime: string;
        updateComplete: Promise<boolean>;
      };
      component.datetime = "2026-07-21 11:58:00";
      await component.updateComplete;
    });
    await expect(host.locator("time")).toHaveAttribute("datetime", "2026-07-21T11:58:00.000Z");
  });
});
