import { afterAll, expect, test } from "vitest";
import { createTestStore } from "./support/test-store";

const { store, givenProducts, close } = createTestStore();
afterAll(close);

test("the catalog shows one card per Product, from its lowest price", async () => {
  await givenProducts({
    design: "Arcade",
    styles: [
      { audience: "MEN", fit: "OVERSIZE", price: 124900, photos: ["frente.jpg", "espalda.jpg"] },
      { audience: "WOMEN", fit: "REGULAR", price: 89900, photos: ["mujer.jpg"] },
    ],
  });

  expect(await store.listCatalog()).toEqual([
    {
      design: "Arcade",
      garmentType: "Camiseta",
      path: "/camisetas/arcade",
      fromPrice: 89900,
      photo: { url: "frente.jpg", alt: "Foto frente.jpg" },
    },
  ]);
});

test("the catalog leaves out Drafts and Products without any Style", async () => {
  await givenProducts(
    { design: "Arcade", styles: [{ audience: "MEN", fit: "REGULAR", price: 114900 }] },
    { design: "Secreto", status: "DRAFT", styles: [{ audience: "MEN", fit: "REGULAR", price: 1 }] },
    { design: "Vacío", styles: [] },
  );

  expect((await store.listCatalog()).map((card) => card.design)).toEqual(["Arcade"]);
});
