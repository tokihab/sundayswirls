import type { ComboDefinition } from '../../combos/types/combo.types'

/**
 * Sunday Swirls combo definitions.
 *
 * BUSINESS RULES:
 * - Bakery Duo: 8 rolls total. 4 Original (locked) + 4 customer's choice.
 *   Premium flavour surcharges apply to the customer's choice slot.
 *
 * - Sweet Celebration Pack: 12 rolls total. Customer picks all 12 individually.
 *   Premium flavour surcharges apply per premium roll selected.
 *
 * PROVISIONAL:
 * - Premium surcharge amounts are configured per-product (premiumSurchargeInCents).
 *   These values are provisional until confirmed by the owner.
 */
export const combos: ComboDefinition[] = [
  {
    id: 'bakery-duo',
    name: 'Bakery Duo',
    description: 'Signature cinnamon rolls paired with any rolls of your choice.',
    priceInCents: 2380,
    originalPriceInCents: 2800,
    totalRolls: 8,
    slots: [
      {
        id: 'duo-signature',
        label: 'Original Cinnamon Rolls',
        rollCount: 4,
        lockedProductId: 'original-cinnamon-rolls',
        eligibleProductIds: ['original-cinnamon-rolls'],
      },
      {
        id: 'duo-choice',
        label: 'Your choice',
        rollCount: 4,
        lockedProductId: null,
        eligibleProductIds: [], // empty = all combo-eligible products
      },
    ],
    hasPremiumSurcharges: true,
    image: '/images/products/caramel-mix.jpeg',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'sweet-celebration',
    name: 'Sweet Celebration Pack',
    description: '12 pieces of cinnamon rolls of your choice.',
    priceInCents: 3400,
    originalPriceInCents: 4000,
    totalRolls: 12,
    slots: [
      {
        id: 'celebration-picks',
        label: 'Choose your 12 rolls',
        rollCount: 12,
        lockedProductId: null,
        eligibleProductIds: [], // empty = all combo-eligible products
      },
    ],
    hasPremiumSurcharges: true,
    image: '/images/products/original-rolls.jpeg',
    isAvailable: true,
    sortOrder: 2,
  },
]

export function getComboById(id: string): ComboDefinition | undefined {
  return combos.find((c) => c.id === id)
}
