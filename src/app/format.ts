const pesos = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

/** 124900 → "$124.900" */
export function formatPrice(amount: number): string {
  return `$${pesos.format(amount)}`;
}
