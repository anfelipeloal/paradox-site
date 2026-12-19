import { afterAll, expect, test } from "vitest";
import { createTestStore } from "./support/test-store";

const { store, givenProducts, close } = createTestStore();
afterAll(close);

const arcadeForMen = { garmentType: "camisetas", design: "arcade", audience: "hombre" };
const regular = [{ fit: "REGULAR", price: 114900 }] as const;

test("a Style opens with its own name, price, photos and details", async () => {
  await givenProducts({
    design: "Arcade",
    concept: "Una moneda más.",
    styles: [
      { fit: "REGULAR", price: 114900, photos: ["regular.jpg"] },
      {
        fit: "OVERSIZE",
        price: 124900,
        photos: ["frente.jpg", "espalda.jpg"],
        details: "100% algodón peruano\n260 g",
      },
    ],
  });

  const page = await store.findProduct({ ...arcadeForMen, fit: "oversize" });

  expect(page).toMatchObject({
    name: "Arcade · Hombre",
    design: "Arcade",
    concept: "Una moneda más.",
    garmentType: "Camiseta",
    style: {
      name: "Oversize",
      path: "/camisetas/arcade/hombre/oversize",
      price: 124900,
      photos: [{ url: "frente.jpg" }, { url: "espalda.jpg" }],
      details: ["100% algodón peruano", "260 g"],
    },
    styles: [
      { name: "Regular", path: "/camisetas/arcade/hombre/regular", isSelected: false },
      { name: "Oversize", path: "/camisetas/arcade/hombre/oversize", isSelected: true },
    ],
  });
});

test("without a Fit, the Product opens on its first Style", async () => {
  await givenProducts({
    design: "Arcade",
    styles: [
      { fit: "OVERSIZE", price: 124900 },
      { fit: "REGULAR", price: 114900 },
    ],
  });

  expect((await store.findProduct(arcadeForMen))?.style.name).toBe("Oversize");
});

test("Drafts and addresses that do not exist cannot be opened", async () => {
  await givenProducts(
    { design: "Arcade", styles: [...regular] },
    { design: "Arcade", audience: "WOMEN", status: "DRAFT", styles: [...regular] },
  );

  expect(await store.findProduct({ ...arcadeForMen, fit: "oversize" })).toBeNull();
  expect(await store.findProduct({ ...arcadeForMen, audience: "mujer" })).toBeNull();
  expect(await store.findProduct({ ...arcadeForMen, audience: "ninos" })).toBeNull();
  expect(await store.findProduct({ ...arcadeForMen, garmentType: "pantalonetas" })).toBeNull();
  expect(await store.findProduct({ ...arcadeForMen, design: "secreto" })).toBeNull();
});

test("sizes go from small to large and say if they are sold out or running low, never how many are left", async () => {
  await givenProducts({
    design: "Arcade",
    styles: [{ fit: "REGULAR", price: 114900, stock: { Marfil: { S: 0, M: 3, L: 4, XL: 57 } } }],
  });

  const page = await store.findProduct(arcadeForMen);

  expect(page?.style.colors).toEqual([
    {
      name: "Marfil",
      hex: "#000000",
      sizes: [
        { name: "S", stockLevel: "sold-out" },
        { name: "M", stockLevel: "low" },
        { name: "L", stockLevel: "in-stock" },
        { name: "XL", stockLevel: "in-stock" },
      ],
    },
  ]);
  expect(JSON.stringify(page)).not.toContain("57");
});

test("a Product links to the same Design for the other audience, when it is Published", async () => {
  await givenProducts(
    { design: "Dino", styles: [...regular] },
    { design: "Dino", audience: "WOMEN", styles: [...regular] },
    { design: "Arcade", styles: [...regular] },
    { design: "Arcade", audience: "WOMEN", status: "DRAFT", styles: [...regular] },
  );

  expect((await store.findProduct({ ...arcadeForMen, design: "dino" }))?.otherAudiences).toEqual([
    { name: "Mujer", path: "/camisetas/dino/mujer" },
  ]);
  expect((await store.findProduct(arcadeForMen))?.otherAudiences).toEqual([]);
});

test("a Product links to the Design page of its other Published Garment Types", async () => {
  await givenProducts(
    { design: "Arcade", styles: [...regular] },
    { design: "Arcade", garmentType: "pantalonetas", styles: [...regular] },
    { design: "Arcade", garmentType: "pantalonetas", audience: "WOMEN", styles: [...regular] },
    { design: "Dino", styles: [...regular] },
    { design: "Dino", garmentType: "pantalonetas", status: "DRAFT", styles: [...regular] },
  );

  expect((await store.findProduct(arcadeForMen))?.alsoAvailableAs).toEqual([
    { garmentType: "Pantaloneta", path: "/pantalonetas/arcade" },
  ]);
  expect((await store.findProduct({ ...arcadeForMen, design: "dino" }))?.alsoAvailableAs).toEqual([]);
});
