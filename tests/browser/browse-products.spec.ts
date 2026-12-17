import { expect, test } from "@playwright/test";

test("a shared Style link opens with its own price and photos", async ({ page }) => {
  await page.goto("/camisetas/arcade/mujer-regular");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Arcade");
  await expect(page.getByText("$89.900", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Mujer Regular" })).toHaveAttribute("aria-current", "page");

  const firstPhoto = page.getByRole("img", { name: "Camiseta Arcade, Mujer Regular: frente" });
  await expect(firstPhoto).toBeVisible();
  await expect.poll(() => firstPhoto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  // What WhatsApp and Instagram show when the link is shared.
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Camiseta Arcade, Mujer Regular");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https:\/\/.+w_r_arcade_front\.jpg$/);
});

test("a Customer goes from the catalog to the Variant they want", async ({ page }) => {
  await page.goto("/tienda");
  await page.getByRole("link", { name: /Arcade.*Desde \$89\.900/ }).click();
  await expect(page.getByText("$124.900", { exact: true })).toBeVisible();

  await expect(page.getByRole("radio", { name: "XL (agotada)" })).toBeDisabled();
  await expect(page.getByText("Últimas unidades en talla M")).toBeVisible();
  await page.getByRole("radio", { name: "M", exact: true }).check();
  await expect(page.getByText("Gratis en compras desde $300.000")).toBeVisible();

  await page.getByRole("link", { name: "Hombre Regular" }).click();
  await expect(page).toHaveURL(/\/camisetas\/arcade\/hombre-regular$/);
  await expect(page.getByText("$114.900", { exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Camiseta Arcade, Hombre Regular: frente" })).toBeVisible();
});

test("an address that does not exist says so", async ({ page }) => {
  const response = await page.goto("/camisetas/arcade/mujer-oversize");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Esta página no existe");
});
