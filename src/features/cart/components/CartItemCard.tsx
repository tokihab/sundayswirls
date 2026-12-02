'use client'

import Image from 'next/image'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import { getProductById } from '@/features/menu/data/products'
import type { CartItem, CartComboItem } from '../types/cart.types'
import type { ComboSlotSelection } from '@/features/combos/types/combo.types'

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface CartItemCardProps {
  item: CartItem
  onUpdateQuantity: (cartItemId: string, quantity: number) => void
  onRemove: (cartItemId: string) => void
  /** Compact layout for the drawer; full layout for the cart page */
  compact?: boolean
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Aggregate selections by productId → "4× Original, 4× Chocolate, …" */
function getSelectionSummary(selections: ComboSlotSelection[]): string {
  const grouped = new Map<string, number>()
  for (const sel of selections) {
    grouped.set(sel.productId, (grouped.get(sel.productId) ?? 0) + sel.quantity)
  }
  return Array.from(grouped.entries())
    .map(([productId, qty]) => {
      const product = getProductById(productId)
      const name = product?.name ?? productId
      return `${qty}× ${name}`
    })
    .join(', ')
}

function getLineTotal(item: CartItem): number {
  if (item.type === 'product') return item.unitPriceInCents * item.quantity
  return item.totalPriceInCents * item.quantity
}

function getUnitPrice(item: CartItem): number {
  if (item.type === 'product') return item.unitPriceInCents
  return item.totalPriceInCents
}

// ---------------------------------------------------------------------------
// Thumbnail placeholder (branded, for items without images)
// ---------------------------------------------------------------------------

function Thumbnail({
  src,
  alt,
  compact,
}: {
  src: string | null
  alt: string
  compact?: boolean
}) {
  const size = compact ? 56 : 64

  if (src) {
    return (
      <div
        className={cn(
          'relative shrink-0 overflow-hidden rounded-badge bg-cream',
          compact ? 'h-14 w-14' : 'h-16 w-16',
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-badge bg-sage-pale',
        compact ? 'h-14 w-14' : 'h-16 w-16',
      )}
    >
      <span className="font-display text-lg font-semibold text-cocoa/40">
        {alt.charAt(0)}
      </span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Quantity controls
// ---------------------------------------------------------------------------

function QuantityControls({
  quantity,
  onDecrement,
  onIncrement,
  compact,
}: {
  quantity: number
  onDecrement: () => void
  onIncrement: () => void
  compact?: boolean
}) {
  return (
    <div className="inline-flex items-center gap-0.5 rounded-badge border border-cocoa/15 bg-cream">
      <button
        onClick={onDecrement}
        aria-label="Decrease quantity"
        className={cn(
          'inline-flex items-center justify-center rounded-l-badge text-cocoa-soft',
          'transition-colors hover:bg-paper hover:text-cocoa',
          compact ? 'h-7 w-7' : 'h-8 w-8',
        )}
      >
        <Minus size={compact ? 14 : 16} strokeWidth={2.5} aria-hidden="true" />
      </button>

      <span
        className={cn(
          'inline-flex min-w-[1.75rem] items-center justify-center font-body font-semibold text-cocoa',
          compact ? 'text-body-sm' : 'text-body-md',
        )}
      >
        {quantity}
      </span>

      <button
        onClick={onIncrement}
        aria-label="Increase quantity"
        className={cn(
          'inline-flex items-center justify-center rounded-r-badge text-cocoa-soft',
          'transition-colors hover:bg-paper hover:text-cocoa',
          compact ? 'h-7 w-7' : 'h-8 w-8',
        )}
      >
        <Plus size={compact ? 14 : 16} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// CartItemCard
// ---------------------------------------------------------------------------

export function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
  compact = false,
}: CartItemCardProps) {
  const name = item.type === 'product' ? item.productName : item.comboName
  const lineTotal = getLineTotal(item)
  const unitPrice = getUnitPrice(item)

  return (
    <article
      className={cn(
        'flex gap-3 rounded-card border border-cocoa/10 bg-white',
        compact ? 'p-3' : 'p-4',
      )}
    >
      <Thumbnail src={item.image} alt={name} compact={compact} />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {/* Name + line total */}
        <div className="flex items-start justify-between gap-2">
          <h3
            className={cn(
              'font-display font-semibold text-cocoa',
              compact ? 'text-body-sm' : 'text-body-md',
            )}
          >
            {name}
          </h3>
          <span
            className={cn(
              'shrink-0 font-display font-bold text-cocoa',
              compact ? 'text-body-sm' : 'text-body-md',
            )}
          >
            {formatPrice(lineTotal)}
          </span>
        </div>

        {/* Product-specific info */}
        {item.type === 'product' && (
          <p className="text-label text-cocoa-soft">
            {item.piecesPerUnit} pieces per pack · {formatPrice(unitPrice)}
          </p>
        )}

        {/* Combo-specific info */}
        {item.type === 'combo' && (
          <ComboDetails item={item} compact={compact} />
        )}

        {/* Controls row */}
        <div className="mt-1 flex items-center gap-3">
          <QuantityControls
            quantity={item.quantity}
            onDecrement={() =>
              onUpdateQuantity(item.cartItemId, item.quantity - 1)
            }
            onIncrement={() =>
              onUpdateQuantity(item.cartItemId, item.quantity + 1)
            }
            compact={compact}
          />

          <button
            onClick={() => onRemove(item.cartItemId)}
            aria-label={`Remove ${name} from cart`}
            className="inline-flex items-center gap-1 text-body-sm text-cocoa-soft transition-colors hover:text-error"
          >
            <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
            <span className={cn(compact && 'sr-only')}>Remove</span>
          </button>
        </div>
      </div>
    </article>
  )
}

// ---------------------------------------------------------------------------
// Combo details sub-component
// ---------------------------------------------------------------------------

function ComboDetails({
  item,
  compact,
}: {
  item: CartComboItem
  compact?: boolean
}) {
  const flavourSummary = getSelectionSummary(item.selections)

  return (
    <div className="flex flex-col gap-0.5">
      <p
        className={cn(
          'text-cocoa-soft',
          compact ? 'text-label' : 'text-body-sm',
        )}
      >
        {flavourSummary}
      </p>

      {item.surchargeInCents > 0 && (
        <p className="text-label text-coral">
          Includes premium surcharge: +{formatPrice(item.surchargeInCents)}
        </p>
      )}

      <p className="text-label text-cocoa-soft">
        {formatPrice(item.basePriceInCents)}
        {item.surchargeInCents > 0 && (
          <> + {formatPrice(item.surchargeInCents)} surcharge</>
        )}{' '}
        · {item.totalRolls} rolls
      </p>
    </div>
  )
}
