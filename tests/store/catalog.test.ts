import { afterAll, expect, test } from "vitest";
import { createTestStore } from "./support/test-store";

const { store, givenProducts, close } = createTestStore();
afterAll(close);

test("the catalog shows one card per Product, named by Design and audience, with its Fits and prices", async () => {
  await givenProducts(
    {
      design: "Dino",
      styles: [
        // Given Oversize first, so the test notices if Fits are not listed in their fixed order.
        { fit: "OVERSIZE", price: 124900, photos: ["dino-oversize.jpg"] },
        { fit: "REGULAR", price: 114900, photos: ["dino-regular.jpg"] },
      ],
    },
    {
      design: "Dino",
      audience: "WOMEN",
      styles: [{ fit: "REGULAR", price: 89900, photos: ["dino-mujer.jpg"] }],
    },
  );

  expect(await store.listCatalog()).toEqual([
    {
      name: "Dino · Hombre",
      garmentType: "Camiseta",
      fits: "Regular / Oversize",
      price: { from: 114900, to: 124900 },
      path: "/camisetas/dino/hombre",
      photo: { url: "dino-oversize.jpg", alt: "Foto dino-oversize.jpg" },
    },
    {
      name: "Dino · Mujer",
      garmentType: "Camiseta",
      fits: "Regular",
      price: { from: 89900 },
      path: "/camisetas/dino/mujer",
      photo: { url: "dino-mujer.jpg", alt: "Foto dino-mujer.jpg" },
    },
  ]);
});

test("Styles at the same price show one price, not a range", async () => {
  await givenProducts({
    design: "Arcade",
    styles: [
      { fit: "REGULAR", price: 99900 },
      { fit: "OVERSIZE", price: 99900 },
    ],
  });

  expect((await store.listCatalog())[0]?.price).toEqual({ from: 99900 });
});

test("the catalog leaves out Drafts and Products without any Style", async () => {
  await givenProducts(
    { design: "Arcade", styles: [{ fit: "REGULAR", price: 114900 }] },
    { design: "Arcade", audience: "WOMEN", status: "DRAFT", styles: [{ fit: "REGULAR", price: 1 }] },
    { design: "Vacío", styles: [] },
  );

  expect((await store.listCatalog()).map((card) => card.name)).toEqual(["Arcade · Hombre"]);
});
