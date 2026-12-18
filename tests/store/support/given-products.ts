import type { Database } from "@/server/database";

export interface GivenStyle {
  fit: "REGULAR" | "OVERSIZE";
  price: number;
  details?: string;
  photos?: string[];
  /** Stock by color and then by size. */
  stock?: Record<string, Record<string, number>>;
}

export interface GivenProduct {
  design: string;
  /** Men's unless given. */
  audience?: "MEN" | "WOMEN";
  concept?: string;
  garmentType?: "camisetas" | "pantalonetas";
  status?: "PUBLISHED" | "DRAFT";
  styles: GivenStyle[];
}

const garmentTypeNames = { camisetas: "Camiseta", pantalonetas: "Pantaloneta" };
const sizes = ["S", "M", "L", "XL"];

/** Replaces the whole catalog. Products and Styles keep the order in which they are given. */
export async function givenProducts(db: Database, products: GivenProduct[]) {
  await db.product.deleteMany();
  await db.design.deleteMany();
  await db.garmentType.deleteMany();
  await db.color.deleteMany();
  await db.size.deleteMany();
  await db.size.createMany({ data: sizes.map((name, position) => ({ name, position })) });

  for (const [position, given] of products.entries()) {
    const slug = given.garmentType ?? "camisetas";
    const designSlug = given.design.toLowerCase().replaceAll(" ", "-");

    await db.product.create({
      data: {
        position,
        audience: given.audience ?? "MEN",
        status: given.status ?? "PUBLISHED",
        design: {
          connectOrCreate: {
            where: { slug: designSlug },
            create: { slug: designSlug, name: given.design, concept: given.concept ?? "" },
          },
        },
        garmentType: {
          connectOrCreate: { where: { slug }, create: { slug, name: garmentTypeNames[slug] } },
        },
        styles: {
          create: given.styles.map((style, stylePosition) => ({
            fit: style.fit,
            price: style.price,
            details: style.details ?? "",
            position: stylePosition,
            photos: {
              create: (style.photos ?? []).map((url, photoPosition) => ({
                url,
                alt: `Foto ${url}`,
                position: photoPosition,
              })),
            },
            variants: { create: variantsOf(style) },
          })),
        },
      },
    });
  }
}

function variantsOf({ stock = {} }: GivenStyle) {
  return Object.entries(stock).flatMap(([color, stockBySize]) =>
    // From the largest size to the smallest, so that tests notice if the store does not sort them.
    Object.entries(stockBySize)
      .reverse()
      .map(([size, units]) => ({
        stock: units,
        size: { connect: { name: size } },
        color: {
          connectOrCreate: { where: { name: color }, create: { name: color, hex: "#000000" } },
        },
      })),
  );
}
