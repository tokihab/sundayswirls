/**
 * Sunday Swirls — Combo type definitions.
 *
 * Combos are distinct from regular products: they require
 * customers to make flavour selections before adding to cart.
 */

export interface ComboSlot {
  /** Unique identifier for this slot */
  id: string
  /** Display label (e.g. "Your first choice") */
  label: string
  /** Number of individual rolls to select for this slot */
  rollCount: number
  /** If set, this slot is locked to a specific product */
  lockedProductId: string | null
  /** Product IDs eligible for selection (empty = all main dishes) */
  eligibleProductIds: string[]
}

export interface ComboDefinition {
  id: string
  name: string
  description: string
  /** Promotional price in cents */
  priceInCents: number
  /** Original/reference price in cents (for strikethrough display) */
  originalPriceInCents: number
  /** Total number of individual rolls included */
  totalRolls: number
  /** Slot configuration — defines the selection interface */
  slots: ComboSlot[]
  /** Whether premium flavour surcharges apply */
  hasPremiumSurcharges: boolean
  /** Image path */
  image: string | null
  isAvailable: boolean
  sortOrder: number
}

/** A customer's selection for a single combo slot */
export interface ComboSlotSelection {
  slotId: string
  productId: string
  quantity: number
}

/** Complete combo configuration as selected by a customer */
export interface ComboSelection {
  comboId: string
  selections: ComboSlotSelection[]
}

/** Validation result for a combo selection */
export interface ComboValidationResult {
  isValid: boolean
  totalSelected: number
  totalRequired: number
  errors: string[]
}
