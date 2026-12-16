import { expect, test } from "@playwright/test";

test("a visitor sees the brand and the Brand Statement of the day", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Parece chiste. Pero no lo es.");
  await expect(page.getByRole("region", { name: "La idea de hoy" })).toContainText(
    /No es solo ropa|Nos tomamos en serio|La realidad tiene/,
  );
});
