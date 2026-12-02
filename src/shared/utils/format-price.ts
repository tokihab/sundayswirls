/**
 * Format price from integer cents to EUR display string.
 * All internal prices are stored as integer cents to avoid floating-point errors.
 */
export function formatPrice(cents: number): string {
  const euros = cents / 100
  return new Intl.NumberFormat('en-NL', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: euros % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(euros)
}

/**
 * Convert euros to cents for internal storage.
 */
export function eurosToCents(euros: number): number {
  return Math.round(euros * 100)
}
