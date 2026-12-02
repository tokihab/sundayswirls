import type { CartItem, CartProductItem, CartComboItem, CartSummary } from '../types/cart.types'
import type { ComboSlotSelection } from '@/features/combos/types/combo.types'

/**
 * Generate a unique cart item ID for a product.
 */
export function generateProductCartId(productId: string): string {
  return `product-${productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

/**
 * Generate a unique cart item ID for a combo.
 * Includes a hash of selections to distinguish combos with different configurations.
 */
export function generateComboCartId(comboId: string): string {
  return `combo-${comboId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

/**
 * Check whether two combo selections are identical.
 * Used to determine if a new combo can merge with an existing cart item.
 */
export function areComboSelectionsEqual(
  a: ComboSlotSelection[],
  b: ComboSlotSelection[]
): boolean {
  if (a.length !== b.length) return false
  const sortKey = (s: ComboSlotSelection) => `${s.slotId}-${s.productId}`
  const sortedA = [...a].sort((x, y) => sortKey(x).localeCompare(sortKey(y)))
  const sortedB = [...b].sort((x, y) => sortKey(x).localeCompare(sortKey(y)))
  return sortedA.every(
    (sel, i) =>
      sel.slotId === sortedB[i].slotId &&
      sel.productId === sortedB[i].productId &&
      sel.quantity === sortedB[i].quantity
  )
}

/**
 * Find an existing cart item that matches a product (for quantity merging).
 */
export function findMatchingProductItem(
  items: CartItem[],
  productId: string
): CartProductItem | undefined {
  return items.find(
    (item): item is CartProductItem =>
      item.type === 'product' && item.productId === productId
  )
}

/**
 * Find an existing cart item that matches a combo with the same selections.
 */
export function findMatchingComboItem(
  items: CartItem[],
  comboId: string,
  selections: ComboSlotSelection[]
): CartComboItem | undefined {
  return items.find(
    (item): item is CartComboItem =>
      item.type === 'combo' &&
      item.comboId === comboId &&
      areComboSelectionsEqual(item.selections, selections)
  )
}

/**
 * Calculate the line total for a cart item, in cents.
 */
export function getItemTotal(item: CartItem): number {
  if (item.type === 'product') {
    return item.unitPriceInCents * item.quantity
  }
  return item.totalPriceInCents * item.quantity
}

/**
 * Calculate the cart summary from the current item list.
 */
export function calculateCartSummary(items: CartItem[]): CartSummary {
  let totalPieces = 0
  let subtotalInCents = 0

  for (const item of items) {
    if (item.type === 'product') {
      totalPieces += item.piecesPerUnit * item.quantity
      subtotalInCents += item.unitPriceInCents * item.quantity
    } else {
      totalPieces += item.totalRolls * item.quantity
      subtotalInCents += item.totalPriceInCents * item.quantity
    }
  }

  return {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPieces,
    subtotalInCents,
  }
}
