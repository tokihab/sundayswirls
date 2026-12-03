import type { ComboDefinition } from '../../combos/types/combo.types'

/**
 * Sunday Swirls combo definitions — source of truth: §0 of spec.
 *
 * Box image mapping (for display in combo cards):
 *   box-1.png → Original / lighter-coloured boxes
 *   box-2.png → paired with box-1
 *   box-3.png → Biscoff/Pecan variant
 *   box-4.png → paired with box-3
 *
 * Bakery Duo box pairs:
 *   choices {Original, Chocolate} → show box-1 + box-2
 *   choices {Biscoff, Pecan}      → show box-3 + box-4
 *
 * Sweet Celebration box display:
 *   Each patch maps its flavour to a box image:
 *     Original / Strawberry → box-1
 *     Chocolate             → box-2
 *     Biscoff               → box-3
 *     Pecan                 → box-4
 *
 * PROVISIONAL: premium surcharge amounts are marked in products.ts.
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
        label: 'Original Cinnamon Rolls (included)',
        rollCount: 4,
        lockedProductId: 'original-cinnamon-rolls',
        eligibleProductIds: ['original-cinnamon-rolls'],
      },
      {
        id: 'duo-choice',
        label: 'Your choice',
        rollCount: 4,
        lockedProductId: null,
        eligibleProductIds: [
          'original-cinnamon-rolls',
          'chocolate-rolls',
          'biscoff-cinnamon-rolls',
          'strawberry-rolls',
        ],
      },
    ],
    hasPremiumSurcharges: true,
    image: '/media/box-1.png',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'sweet-celebration',
    name: 'Sweet Celebration Pack',
    description: '12 pieces of cinnamon rolls of your choice, in three boxes.',
    priceInCents: 3400,
    originalPriceInCents: 4000,
    totalRolls: 12,
    slots: [
      // Per §0: "three required patches" — each patch is 4 rolls.
      // Strawberry added per spec ("missing from original Homemade options, must be added").
      {
        id: 'celebration-patch-1',
        label: 'First box (4 rolls)',
        rollCount: 4,
        lockedProductId: null,
        eligibleProductIds: [
          'original-cinnamon-rolls',
          'chocolate-rolls',
          'biscoff-cinnamon-rolls',
          'strawberry-rolls',
        ],
      },
      {
        id: 'celebration-patch-2',
        label: 'Second box (4 rolls)',
        rollCount: 4,
        lockedProductId: null,
        eligibleProductIds: [
          'original-cinnamon-rolls',
          'chocolate-rolls',
          'biscoff-cinnamon-rolls',
          'strawberry-rolls',
        ],
      },
      {
        id: 'celebration-patch-3',
        label: 'Third box (4 rolls)',
        rollCount: 4,
        lockedProductId: null,
        eligibleProductIds: [
          'original-cinnamon-rolls',
          'chocolate-rolls',
          'biscoff-cinnamon-rolls',
          'strawberry-rolls',
        ],
      },
    ],
    hasPremiumSurcharges: true,
    image: '/media/box-2.png',
    isAvailable: true,
    sortOrder: 2,
  },
]

export function getComboById(id: string): ComboDefinition | undefined {
  return combos.find((c) => c.id === id)
}

/** Maps a product id to its box image path (matches products.ts image field). */
function productIdToBoxImage(productId: string | undefined): string {
  switch (productId) {
    case 'original-cinnamon-rolls':    return '/media/box-1.png'
    case 'strawberry-rolls':           return '/media/box-2.png'
    case 'chocolate-rolls':            return '/media/box-3.png'
    case 'biscoff-cinnamon-rolls':     return '/media/box-4.png'
    default:                           return '/media/box-1.png'
  }
}

/**
 * Returns the box image(s) to display for a combo given the current selections.
 *
 * Bakery Duo: 2 boxes — locked Original + user choice.
 * Sweet Celebration: 3 boxes, one per patch slot.
 */
export function getComboBoxImages(
  comboId: string,
  selections: Array<{ slotId: string; productId: string }>,
): string[] {
  if (comboId === 'bakery-duo') {
    const choice = selections.find((s) => s.slotId === 'duo-choice')?.productId
    return ['/media/box-1.png', productIdToBoxImage(choice)]
  }

  if (comboId === 'sweet-celebration') {
    const patchSlots = ['celebration-patch-1', 'celebration-patch-2', 'celebration-patch-3']
    return patchSlots.map((slotId) => {
      const productId = selections.find((s) => s.slotId === slotId)?.productId
      return productIdToBoxImage(productId)
    })
  }

  return ['/media/box-1.png']
}
