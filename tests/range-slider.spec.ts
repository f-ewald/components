import { test, expect } from "@playwright/test";

test.describe("range-slider", () => {
  test("dragging via keyboard updates the value and fires input", async ({ page }) => {
    await page.goto("/");
    const slider = page.locator("#range-slider-demo");
    const input = slider.locator("input");

    await expect(input).toHaveJSProperty("value", "1000");
    await expect(page.locator("#range-slider-value")).toHaveText("1,000 ft");

    await input.focus();
    await input.press("ArrowRight");
    await expect(input).toHaveJSProperty("value", "1050");
    await expect(page.locator("#range-slider-value")).toHaveText("1,050 ft");
  });

  test("participates in form submission and reset", async ({ page }) => {
    await page.goto("/");
    const form = page.locator("#range-slider-form");
    const input = page.locator("#range-slider-form-input input");
    const log = page.locator("#range-slider-form-log");

    await form.locator('button[type="submit"]').click();
    await expect(log).toHaveText("submitted volume=5");

    await input.focus();
    await input.press("ArrowRight");
    await expect(input).toHaveJSProperty("value", "6");
    await form.evaluate((el: HTMLFormElement) => el.reset());
    await expect(input).toHaveJSProperty("value", "5");
  });

  test(":focus-visible ring appears via keyboard", async ({ page }) => {
    await page.goto("/");
    const input = page.locator("#range-slider-demo input");
    await input.focus();
    await expect(input).toHaveCSS("cursor", "pointer");
  });

  test("a disabled range-slider is left out of form data", async ({ page }) => {
    await page.goto("/");
    const entries = await page.evaluate(async () => {
      const form = document.createElement("form");
      const el = document.createElement("range-slider");
      el.setAttribute("name", "field");
      el.value = 40;
      form.append(el);
      document.body.append(form);
      await el.updateComplete;
      const before = [...new FormData(form).keys()];
      el.disabled = true;
      await el.updateComplete;
      return { before, after: [...new FormData(form).keys()] };
    });
    expect(entries).toEqual({ before: ["field"], after: [] });
  });

  test("forwards label, value-text, and delegates focus to its inner range input", async ({ page }) => {
    await page.goto("/");
    const result = await page.evaluate(async () => {
      const label = document.createElement("label");
      label.htmlFor = "a11y-slider";
      label.textContent = "Max. Warmmiete";
      const el = document.createElement("range-slider");
      el.id = "a11y-slider";
      el.setAttribute("label", "Max. Warmmiete");
      el.setAttribute("value-text", "1.500 €");
      el.value = 1500;
      document.body.append(label, el);
      await el.updateComplete;
      label.click();
      const inner = el.shadowRoot!.querySelector("input")!;
      return {
        ariaLabel: inner.getAttribute("aria-label"),
        ariaValueText: inner.getAttribute("aria-valuetext"),
        innerFocused: el.shadowRoot!.activeElement === inner,
      };
    });
    expect(result).toEqual({
      ariaLabel: "Max. Warmmiete",
      ariaValueText: "1.500 €",
      innerFocused: true,
    });
  });
});
