'use client'

import { MessageCircle, Trash2, ArrowLeft, CalendarDays } from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import { CartItemCard } from './CartItemCard'
import { buildWhatsAppUrl } from '../logic/whatsapp-order'
import type { CartItem, CartSummary } from '../types/cart.types'

interface CartPageProps {
  items: CartItem[]
  summary: CartSummary
  onUpdateQuantity: (cartItemId: string, quantity: number) => void
  onRemoveItem: (cartItemId: string) => void
  onClearCart: () => void
  onChangeDateClick?: () => void
}

export function CartPage({
  items,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onChangeDateClick,
}: CartPageProps) {
  const isEmpty = items.length === 0

  return (
    <section id="cart" className="scroll-mt-20">
      <div className="section-wrap">
        {isEmpty ? (
          <EmptyState />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
            {/* Left — items */}
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-display-md font-semibold text-cocoa">
                  Your Order
                </h2>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="flex items-center gap-1.5 text-body-sm text-cocoa-soft transition-colors hover:text-error"
                >
                  <Trash2 size={14} />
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

            {/* Right — summary */}
            <div className="lg:self-start">
              <OrderSummary
                items={items}
                summary={summary}
                onChangeDateClick={onChangeDateClick}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function OrderSummary({
  items,
  summary,
  onChangeDateClick,
}: {
  items: CartItem[]
  summary: CartSummary
  onChangeDateClick?: () => void
}) {
  const pieceWord = summary.totalPieces === 1 ? 'piece' : 'pieces'
  const waUrl = buildWhatsAppUrl({
    items,
    subtotalInCents: summary.subtotalInCents,
    deliveryDate: summary.deliveryDate,
  })

  const formattedDate = summary.deliveryDate
    ? new Date(summary.deliveryDate).toLocaleDateString('en-NL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : null

  return (
    <div className="sticky top-24 rounded-card bg-paper p-6">
      <h3 className="mb-4 font-display text-display-sm font-semibold text-cocoa">
        Order Summary
      </h3>

      <p className="mb-4 text-body-sm text-cocoa-soft">
        {summary.itemCount} item{summary.itemCount !== 1 ? 's' : ''} ({summary.totalPieces} {pieceWord})
      </p>

      {/* Line items */}
      <div className="mb-4 flex flex-col gap-2 border-b border-cocoa/10 pb-4">
        {items.map((item) => {
          const name = item.type === 'product' ? item.productName : item.comboName
          const lineTotal =
            item.type === 'product'
              ? item.unitPriceInCents * item.quantity
              : item.totalPriceInCents * item.quantity
          return (
            <div key={item.cartItemId} className="flex items-baseline justify-between gap-3">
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
      <div className="mb-4 flex items-baseline justify-between">
        <span className="font-display text-body-lg font-semibold text-cocoa">Subtotal</span>
        <span className="font-display text-display-sm font-bold text-cocoa">
          {formatPrice(summary.subtotalInCents)}
        </span>
      </div>

      {/* Delivery date */}
      <div className="mb-5 rounded-badge bg-teal-pale px-4 py-3">
        <div className="flex items-center gap-2 text-body-sm font-semibold text-teal">
          <CalendarDays className="h-4 w-4 shrink-0" />
          {formattedDate ? (
            <span>{formattedDate}</span>
          ) : (
            <span className="text-cocoa-soft">No delivery date selected</span>
          )}
        </div>
        <button
          type="button"
          onClick={onChangeDateClick}
          className="mt-1 text-label text-teal underline hover:no-underline"
        >
          {formattedDate ? 'Change date' : 'Select delivery date'}
        </button>
      </div>

      {/* WhatsApp order button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'mb-3 flex w-full items-center justify-center gap-2 rounded-pill py-3.5',
          'bg-[#25D366] text-white font-body text-body-md font-semibold',
          'transition-opacity hover:opacity-90 shadow-card',
        )}
      >
        <MessageCircle className="h-5 w-5" />
        Order via WhatsApp
      </a>

      <p className="mb-4 text-center text-label text-cocoa-soft">
        Opens WhatsApp with your order details
      </p>

      <a
        href="#menu"
        className={cn(
          'flex w-full items-center justify-center gap-2 rounded-badge',
          'border-2 border-cocoa/20 px-6 py-3',
          'font-body text-body-sm font-semibold text-cocoa-soft',
          'transition-colors hover:border-teal hover:text-teal',
        )}
      >
        <ArrowLeft size={16} />
        Continue Shopping
      </a>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="py-section-md text-center">
      <p className="font-brand text-4xl text-cocoa-soft">Your cart is empty</p>
      <p className="mt-3 text-body-lg text-cocoa-soft">
        Browse our menu and add your favourite rolls.
      </p>
      <a
        href="#menu"
        className="mt-6 inline-block rounded-pill bg-coral px-8 py-3 font-body font-semibold text-white hover:bg-coral-dark"
      >
        Explore the Menu
      </a>
    </div>
  )
}
