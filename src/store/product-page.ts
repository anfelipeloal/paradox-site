import type { StoreDependencies } from ".";
import {
  audienceFromSlug,
  audienceName,
  designPath,
  fitName,
  fitSlug,
  productName,
  productPath,
  stylePath,
} from "./addresses";
import { visibleToCustomers } from "./catalog";

/** At this many units or fewer, Customers see "Últimas unidades". */
const LOW_STOCK = 3;

export type StockLevel = "in-stock" | "low" | "sold-out";

export interface ProductAddress {
  garmentType: string;
  design: string;
  /** "hombre" or "mujer". */
  audience: string;
  /** "regular" or "oversize". Without it, the Product opens on its first Style. */
  fit?: string;
}

export async function findProduct(
  { db }: Pick<StoreDependencies, "db">,
  address: ProductAddress,
) {
  const audience = audienceFromSlug(address.audience);
  if (!audience) return null;

  const product = await db.product.findFirst({
    where: {
      ...visibleToCustomers,
      audience,
      design: { slug: address.design },
      garmentType: { slug: address.garmentType },
    },
    include: {
      design: {
        include: {
          products: { where: visibleToCustomers, include: { design: true, garmentType: true } },
        },
      },
      garmentType: true,
      styles: {
        orderBy: { position: "asc" },
        include: {
          photos: { orderBy: { position: "asc" } },
          variants: {
            orderBy: [{ color: { name: "asc" } }, { size: { position: "asc" } }],
            include: { color: true, size: true },
          },
        },
      },
    },
  });
  if (!product) return null;

  const selected = address.fit
    ? product.styles.find((style) => fitSlug(style.fit) === address.fit)
    : product.styles[0];
  if (!selected) return null;

  const siblings = product.design.products.filter((other) => other.id !== product.id);
  const otherGarmentTypes = new Map(
    siblings
      .filter((other) => other.garmentTypeId !== product.garmentTypeId)
      .map((other) => [other.garmentTypeId, other]),
  );

  return {
    name: productName(product),
    design: product.design.name,
    concept: product.design.concept,
    garmentType: product.garmentType.name,
    style: {
      name: fitName(selected.fit),
      path: stylePath(product, selected),
      price: selected.price,
      details: selected.details.split("\n").filter(Boolean),
      photos: selected.photos.map(({ url, alt }) => ({ url, alt })),
      colors: colorsOf(selected.variants),
    },
    styles: product.styles.map((style) => ({
      name: fitName(style.fit),
      path: stylePath(product, style),
      isSelected: style === selected,
    })),
    otherAudiences: siblings
      .filter((other) => other.garmentTypeId === product.garmentTypeId)
      .map((other) => ({ name: audienceName(other.audience), path: productPath(other) })),
    alsoAvailableAs: [...otherGarmentTypes.values()].map((other) => ({
      garmentType: other.garmentType.name,
      path: designPath(other),
    })),
  };
}

export type ProductPage = NonNullable<Awaited<ReturnType<typeof findProduct>>>;

interface VariantWithStock {
  stock: number;
  color: { name: string; hex: string };
  size: { name: string };
}

function colorsOf(variants: VariantWithStock[]) {
  const colors = new Map<
    string,
    { name: string; hex: string; sizes: { name: string; stockLevel: StockLevel }[] }
  >();

  for (const { color, size, stock } of variants) {
    const entry = colors.get(color.name) ?? { name: color.name, hex: color.hex, sizes: [] };
    entry.sizes.push({ name: size.name, stockLevel: stockLevelOf(stock) });
    colors.set(color.name, entry);
  }

  return [...colors.values()];
}

// Customers learn this and never the number of units, which would reveal how much PARADOX sells.
function stockLevelOf(stock: number): StockLevel {
  if (stock <= 0) return "sold-out";
  return stock <= LOW_STOCK ? "low" : "in-stock";
}
