/**
 * Formats a numeric amount as Indian Rupees using `en-IN` digit grouping
 * (lakh/crore style, e.g. ₹1,00,000) regardless of the active UI language —
 * currency formatting stays locale-consistent for India while UI chrome
 * is translated (see localization/i18n.ts).
 *
 * @param amount - amount in rupees (not paise)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Rounds down to the nearest rupee and formats — use for line-item totals. */
export function formatCurrencyRounded(amount: number): string {
  return formatCurrency(Math.floor(amount));
}
