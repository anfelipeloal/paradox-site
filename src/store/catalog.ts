import type { Prisma } from "@/generated/prisma/client";
import type { StoreDependencies } from ".";
import { designPath, fitList, productName, productPath } from "./addresses";

/** A Product without Styles has no price, so there is nothing to sell yet. */
export const visibleToCustomers = {
  status: "PUBLISHED",
  styles: { some: {} },
} satisfies Prisma.ProductWhereInput;

export interface CatalogCard {
  /** "Dino · Hombre" */
  name: string;
  garmentType: string;
  /** "Regular / Oversize" */
  fits: string;
  /** In whole Colombian pesos. `to` is only there when its Styles cost different amounts. */
  price: { from: number; to?: number };
  path: string;
  photo: { url: string; alt: string } | null;
}

const cardData = {
  design: true,
  garmentType: true,
  styles: {
    orderBy: { position: "asc" },
    include: { photos: { orderBy: { position: "asc" }, take: 1 } },
  },
} satisfies Prisma.ProductInclude;

type CardProduct = Prisma.ProductGetPayload<{ include: typeof cardData }>;

async function findCards({ db }: Pick<StoreDependencies, "db">, where: Prisma.ProductWhereInput) {
  const products = await db.product.findMany({
    where: { ...visibleToCustomers, ...where },
    orderBy: [{ position: "asc" }, { id: "asc" }],
    include: cardData,
  });
  return products.map(cardOf);
}

function cardOf(product: CardProduct): CatalogCard {
  const prices = product.styles.map((style) => style.price);
  const from = Math.min(...prices);
  const to = Math.max(...prices);
  const photo = product.styles[0]?.photos[0];

  return {
    name: productName(product),
    garmentType: product.garmentType.name,
    fits: fitList(product.styles),
    price: to > from ? { from, to } : { from },
    path: productPath(product),
    photo: photo ? { url: photo.url, alt: photo.alt } : null,
  };
}

export function listCatalog(deps: Pick<StoreDependencies, "db">): Promise<CatalogCard[]> {
  return findCards(deps, {});
}

export interface DesignAddress {
  garmentType: string;
  design: string;
}

/** The Design page: every Product of one Design on one Garment Type, as cards. */
export async function findDesign(deps: Pick<StoreDependencies, "db">, address: DesignAddress) {
  const cards = await findCards(deps, {
    design: { slug: address.design },
    garmentType: { slug: address.garmentType },
  });
  if (cards.length === 0) return null;

  const design = await deps.db.design.findUniqueOrThrow({ where: { slug: address.design } });
  const garmentType = await deps.db.garmentType.findUniqueOrThrow({
    where: { slug: address.garmentType },
  });

  return {
    design: design.name,
    concept: design.concept,
    garmentType: garmentType.name,
    path: designPath({ garmentType, design }),
    cards,
  };
}

export type DesignPage = NonNullable<Awaited<ReturnType<typeof findDesign>>>;
