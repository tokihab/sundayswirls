'use client'

import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import { CartItemCard } from './CartItemCard'
import type { CartItem, CartSummary } from '../types/cart.types'

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface CartPageProps {
  items: CartItem[]
  summary: CartSummary
  onUpdateQuantity: (cartItemId: string, quantity: number) => void
  onRemoveItem: (cartItemId: string) => void
  onClearCart: () => void
}

// ---------------------------------------------------------------------------
// CartPage
// ---------------------------------------------------------------------------

export function CartPage({
  items,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartPageProps) {
  const isEmpty = items.length === 0

  return (
    <section id="cart" className="scroll-mt-20 py-section-md">
      <div className="section-wrap">
        {isEmpty ? (
          <EmptyState />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
            {/* Left column — cart items */}
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-display-md font-semibold text-cocoa">
                  Your Order
                </h2>

                <button
                  onClick={onClearCart}
                  className="inline-flex items-center gap-1.5 text-body-sm text-cocoa-soft transition-colors hover:text-error"
                >
                  <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
                  Clear cart
                </button>
              </div>

              <ul className="flex flex-col gap-4" role="list">
                {items.map((item) => (
                  <li key={item.cartItemId}>
                    <CartItemCard
                      item={item}
                      onUpdateQuantity={onUpdateQuantity}
                      onRemove={onRemoveItem}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column — order summary */}
            <div className="lg:self-start">
              <OrderSummary items={items} summary={summary} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Order Summary sidebar
// ---------------------------------------------------------------------------

function OrderSummary({
  items,
  summary,
}: {
  items: CartItem[]
  summary: CartSummary
}) {
  const pieceWord = summary.totalPieces === 1 ? 'piece' : 'pieces'
  const itemWord = summary.itemCount === 1 ? 'item' : 'items'

  return (
    <div className="sticky top-24 rounded-card bg-paper p-6">
      <h3 className="mb-4 font-display text-display-sm font-semibold text-cocoa">
        Order Summary
      </h3>

      {/* Item count */}
      <p className="mb-4 text-body-sm text-cocoa-soft">
        {summary.itemCount} {itemWord} ({summary.totalPieces} {pieceWord})
      </p>

      {/* Line items */}
      <div className="mb-4 flex flex-col gap-2 border-b border-cocoa/10 pb-4">
        {items.map((item) => {
          const name =
            item.type === 'product' ? item.productName : item.comboName
          const lineTotal =
            item.type === 'product'
              ? item.unitPriceInCents * item.quantity
              : item.totalPriceInCents * item.quantity

          return (
            <div
              key={item.cartItemId}
              className="flex items-baseline justify-between gap-3"
            >
              <span className="min-w-0 truncate text-body-sm text-cocoa-soft">
                {item.quantity}× {name}
              </span>
              <span className="shrink-0 text-body-sm font-medium text-cocoa">
                {formatPrice(lineTotal)}
              </span>
            </div>
          )
        })}
      </div>

      {/* Subtotal */}
      <div className="mb-5 flex items-baseline justify-between">
        <span className="font-display text-body-lg font-semibold text-cocoa">
          Subtotal
        </span>
        <span className="font-display text-display-sm font-bold text-cocoa">
          {formatPrice(summary.subtotalInCents)}
        </span>
      </div>

      {/* Coming soon note */}
      <p className="mb-5 text-center font-accent text-lg text-cocoa-soft">
        Payment options coming soon
      </p>

      {/* Placeholder for customer info */}
      <div className="mb-5 rounded-card border-2 border-dashed border-cocoa/15 p-6 text-center">
        <p className="text-body-sm text-cocoa-soft/60">
          Customer details &amp; payment will be added here
        </p>
      </div>

      {/* Continue shopping */}
      <a
        href="#menu"
        className={cn(
          'flex w-full items-center justify-center gap-2 rounded-badge',
          'border-2 border-teal px-6 py-3',
          'font-body text-body-md font-semibold text-teal',
          'transition-colors hover:bg-teal hover:text-white',
        )}
      >
        <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
        Continue Shopping
      </a>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-section-md text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-paper">
        <ShoppingBag
          size={36}
          strokeWidth={1.5}
          className="text-cocoa-soft"
          aria-hidden="true"
        />
      </div>

      <h2 className="mb-2 font-display text-display-md font-semibold text-cocoa">
        Your Order
      </h2>

      <h3 className="mb-2 font-accent text-2xl text-cocoa-soft">
        Nothing here yet!
      </h3>

      <p className="mb-8 max-w-sm text-body-md text-cocoa-soft">
        Browse our menu and add your favourite cinnamon rolls to get started.
      </p>

      <a
        href="#menu"
        className={cn(
          'inline-flex items-center gap-2 rounded-badge',
          'bg-coral px-6 py-3 font-body text-body-md font-semibold text-white',
          'transition-colors hover:bg-coral-dark',
        )}
      >
        <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
        Browse the Menu
      </a>
    </div>
  )
}
