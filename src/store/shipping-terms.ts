/** What Customers are told about shipping. Admins will edit this with the Shipping Zones (issue #21). */
export function getShippingTerms() {
  return {
    /** Whole Colombian pesos. */
    freeFrom: 300_000,
    businessDays: { min: 3, max: 5 },
  };
}
