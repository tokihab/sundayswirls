import type {
  ComboDefinition,
  ComboSelection,
  ComboSlotSelection,
  ComboValidationResult,
} from '../types/combo.types'
import { getComboEligibleProducts, getProductById } from '@/features/menu/data/products'

/**
 * Validate a combo selection against its definition.
 * Returns detailed validation result with errors.
 */
export function validateComboSelection(
  combo: ComboDefinition,
  selections: ComboSlotSelection[]
): ComboValidationResult {
  const errors: string[] = []
  let totalSelected = 0

  for (const slot of combo.slots) {
    const slotSelections = selections.filter((s) => s.slotId === slot.id)
    const slotTotal = slotSelections.reduce((sum, s) => sum + s.quantity, 0)
    totalSelected += slotTotal

    if (slot.lockedProductId) {
      const hasLocked = slotSelections.some(
        (s) => s.productId === slot.lockedProductId && s.quantity === slot.rollCount
      )
      if (!hasLocked) {
        errors.push(`${slot.label} must include exactly ${slot.rollCount} rolls.`)
      }
    } else if (slotTotal !== slot.rollCount) {
      errors.push(
        `${slot.label}: select exactly ${slot.rollCount} rolls (currently ${slotTotal}).`
      )
    }

    // Validate each selection uses eligible products
    const eligible =
      slot.eligibleProductIds.length > 0
        ? slot.eligibleProductIds
        : getComboEligibleProducts().map((p) => p.id)

    for (const sel of slotSelections) {
      if (!eligible.includes(sel.productId)) {
        const product = getProductById(sel.productId)
        errors.push(`${product?.name ?? sel.productId} is not eligible for ${slot.label}.`)
      }
      if (sel.quantity < 0 || !Number.isInteger(sel.quantity)) {
        errors.push(`Invalid quantity for ${sel.productId}.`)
      }
    }
  }

  return {
    isValid: errors.length === 0,
    totalSelected,
    totalRequired: combo.totalRolls,
    errors,
  }
}

/**
 * Calculate the premium surcharge for a combo selection, in cents.
 */
export function calculateComboSurcharge(
  combo: ComboDefinition,
  selections: ComboSlotSelection[]
): number {
  if (!combo.hasPremiumSurcharges) return 0

  let surcharge = 0
  for (const sel of selections) {
    const product = getProductById(sel.productId)
    if (product?.isPremium && product.premiumSurchargeInCents > 0) {
      surcharge += product.premiumSurchargeInCents * sel.quantity
    }
  }
  return surcharge
}

/**
 * Calculate the total price for a configured combo, in cents.
 */
export function calculateComboTotal(
  combo: ComboDefinition,
  selections: ComboSlotSelection[]
): number {
  return combo.priceInCents + calculateComboSurcharge(combo, selections)
}

/**
 * Get remaining rolls needed for a slot.
 */
export function getRemainingRolls(
  combo: ComboDefinition,
  slotId: string,
  selections: ComboSlotSelection[]
): number {
  const slot = combo.slots.find((s) => s.id === slotId)
  if (!slot) return 0
  const selected = selections
    .filter((s) => s.slotId === slotId)
    .reduce((sum, s) => sum + s.quantity, 0)
  return slot.rollCount - selected
}
