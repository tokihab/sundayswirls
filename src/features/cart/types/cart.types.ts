/**
 * Sunday Swirls — Cart type definitions.
 *
 * Key design decisions:
 * - All prices in integer cents.
 * - Combo selections are part of the cart item identity:
 *   two combos with different flavour selections are separate line items.
 * - Cart items use a generated ID (not just productId) to support this.
 */

import type { ComboSlotSelection } from '@/features/combos/types/combo.types'

export type CartItemType = 'product' | 'combo'

export interface CartProductItem {
  type: 'product'
  /** Unique cart line ID */
  cartItemId: string
  productId: string
  productName: string
  image: string | null
  /** Unit price in cents */
  unitPriceInCents: number
  quantity: number
  /** Pieces per unit (e.g. 4 rolls per pack) */
  piecesPerUnit: number
}

export interface CartComboItem {
  type: 'combo'
  /** Unique cart line ID */
  cartItemId: string
  comboId: string
  comboName: string
  image: string | null
  /** Base combo price in cents */
  basePriceInCents: number
  /** Additional surcharges for premium flavours, in cents */
  surchargeInCents: number
  /** Total price = base + surcharge */
  totalPriceInCents: number
  quantity: number
  /** The specific flavour selections for this combo instance */
  selections: ComboSlotSelection[]
  /** Total rolls in this combo */
  totalRolls: number
}

export type CartItem = CartProductItem | CartComboItem

export interface CartState {
  items: CartItem[]
  /** Timestamp of last modification (for localStorage sync) */
  lastModified: number
  /** ISO date string chosen by customer for delivery, e.g. "2025-06-07" */
  deliveryDate?: string
}

export interface CartSummary {
  items: CartItem[]
  itemCount: number
  totalPieces: number
  subtotalInCents: number
  deliveryDate?: string
}
