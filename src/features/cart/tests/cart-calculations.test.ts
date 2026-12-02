import { describe, it, expect } from 'vitest'
import type { CartItem, CartProductItem, CartComboItem } from '../types/cart.types'
import type { ComboSlotSelection } from '@/features/combos/types/combo.types'
import {
  calculateCartSummary,
  getItemTotal,
  findMatchingProductItem,
  findMatchingComboItem,
  areComboSelectionsEqual,
} from '../logic/cart-calculations'

// ---------------------------------------------------------------------------
// Helpers — reusable test fixtures
// ---------------------------------------------------------------------------

function makeProductItem(overrides: Partial<CartProductItem> = {}): CartProductItem {
  return {
    type: 'product',
    cartItemId: 'product-original-001',
    productId: 'original-cinnamon-rolls',
    productName: 'Original Cinnamon Rolls',
    image: '/images/products/original-rolls.jpeg',
    unitPriceInCents: 1400,
    quantity: 1,
    piecesPerUnit: 4,
    ...overrides,
  }
}

function makeComboItem(overrides: Partial<CartComboItem> = {}): CartComboItem {
  return {
    type: 'combo',
    cartItemId: 'combo-bakery-duo-001',
    comboId: 'bakery-duo',
    comboName: 'Bakery Duo',
    image: '/images/products/caramel-mix.jpeg',
    basePriceInCents: 2380,
    surchargeInCents: 0,
    totalPriceInCents: 2380,
    quantity: 1,
    totalRolls: 8,
    selections: [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ],
    ...overrides,
  }
}

// ---------------------------------------------------------------------------
// calculateCartSummary
// ---------------------------------------------------------------------------

describe('calculateCartSummary', () => {
  it('returns zeroes for an empty cart', () => {
    const summary = calculateCartSummary([])

    expect(summary.items).toEqual([])
    expect(summary.itemCount).toBe(0)
    expect(summary.totalPieces).toBe(0)
    expect(summary.subtotalInCents).toBe(0)
  })

  it('calculates correctly for one product item', () => {
    // Original Rolls: 1400 cents × qty 2 = 2800 cents, 4 pieces × 2 = 8 pieces
    const item = makeProductItem({ quantity: 2 })
    const summary = calculateCartSummary([item])

    expect(summary.itemCount).toBe(2)
    expect(summary.totalPieces).toBe(8)
    expect(summary.subtotalInCents).toBe(2800)
  })

  it('calculates correctly for a combo item', () => {
    // Bakery Duo: 2380 cents × qty 2 = 4760 cents, 8 rolls × 2 = 16 pieces
    const item = makeComboItem({ quantity: 2 })
    const summary = calculateCartSummary([item])

    expect(summary.itemCount).toBe(2)
    expect(summary.totalPieces).toBe(16)
    expect(summary.subtotalInCents).toBe(4760)
  })

  it('calculates correctly for mixed items (products + combos)', () => {
    const product = makeProductItem({ quantity: 1 }) // 1400 cents, 4 pieces
    const combo = makeComboItem({ quantity: 1 })     // 2380 cents, 8 pieces

    const summary = calculateCartSummary([product, combo])

    expect(summary.itemCount).toBe(2) // 1 + 1
    expect(summary.totalPieces).toBe(12) // 4 + 8
    expect(summary.subtotalInCents).toBe(3780) // 1400 + 2380
  })
})

// ---------------------------------------------------------------------------
// getItemTotal
// ---------------------------------------------------------------------------

describe('getItemTotal', () => {
  it('returns unitPriceInCents × quantity for product items', () => {
    const item = makeProductItem({ unitPriceInCents: 1400, quantity: 3 })
    expect(getItemTotal(item)).toBe(4200)
  })

  it('returns totalPriceInCents × quantity for combo items', () => {
    const item = makeComboItem({ totalPriceInCents: 2580, quantity: 2 })
    expect(getItemTotal(item)).toBe(5160)
  })
})

// ---------------------------------------------------------------------------
// findMatchingProductItem
// ---------------------------------------------------------------------------

describe('findMatchingProductItem', () => {
  it('finds an existing product by productId', () => {
    const items: CartItem[] = [
      makeProductItem({ productId: 'original-cinnamon-rolls' }),
      makeProductItem({ cartItemId: 'product-choc-001', productId: 'chocolate-rolls', productName: 'Chocolate Rolls' }),
    ]

    const match = findMatchingProductItem(items, 'chocolate-rolls')
    expect(match).toBeDefined()
    expect(match!.productId).toBe('chocolate-rolls')
  })

  it('returns undefined when no matching product exists', () => {
    const items: CartItem[] = [
      makeProductItem({ productId: 'original-cinnamon-rolls' }),
    ]

    expect(findMatchingProductItem(items, 'strawberry-rolls')).toBeUndefined()
  })

  it('ignores combo items when searching for products', () => {
    const items: CartItem[] = [makeComboItem()]
    expect(findMatchingProductItem(items, 'bakery-duo')).toBeUndefined()
  })
})

// ---------------------------------------------------------------------------
// findMatchingComboItem
// ---------------------------------------------------------------------------

describe('findMatchingComboItem', () => {
  const selectionsA: ComboSlotSelection[] = [
    { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
    { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
  ]

  const selectionsB: ComboSlotSelection[] = [
    { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
    { slotId: 'duo-choice', productId: 'strawberry-rolls', quantity: 4 },
  ]

  it('matches by comboId AND identical selections', () => {
    const items: CartItem[] = [makeComboItem({ comboId: 'bakery-duo', selections: selectionsA })]

    const match = findMatchingComboItem(items, 'bakery-duo', selectionsA)
    expect(match).toBeDefined()
    expect(match!.comboId).toBe('bakery-duo')
  })

  it('returns undefined when selections differ', () => {
    const items: CartItem[] = [makeComboItem({ comboId: 'bakery-duo', selections: selectionsA })]

    expect(findMatchingComboItem(items, 'bakery-duo', selectionsB)).toBeUndefined()
  })

  it('returns undefined when comboId differs even if selections match', () => {
    const items: CartItem[] = [makeComboItem({ comboId: 'bakery-duo', selections: selectionsA })]

    expect(findMatchingComboItem(items, 'sweet-celebration', selectionsA)).toBeUndefined()
  })
})

// ---------------------------------------------------------------------------
// areComboSelectionsEqual
// ---------------------------------------------------------------------------

describe('areComboSelectionsEqual', () => {
  it('returns true for identical selections in different order', () => {
    const a: ComboSlotSelection[] = [
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
    ]
    const b: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ]

    expect(areComboSelectionsEqual(a, b)).toBe(true)
  })

  it('returns false for different selections', () => {
    const a: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ]
    const b: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'strawberry-rolls', quantity: 4 },
    ]

    expect(areComboSelectionsEqual(a, b)).toBe(false)
  })

  it('returns false when arrays have different lengths', () => {
    const a: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
    ]
    const b: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ]

    expect(areComboSelectionsEqual(a, b)).toBe(false)
  })

  it('returns false when quantities differ', () => {
    const a: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 8 },
      { slotId: 'celebration-picks', productId: 'chocolate-rolls', quantity: 4 },
    ]
    const b: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 6 },
      { slotId: 'celebration-picks', productId: 'chocolate-rolls', quantity: 6 },
    ]

    expect(areComboSelectionsEqual(a, b)).toBe(false)
  })
})
