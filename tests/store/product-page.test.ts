import { afterAll, expect, test } from "vitest";
import { createTestStore } from "./support/test-store";

const { store, givenProducts, close } = createTestStore();
afterAll(close);

const arcade = { garmentType: "camisetas", design: "arcade" };

test("a Style opens with its own name, price, photos and details", async () => {
  await givenProducts({
    design: "Arcade",
    concept: "Una moneda más.",
    styles: [
      { audience: "MEN", fit: "REGULAR", price: 114900, photos: ["regular.jpg"] },
      {
        audience: "MEN",
        fit: "OVERSIZE",
        price: 124900,
        photos: ["frente.jpg", "espalda.jpg"],
        details: "100% algodón peruano\n260 g",
      },
    ],
  });

  const page = await store.findProduct({ ...arcade, style: "hombre-oversize" });

  expect(page).toMatchObject({
    design: "Arcade",
    concept: "Una moneda más.",
    garmentType: "Camiseta",
    style: {
      name: "Hombre Oversize",
      path: "/camisetas/arcade/hombre-oversize",
      price: 124900,
      photos: [{ url: "frente.jpg" }, { url: "espalda.jpg" }],
      details: ["100% algodón peruano", "260 g"],
    },
    styles: [
      { name: "Hombre Regular", path: "/camisetas/arcade/hombre-regular", isSelected: false },
      { name: "Hombre Oversize", path: "/camisetas/arcade/hombre-oversize", isSelected: true },
    ],
  });
});

test("without a Style, the Product opens on its first one", async () => {
  await givenProducts({
    design: "Arcade",
    styles: [
      { audience: "WOMEN", fit: "REGULAR", price: 89900 },
      { audience: "MEN", fit: "OVERSIZE", price: 124900 },
    ],
  });

  expect((await store.findProduct(arcade))?.style.name).toBe("Mujer Regular");
});

test("Drafts and addresses that do not exist cannot be opened", async () => {
  await givenProducts(
    { design: "Arcade", styles: [{ audience: "MEN", fit: "REGULAR", price: 114900 }] },
    { design: "Secreto", status: "DRAFT", styles: [{ audience: "MEN", fit: "REGULAR", price: 1 }] },
  );

  expect(await store.findProduct({ ...arcade, style: "mujer-regular" })).toBeNull();
  expect(await store.findProduct({ ...arcade, garmentType: "pantalonetas" })).toBeNull();
  expect(await store.findProduct({ ...arcade, design: "secreto" })).toBeNull();
});

test("sizes go from small to large and say if they are sold out or running low, never how many are left", async () => {
  await givenProducts({
    design: "Arcade",
    styles: [
      {
        audience: "MEN",
        fit: "REGULAR",
        price: 114900,
        stock: { Marfil: { S: 0, M: 3, L: 4, XL: 57 } },
      },
    ],
  });

  const page = await store.findProduct(arcade);

  expect(page?.style.colors).toEqual([
    {
      name: "Marfil",
      hex: "#000000",
      sizes: [
        { name: "S", availability: "sold-out" },
        { name: "M", availability: "low" },
        { name: "L", availability: "available" },
        { name: "XL", availability: "available" },
      ],
    },
  ]);
  expect(JSON.stringify(page)).not.toContain("57");
});

test("a Design links to its other Published Garment Types", async () => {
  const styles = [{ audience: "MEN", fit: "REGULAR", price: 114900 }] as const;
  await givenProducts(
    { design: "Arcade", styles: [...styles] },
    { design: "Arcade", garmentType: "pantalonetas", styles: [...styles] },
    { design: "Dino", styles: [...styles] },
    { design: "Dino", garmentType: "pantalonetas", status: "DRAFT", styles: [...styles] },
  );

  expect((await store.findProduct(arcade))?.alsoAvailableAs).toEqual([
    { garmentType: "Pantaloneta", path: "/pantalonetas/arcade" },
  ]);
  expect((await store.findProduct({ ...arcade, design: "dino" }))?.alsoAvailableAs).toEqual([]);
});
