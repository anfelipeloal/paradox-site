import type { Metadata } from "next";
import { connection } from "next/server";
import { ProductCards } from "@/components/product-card";
import { getStore } from "@/server/store";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Camisetas con diseños que parecen chiste. Pero no lo son.",
};

export default async function ShopPage() {
  await connection();
  const cards = await getStore().listCatalog();

  return (
    <>
      <h1 className="font-mono text-3xl font-bold sm:text-5xl">Tienda</h1>

      {cards.length === 0 && <p className="mt-8">Todavía no hay nada por aquí. Y no es chiste.</p>}

      <ProductCards cards={cards} />
    </>
  );
}
