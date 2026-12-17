import type { Prisma } from "@/generated/prisma/client";
import type { Database } from "@/server/database";
import { styleName } from "@/store/addresses";
import { colors, designs, detailsOf, garmentType, priceOf, sizes } from "./catalog";

/**
 * Does nothing if there is any Product, so it can never overwrite the real catalog.
 * It loads everything or nothing, so a failure does not leave leftovers behind.
 */
export async function seedCatalog(db: Database) {
  await db.$transaction(createSampleCatalog, { timeout: 60_000 });
}

async function createSampleCatalog(db: Prisma.TransactionClient) {
  if ((await db.product.count()) > 0) return;

  await db.size.createMany({ data: sizes.map((name, position) => ({ name, position })) });
  await db.color.createMany({ data: Object.entries(colors).map(([name, hex]) => ({ name, hex })) });
  const { id: garmentTypeId } = await db.garmentType.create({ data: garmentType });

  for (const [position, { slug, name, concept, styles }] of designs.entries()) {
    await db.design.create({
      data: {
        slug,
        name,
        concept,
        products: {
          create: {
            position,
            garmentTypeId,
            status: "PUBLISHED",
            styles: {
              create: styles.map((style, stylePosition) => ({
                audience: style.audience,
                fit: style.fit,
                price: priceOf(style),
                details: detailsOf(style),
                position: stylePosition,
                photos: {
                  create: style.photos.map((file, photoPosition) => ({
                    url: `/sample/${file}.jpg`,
                    alt: `Camiseta ${name}, ${styleName(style)}: ${["frente", "detalle del estampado", "espalda"][photoPosition]}`,
                    position: photoPosition,
                  })),
                },
                variants: {
                  create: Object.entries(style.stock).map(([size, stock]) => ({
                    stock,
                    size: { connect: { name: size } },
                    color: { connect: { name: style.color } },
                  })),
                },
              })),
            },
          },
        },
      },
    });
  }
}
