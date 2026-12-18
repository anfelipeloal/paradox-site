import type { Database } from "@/server/database";
import { getBrandStatementOfTheDay } from "./brand-statement";
import { type DesignAddress, findDesign, listCatalog } from "./catalog";
import type { Clock, EmailSender, ImageStorage } from "./ports";
import { findProduct, type ProductAddress } from "./product-page";
import { getShippingTerms } from "./shipping-terms";

export interface StoreDependencies {
  db: Database;
  clock: Clock;
  email: EmailSender;
  images: ImageStorage;
}

/**
 * The store operations: the only place where business rules live.
 * Pages, admin screens and scheduled tasks call these, and so do the tests.
 */
export function createStore(deps: StoreDependencies) {
  return {
    getBrandStatementOfTheDay: () => getBrandStatementOfTheDay(deps),
    listCatalog: () => listCatalog(deps),
    findDesign: (address: DesignAddress) => findDesign(deps, address),
    findProduct: (address: ProductAddress) => findProduct(deps, address),
    getShippingTerms,
  };
}

export type Store = ReturnType<typeof createStore>;
