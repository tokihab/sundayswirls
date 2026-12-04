'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import {
  Trash2, ArrowLeft, CalendarDays, User, MapPin, CreditCard,
  Banknote, AlertCircle, Loader2, CheckCircle, ShoppingBag,
} from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import { CartItemCard } from './CartItemCard'
import type { CartItem, CartSummary } from '../types/cart.types'

// ─── Types ───────────────────────────────────────────────────────────────────

interface CartPageProps {
  items: CartItem[]
  summary: CartSummary
  onUpdateQuantity: (cartItemId: string, quantity: number) => void
  onRemoveItem: (cartItemId: string) => void
  onClearCart: () => void
  onChangeDateClick?: () => void
}

type PaymentMethod = 'mollie' | 'cash'
interface Customer { name: string; email: string; phone: string }
interface OrderPlaced { orderId: string; message: string; customerName: string }

const CUSTOMER_KEY = 'sundayswirls_customer'

// ─── CartPage ────────────────────────────────────────────────────────────────

export function CartPage({
  items,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onChangeDateClick,
}: CartPageProps) {
  const [orderPlaced, setOrderPlaced] = useState<OrderPlaced | null>(null)
  const isEmpty = items.length === 0

  function handleOrderSuccess(orderId: string, message: string, customerName: string) {
    onClearCart()
    setOrderPlaced({ orderId, message, customerName })
  }

  return (
    <section id="cart" className="scroll-mt-20">
      <div className="section-wrap">
        {orderPlaced ? (
          <SuccessScreen
            orderId={orderPlaced.orderId}
            message={orderPlaced.message}
            customerName={orderPlaced.customerName}
            onReset={() => setOrderPlaced(null)}
          />
        ) : isEmpty ? (
          <EmptyState />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-12">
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

            {/* Right — checkout form */}
            <div className="lg:self-start">
              <CheckoutPanel
                items={items}
                summary={summary}
                onChangeDateClick={onChangeDateClick}
                onOrderSuccess={handleOrderSuccess}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── SuccessScreen ────────────────────────────────────────────────────────────
// Shown after a successful order. Contains the thank-you card.

function SuccessScreen({
  orderId,
  message,
  customerName,
  onReset,
}: {
  orderId: string
  message: string
  customerName: string
  onReset: () => void
}) {
  const shortId = orderId.startsWith('email-')
    ? orderId.replace('email-', '#').slice(0, 12)
    : `#${orderId.slice(0, 8).toUpperCase()}`

  return (
    <div className="py-section-sm flex flex-col items-center text-center">
      {/* Confirmation copy */}
      <CheckCircle className="mb-4 h-12 w-12 text-teal" strokeWidth={1.5} />
      <h2 className="font-display text-display-lg font-bold text-cocoa">
        Thank you, {customerName.split(' ')[0]}!
      </h2>
      <p className="mt-2 max-w-md text-body-lg text-cocoa-soft">{message}</p>
      <p className="mt-1 text-label text-cocoa-soft">
        Order&nbsp;{shortId} · A receipt has been sent to your email.
      </p>

      {/* The taped thank-you card */}
      <ThankyouCard />

      {/* CTA */}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="#menu"
          className="inline-flex items-center gap-2 rounded-pill bg-teal px-8 py-3 font-body font-semibold text-white hover:opacity-90 transition-opacity"
        >
          <ShoppingBag size={16} />
          Continue Shopping
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-pill border-2 border-cocoa/20 px-8 py-3 font-body font-semibold text-cocoa-soft hover:border-teal hover:text-teal transition-colors"
        >
          View Empty Cart
        </button>
      </div>
    </div>
  )
}

// ─── CheckoutPanel ────────────────────────────────────────────────────────────

function CheckoutPanel({
  items,
  summary,
  onChangeDateClick,
  onOrderSuccess,
}: {
  items: CartItem[]
  summary: CartSummary
  onChangeDateClick?: () => void
  onOrderSuccess: (orderId: string, message: string, customerName: string) => void
}) {
  // ── Customer — persisted in localStorage ──────────────────────────────────
  const [customer, setCustomer] = useState<Customer>({ name: '', email: '', phone: '' })
  const [customerLoaded, setCustomerLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CUSTOMER_KEY)
      if (stored) setCustomer(JSON.parse(stored))
    } catch {}
    setCustomerLoaded(true)
  }, [])

  const updateCustomer = useCallback((field: keyof Customer, value: string) => {
    setCustomer((prev) => {
      const next = { ...prev, [field]: value }
      try { localStorage.setItem(CUSTOMER_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  // ── Delivery details ───────────────────────────────────────────────────────
  const [address, setAddress]               = useState('')
  const [preferredTime, setPreferredTime]   = useState('')
  const [paymentMethod, setPaymentMethod]   = useState<PaymentMethod>('cash')

  // ── Submission state ───────────────────────────────────────────────────────
  const [showValidation, setShowValidation] = useState(false)
  const [isSubmitting, setIsSubmitting]     = useState(false)
  const [submitError, setSubmitError]       = useState<string | null>(null)

  // ── Validation ─────────────────────────────────────────────────────────────
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const missing = {
    name:    !customer.name.trim(),
    email:   !customer.email.trim() || !EMAIL_RE.test(customer.email),
    phone:   !customer.phone.trim(),
    address: !address.trim(),
    time:    !preferredTime.trim(),
  }
  const isValid = Object.values(missing).every((v) => !v)

  const formattedDate = summary.deliveryDate
    ? new Date(summary.deliveryDate).toLocaleDateString('en-NL', {
        weekday: 'long', day: 'numeric', month: 'long',
      })
    : null

  // ── Submit ─────────────────────────────────────────────────────────────────
  async function handlePlaceOrder() {
    if (!isValid) { setShowValidation(true); return }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const res = await fetch('/api/order', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items,
          totalCents:   summary.subtotalInCents,
          address:      address.trim(),
          deliveryTime: preferredTime.trim(),
          deliveryDate: summary.deliveryDate ?? null,
          paymentMethod,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Something went wrong.')

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
        return
      }

      onOrderSuccess(data.orderId, data.message, customer.name)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // ── Helpers ────────────────────────────────────────────────────────────────
  const inputBase = 'w-full rounded-badge border bg-white px-3 py-2 text-body-sm text-cocoa placeholder:text-cocoa-soft/50 transition-colors focus:outline-none focus:ring-1'
  const inputOk   = 'border-cocoa/15 focus:border-teal focus:ring-teal'
  const inputErr  = 'border-coral focus:border-coral focus:ring-coral'

  function field(
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    invalid: boolean,
    errorMsg: string,
    extra?: React.InputHTMLAttributes<HTMLInputElement>,
  ) {
    return (
      <div>
        <label htmlFor={id} className="mb-1 block text-body-sm font-semibold text-cocoa">
          {label} <span className="text-coral" aria-hidden="true">*</span>
        </label>
        <input
          id={id}
          value={value}
          onChange={(e) => { onChange(e.target.value); if (showValidation) setShowValidation(false); if (submitError) setSubmitError(null) }}
          required
          aria-required="true"
          aria-invalid={showValidation && invalid ? 'true' : undefined}
          className={cn(inputBase, showValidation && invalid ? inputErr : inputOk)}
          {...extra}
        />
        {showValidation && invalid && (
          <p className="mt-1 text-label text-coral" role="alert">{errorMsg}</p>
        )}
      </div>
    )
  }

  return (
    <div className="sticky top-24 rounded-card bg-paper p-6 space-y-5">

      {/* Order summary */}
      <div>
        <h3 className="mb-3 font-display text-display-sm font-semibold text-cocoa">Order Summary</h3>
        <div className="flex flex-col gap-1.5 border-b border-cocoa/10 pb-4">
          {items.map((item) => {
            const name      = item.type === 'product' ? item.productName : item.comboName
            const lineTotal = item.type === 'product'
              ? item.unitPriceInCents  * item.quantity
              : item.totalPriceInCents * item.quantity
            return (
              <div key={item.cartItemId} className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 truncate text-body-sm text-cocoa-soft">{item.quantity}× {name}</span>
                <span className="shrink-0 text-body-sm font-medium text-cocoa">{formatPrice(lineTotal)}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="font-display text-body-lg font-semibold text-cocoa">Total</span>
          <span className="font-display text-display-sm font-bold text-cocoa">{formatPrice(summary.subtotalInCents)}</span>
        </div>
      </div>

      {/* Delivery date */}
      <div className="rounded-badge bg-teal-pale px-4 py-3">
        <div className="flex items-center gap-2 text-body-sm font-semibold text-teal">
          <CalendarDays className="h-4 w-4 shrink-0" />
          {formattedDate
            ? <span>{formattedDate}</span>
            : <span className="text-cocoa-soft">No delivery date selected</span>}
        </div>
        <button type="button" onClick={onChangeDateClick} className="mt-1 text-label text-teal underline hover:no-underline">
          {formattedDate ? 'Change date' : 'Select delivery date'}
        </button>
      </div>

      {/* Customer info */}
      <section aria-labelledby="cust-heading">
        <div className="mb-3 flex items-center gap-2">
          <User className="h-4 w-4 text-cocoa-soft" aria-hidden="true" />
          <h4 id="cust-heading" className="text-label font-bold uppercase tracking-wide text-cocoa">Your Details</h4>
          {customerLoaded && customer.name && (
            <span className="ml-auto text-label text-teal">Remembered</span>
          )}
        </div>
        <div className="space-y-3">
          {field('cust-name',  'Full Name',     customer.name,  (v) => updateCustomer('name',  v), missing.name,  'Please enter your name.',         { placeholder: 'Jane Doe',           autoComplete: 'name' })}
          {field('cust-email', 'Email Address', customer.email, (v) => updateCustomer('email', v), missing.email, 'Please enter a valid email.',     { type: 'email', placeholder: 'jane@example.com', autoComplete: 'email' })}
          {field('cust-phone', 'Phone Number',  customer.phone, (v) => updateCustomer('phone', v), missing.phone, 'Please enter your phone number.', { type: 'tel',   placeholder: '+31 6 …',           autoComplete: 'tel' })}
        </div>
        <p className="mt-2 text-label text-cocoa-soft">Saved on this device for future orders.</p>
      </section>

      {/* Delivery details */}
      <section aria-labelledby="del-heading">
        <div className="mb-3 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-cocoa-soft" aria-hidden="true" />
          <h4 id="del-heading" className="text-label font-bold uppercase tracking-wide text-cocoa">Delivery Details</h4>
        </div>
        <div className="space-y-3">
          {field('del-address', 'Delivery Address',       address,       (v) => setAddress(v),       missing.address, 'Please enter your address.',      { placeholder: 'Street + house number', autoComplete: 'street-address' })}
          {field('del-time',    'Preferred Delivery Time', preferredTime, (v) => setPreferredTime(v), missing.time,    'Please enter a preferred time.',  { placeholder: 'e.g. Morning, 2:00 PM…' })}
        </div>
      </section>

      {/* Payment method */}
      <section aria-labelledby="pay-heading">
        <div className="mb-3 flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-cocoa-soft" aria-hidden="true" />
          <h4 id="pay-heading" className="text-label font-bold uppercase tracking-wide text-cocoa">Payment Method</h4>
        </div>
        <div className="space-y-2">
          <label className={cn('flex cursor-pointer items-start gap-3 rounded-badge border p-3 transition-colors', paymentMethod === 'mollie' ? 'border-teal bg-teal-pale/40' : 'border-cocoa/15 hover:border-teal/40')}>
            <input type="radio" name="payment" value="mollie" checked={paymentMethod === 'mollie'} onChange={() => setPaymentMethod('mollie')} className="mt-0.5 accent-teal" />
            <div>
              <span className="text-body-sm font-semibold text-cocoa">Pay Online (iDEAL / Card)</span>
              <span className="ml-2 rounded-full bg-teal/10 px-2 py-0.5 text-label font-medium text-teal">Coming soon</span>
              <p className="mt-0.5 text-label text-cocoa-soft">Secure checkout via Mollie — iDEAL, credit/debit card</p>
            </div>
          </label>

          <label className={cn('flex cursor-pointer items-start gap-3 rounded-badge border p-3 transition-colors', paymentMethod === 'cash' ? 'border-teal bg-teal-pale/40' : 'border-cocoa/15 hover:border-teal/40')}>
            <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="mt-0.5 accent-teal" />
            <div>
              <Banknote className="mb-0.5 inline h-4 w-4 text-cocoa-soft" aria-hidden="true" />
              <span className="ml-1 text-body-sm font-semibold text-cocoa">Cash on Delivery</span>
              <p className="mt-0.5 text-label text-cocoa-soft">Pay in cash when your order arrives</p>
            </div>
          </label>
        </div>
      </section>

      {/* Error */}
      {submitError && (
        <div className="flex items-start gap-2 rounded-badge border border-coral/30 bg-coral/5 p-3">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
          <p className="text-body-sm text-coral">{submitError}</p>
        </div>
      )}

      {/* Place order */}
      <button
        type="button"
        onClick={handlePlaceOrder}
        disabled={isSubmitting}
        className={cn(
          'flex w-full items-center justify-center gap-2 rounded-pill py-3.5',
          'font-body text-body-md font-semibold text-white shadow-card transition-opacity',
          isSubmitting ? 'bg-teal/70 cursor-not-allowed' : 'bg-teal hover:opacity-90',
        )}
      >
        {isSubmitting
          ? <><Loader2 className="h-5 w-5 animate-spin" /> Placing Order…</>
          : 'Place Order'}
      </button>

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

// ─── ThankyouCard ─────────────────────────────────────────────────────────────

function ThankyouCard() {
  return (
    <div className="mt-10 flex flex-col items-center">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute z-10 h-9 w-20 -rotate-[6deg]"
          style={{
            top: '-1rem', left: '18%',
            background: 'rgba(252,240,185,0.90)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.14)',
            backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.04) 3px,rgba(0,0,0,0.04) 6px)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute z-10 h-9 w-20 rotate-[6deg]"
          style={{
            top: '-1rem', right: '18%',
            background: 'rgba(252,240,185,0.90)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.14)',
            backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.04) 3px,rgba(0,0,0,0.04) 6px)',
          }}
        />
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

// ─── EmptyState ───────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div id="cart" className="scroll-mt-24 py-section-sm text-center">
      <p className="font-brand text-4xl text-cocoa">Your cart is empty</p>
      <p className="mt-3 mx-auto max-w-sm text-body-lg text-cocoa-soft">
        Add something delicious from the menu or combos below.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <a
          href="#menu"
          className="inline-flex items-center gap-2 rounded-pill bg-coral px-8 py-3 font-body font-semibold text-white hover:bg-coral-dark transition-colors"
        >
          <ShoppingBag size={16} />
          Continue Shopping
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
