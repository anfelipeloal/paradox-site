const pesos = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

/** 124900 → "$124.900" */
export function formatPrice(amount: number): string {
  return `$${pesos.format(amount)}`;
}

/** { from: 114900, to: 124900 } → "Desde $114.900 hasta $124.900"; { from: 89900 } → "$89.900" */
export function formatPriceRange({ from, to }: { from: number; to?: number }): string {
  return to ? `Desde ${formatPrice(from)} hasta ${formatPrice(to)}` : formatPrice(from);
}
