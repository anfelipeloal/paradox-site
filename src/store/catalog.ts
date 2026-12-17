import type { Prisma } from "@/generated/prisma/client";
import type { StoreDependencies } from ".";
import { productPath } from "./addresses";

/** A Product without Styles has no price, so there is nothing to sell yet. */
export const visibleToCustomers = {
  status: "PUBLISHED",
  styles: { some: {} },
} satisfies Prisma.ProductWhereInput;

export interface CatalogCard {
  design: string;
  garmentType: string;
  path: string;
  /** The lowest price among its Styles, in whole Colombian pesos. */
  fromPrice: number;
  photo: { url: string; alt: string } | null;
}

export async function listCatalog({ db }: Pick<StoreDependencies, "db">): Promise<CatalogCard[]> {
  const products = await db.product.findMany({
    where: visibleToCustomers,
    orderBy: [{ position: "asc" }, { id: "asc" }],
    include: {
      design: true,
      garmentType: true,
      styles: {
        orderBy: { position: "asc" },
        include: { photos: { orderBy: { position: "asc" }, take: 1 } },
      },
    },
  });

  return products.map(({ design, garmentType, styles }) => {
    const photo = styles[0]?.photos[0];
    return {
      design: design.name,
      garmentType: garmentType.name,
      path: productPath({ garmentType, design }),
      fromPrice: Math.min(...styles.map((style) => style.price)),
      photo: photo ? { url: photo.url, alt: photo.alt } : null,
    };
  });
}
