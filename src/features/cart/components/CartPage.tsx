'use client'

import { useState } from 'react'
import Image from 'next/image'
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
          <>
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
                {/* Card sits right below the last item — moves dynamically */}
                <ThankyouCard />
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
          </>
        )}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Order summary — owns delivery fields + WhatsApp validation
// ---------------------------------------------------------------------------

function OrderSummary({
  items,
  summary,
  onChangeDateClick,
}: {
  items: CartItem[]
  summary: CartSummary
  onChangeDateClick?: () => void
}) {
  const [address, setAddress] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  /** Set true when user attempts to order with empty required fields. */
  const [showValidation, setShowValidation] = useState(false)

  const addressMissing = !address.trim()
  const timeMissing    = !preferredTime.trim()
  const isValid        = !addressMissing && !timeMissing

  const pieceWord = summary.totalPieces === 1 ? 'piece' : 'pieces'

  const waUrl = buildWhatsAppUrl({
    items,
    subtotalInCents: summary.subtotalInCents,
    deliveryDate: summary.deliveryDate,
    address: address.trim() || undefined,
    preferredTime: preferredTime.trim() || undefined,
  })

  const formattedDate = summary.deliveryDate
    ? new Date(summary.deliveryDate).toLocaleDateString('en-NL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : null

  /** Validates required fields before opening WhatsApp. */
  function handleWhatsAppOrder() {
    if (!isValid) {
      setShowValidation(true)
      return
    }
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  /** Clear validation state whenever user edits a field. */
  function clearValidation() {
    if (showValidation) setShowValidation(false)
  }

  return (
    <div className="sticky top-24 rounded-card bg-paper p-6">
      <h3 className="mb-4 font-display text-display-sm font-semibold text-cocoa">
        Order Summary
      </h3>

      <p className="mb-4 text-body-sm text-cocoa-soft">
        {summary.itemCount} item{summary.itemCount !== 1 ? 's' : ''} ({summary.totalPieces}{' '}
        {pieceWord})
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

      {/* ── Required delivery details — all payment methods ───────── */}
      <div className="mb-5 space-y-3 border-b border-cocoa/10 pb-5">
        <p className="text-label font-semibold uppercase tracking-wide text-cocoa">
          Delivery Details
          <span className="ml-1 text-coral" aria-hidden="true">*</span>
        </p>

        {/* Address */}
        <div>
          <label
            htmlFor="delivery-address"
            className="mb-1 block text-body-sm font-semibold text-cocoa"
          >
            Delivery Address
            <span className="ml-1 text-coral" aria-hidden="true">*</span>
          </label>
          <input
            id="delivery-address"
            type="text"
            value={address}
            required
            aria-required="true"
            aria-invalid={showValidation && addressMissing ? 'true' : undefined}
            onChange={(e) => { setAddress(e.target.value); clearValidation() }}
            placeholder="Street + house number"
            className={cn(
              'w-full rounded-badge border bg-white px-3 py-2',
              'text-body-sm text-cocoa placeholder:text-cocoa-soft/50',
              'transition-colors focus:outline-none focus:ring-1',
              showValidation && addressMissing
                ? 'border-coral focus:border-coral focus:ring-coral'
                : 'border-cocoa/15 focus:border-teal focus:ring-teal',
            )}
          />
          {showValidation && addressMissing && (
            <p className="mt-1 text-label text-coral" role="alert">
              Please enter your delivery address.
            </p>
          )}
        </div>

        {/* Preferred delivery time */}
        <div>
          <label
            htmlFor="preferred-time"
            className="mb-1 block text-body-sm font-semibold text-cocoa"
          >
            Preferred Delivery Time
            <span className="ml-1 text-coral" aria-hidden="true">*</span>
          </label>
          <input
            id="preferred-time"
            type="text"
            value={preferredTime}
            required
            aria-required="true"
            aria-invalid={showValidation && timeMissing ? 'true' : undefined}
            onChange={(e) => { setPreferredTime(e.target.value); clearValidation() }}
            placeholder="e.g. Morning, 2:00 PM, Afternoon…"
            className={cn(
              'w-full rounded-badge border bg-white px-3 py-2',
              'text-body-sm text-cocoa placeholder:text-cocoa-soft/50',
              'transition-colors focus:outline-none focus:ring-1',
              showValidation && timeMissing
                ? 'border-coral focus:border-coral focus:ring-coral'
                : 'border-cocoa/15 focus:border-teal focus:ring-teal',
            )}
          />
          {showValidation && timeMissing && (
            <p className="mt-1 text-label text-coral" role="alert">
              Please enter your preferred delivery time.
            </p>
          )}
        </div>
      </div>

      {/* WhatsApp order button — validates required fields before opening */}
      <button
        type="button"
        onClick={handleWhatsAppOrder}
        className={cn(
          'mb-3 flex w-full items-center justify-center gap-2 rounded-pill py-3.5',
          'bg-[#25D366] font-body text-body-md font-semibold text-white shadow-card',
          'transition-opacity',
          isValid ? 'hover:opacity-90' : 'opacity-70',
        )}
      >
        <MessageCircle className="h-5 w-5" />
        Order via WhatsApp
      </button>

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

// ---------------------------------------------------------------------------
// Thank-you card — taped to the bottom of the checkout
// ---------------------------------------------------------------------------

function ThankyouCard() {
  return (
    <div className="mt-8 flex flex-col items-center py-4">
      <div className="relative">
        {/* Tape strip — left */}
        <div
          aria-hidden="true"
          className="absolute z-10 h-9 w-20 -rotate-[6deg]"
          style={{
            top: '-1rem',
            left: '18%',
            background: 'rgba(252, 240, 185, 0.90)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.14)',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 6px)',
          }}
        />
        {/* Tape strip — right */}
        <div
          aria-hidden="true"
          className="absolute z-10 h-9 w-20 rotate-[6deg]"
          style={{
            top: '-1rem',
            right: '18%',
            background: 'rgba(252, 240, 185, 0.90)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.14)',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 6px)',
          }}
        />
        {/* Card — slightly tilted */}
        <div className="-rotate-[4deg]">
          <Image
            src="/media/card.png"
            alt="Sunday Swirls thank-you card — included with every order"
            width={380}
            height={285}
            className="w-full max-w-[380px] rounded-xl shadow-2xl"
          />
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

function EmptyState() {
  return (
    <div id="cart" className="scroll-mt-24 py-section-sm text-center">
      <p className="font-brand text-4xl text-cocoa">
        Your cart is empty
      </p>
      <p className="mt-3 max-w-sm mx-auto text-body-lg text-cocoa-soft">
        Browse the menu and combos below, then come back here to place your order.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <a
          href="#menu"
          className="inline-block rounded-pill bg-coral px-8 py-3 font-body font-semibold text-white hover:bg-coral-dark transition-colors"
        >
          Explore the Menu
        </a>
        <a
          href="#combos"
          className="inline-block rounded-pill border-2 border-teal px-8 py-3 font-body font-semibold text-teal hover:bg-teal hover:text-white transition-colors"
        >
          See Combo Deals
        </a>
      </div>
    </div>
  )
}
