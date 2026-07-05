/**
 * `utils/` holds pure, generic helpers (formatting, string manipulation) with
 * no domain knowledge. `helpers/` holds small pieces of *business logic* that
 * are still framework-agnostic (no React, no API calls) but do encode
 * W2Y-specific rules, like how a discount percentage is derived.
 */

export interface Discountable {
  price: number;
  mrp?: number;
}

/** Returns the discount percentage (0 if there's no discount), rounded to the nearest whole number. */
export function calculateDiscountPercent({ price, mrp }: Discountable): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

/** Total savings across a cart of line items with quantities. */
export function calculateCartSavings(items: Array<Discountable & { qty: number }>): number {
  return items.reduce((total, item) => {
    const savingsPerUnit = Math.max(0, (item.mrp ?? item.price) - item.price);
    return total + savingsPerUnit * item.qty;
  }, 0);
}
