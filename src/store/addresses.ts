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

/** Fits are always listed in this order, whatever order their Styles have. */
const fitOrder = Object.keys(fits) as Fit[];

interface DesignKey {
  garmentType: { slug: string };
  design: { slug: string };
}

interface ProductKey extends DesignKey {
  audience: Audience;
}

export function audienceFromSlug(slug: string): Audience | undefined {
  return (Object.keys(audiences) as Audience[]).find((audience) => audiences[audience].slug === slug);
}

export function audienceName(audience: Audience): string {
  return audiences[audience].name;
}

export function fitName(fit: Fit): string {
  return fits[fit].name;
}

export function fitSlug(fit: Fit): string {
  return fits[fit].slug;
}

/** "Regular / Oversize" */
export function fitList(styles: { fit: Fit }[]): string {
  return fitOrder
    .filter((fit) => styles.some((style) => style.fit === fit))
    .map(fitName)
    .join(" / ");
}

/** "Dino · Mujer" */
export function productName(product: { design: { name: string }; audience: Audience }): string {
  return `${product.design.name} · ${audienceName(product.audience)}`;
}

export function designPath({ garmentType, design }: DesignKey): string {
  return `/${garmentType.slug}/${design.slug}`;
}

export function productPath(product: ProductKey): string {
  return `${designPath(product)}/${audiences[product.audience].slug}`;
}

export function stylePath(product: ProductKey, style: { fit: Fit }): string {
  return `${productPath(product)}/${fitSlug(style.fit)}`;
}
