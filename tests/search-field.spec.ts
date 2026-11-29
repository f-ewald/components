import { test, expect } from "@playwright/test";

test.describe("search-field", () => {
  test("filters on every keystroke and clears with the button and Escape", async ({ page }) => {
    await page.goto("/");
    const el = page.locator("#search-field-demo");
    const input = el.locator("input");
    const results = page.locator("#search-field-results li");

    await expect(results).toHaveCount(7);
    await expect(el.locator(".clear-button")).toHaveCount(0);

    await input.pressSequentially("ap");
    await expect(results).toHaveText(["Apple", "Apricot"]);
    await expect(el).toHaveAttribute("value", "ap");

    await el.getByRole("button", { name: "Clear search" }).click();
    await expect(input).toHaveValue("");
    await expect(input).toBeFocused();
    await expect(results).toHaveCount(7);

    await input.fill("berry");
    await expect(results).toHaveText(["Blueberry"]);
    await input.press("Escape");
    await expect(input).toHaveValue("");
    await expect(results).toHaveCount(7);
  });

  test("exposes a labelled searchbox", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("searchbox", { name: "Filter fruit" })).toBeVisible();
  });

  test("size=lg renders a 3rem field", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#search-field-lg-demo input")).toHaveCSS("height", "48px");
    await expect(page.locator("#search-field-demo input")).toHaveCSS("height", "32px");
  });
});
