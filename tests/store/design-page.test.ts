import { afterAll, expect, test } from "vitest";
import { createTestStore } from "./support/test-store";

const { store, givenProducts, close } = createTestStore();
afterAll(close);

const regular = [{ fit: "REGULAR", price: 114900 }] as const;

test("a Design page shows the cards of that Design on that Garment Type", async () => {
  await givenProducts(
    { design: "Dino", concept: "Se cayó el internet.", styles: [...regular] },
    { design: "Arcade", styles: [...regular] },
    { design: "Dino", audience: "WOMEN", styles: [...regular] },
    { design: "Dino", garmentType: "pantalonetas", styles: [...regular] },
  );

  const page = await store.findDesign({ garmentType: "camisetas", design: "dino" });

  expect(page).toMatchObject({ design: "Dino", concept: "Se cayó el internet.", garmentType: "Camiseta" });
  expect(page?.cards.map((card) => card.name)).toEqual(["Dino · Hombre", "Dino · Mujer"]);
});

test("a Design with nothing Published on that Garment Type cannot be opened", async () => {
  await givenProducts(
    { design: "Dino", styles: [...regular] },
    { design: "Secreto", status: "DRAFT", styles: [...regular] },
  );

  expect(await store.findDesign({ garmentType: "camisetas", design: "secreto" })).toBeNull();
  expect(await store.findDesign({ garmentType: "camisetas", design: "no-existe" })).toBeNull();
  expect(await store.findDesign({ garmentType: "pantalonetas", design: "dino" })).toBeNull();
});
