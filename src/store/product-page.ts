import type { StoreDependencies } from ".";
import { productPath, styleName, stylePath, styleSlug } from "./addresses";
import { visibleToCustomers } from "./catalog";

/** At this many units or fewer, Customers see "Últimas unidades". */
const LOW_STOCK = 3;

export type Availability = "available" | "low" | "sold-out";

export interface ProductAddress {
  garmentType: string;
  design: string;
  /** Without it, the Product opens on its first Style. */
  style?: string;
}

export async function findProduct(
  { db }: Pick<StoreDependencies, "db">,
  address: ProductAddress,
) {
  const product = await db.product.findFirst({
    where: {
      ...visibleToCustomers,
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

  const selected = address.style
    ? product.styles.find((style) => styleSlug(style) === address.style)
    : product.styles[0];
  if (!selected) return null;

  return {
    design: product.design.name,
    concept: product.design.concept,
    garmentType: product.garmentType.name,
    style: {
      name: styleName(selected),
      path: stylePath(product, selected),
      price: selected.price,
      details: selected.details.split("\n").filter(Boolean),
      photos: selected.photos.map(({ url, alt }) => ({ url, alt })),
      colors: colorsOf(selected.variants),
    },
    styles: product.styles.map((style) => ({
      name: styleName(style),
      path: stylePath(product, style),
      isSelected: style === selected,
    })),
    alsoAvailableAs: product.design.products
      .filter((other) => other.id !== product.id)
      .map((other) => ({ garmentType: other.garmentType.name, path: productPath(other) })),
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
    { name: string; hex: string; sizes: { name: string; availability: Availability }[] }
  >();

  for (const { color, size, stock } of variants) {
    const entry = colors.get(color.name) ?? { name: color.name, hex: color.hex, sizes: [] };
    entry.sizes.push({ name: size.name, availability: availabilityOf(stock) });
    colors.set(color.name, entry);
  }

  return [...colors.values()];
}

// Customers learn this and never the number of units, which would reveal how much PARADOX sells.
function availabilityOf(stock: number): Availability {
  if (stock <= 0) return "sold-out";
  return stock <= LOW_STOCK ? "low" : "available";
}
