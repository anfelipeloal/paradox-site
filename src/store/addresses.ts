import type { Audience, Fit } from "@/generated/prisma/client";

// Public addresses are shared on WhatsApp and Instagram: changing one breaks links already sent.
const audiences = {
  MEN: { slug: "hombre", name: "Hombre" },
  WOMEN: { slug: "mujer", name: "Mujer" },
} satisfies Record<Audience, unknown>;

const fits = {
  REGULAR: { slug: "regular", name: "Regular" },
  OVERSIZE: { slug: "oversize", name: "Oversize" },
} satisfies Record<Fit, unknown>;

interface StyleKey {
  audience: Audience;
  fit: Fit;
}

interface ProductKey {
  garmentType: { slug: string };
  design: { slug: string };
}

export function styleName({ audience, fit }: StyleKey): string {
  return `${audiences[audience].name} ${fits[fit].name}`;
}

export function styleSlug({ audience, fit }: StyleKey): string {
  return `${audiences[audience].slug}-${fits[fit].slug}`;
}

export function productPath({ garmentType, design }: ProductKey): string {
  return `/${garmentType.slug}/${design.slug}`;
}

export function stylePath(product: ProductKey, style: StyleKey): string {
  return `${productPath(product)}/${styleSlug(style)}`;
}
