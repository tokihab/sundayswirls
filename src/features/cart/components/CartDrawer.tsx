'use client'

import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import { CartItemCard } from './CartItemCard'
import type { CartItem, CartSummary } from '../types/cart.types'

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  summary: CartSummary
  onUpdateQuantity: (cartItemId: string, quantity: number) => void
  onRemoveItem: (cartItemId: string) => void
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', damping: 30, stiffness: 300 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', damping: 30, stiffness: 300 },
  },
}

// ---------------------------------------------------------------------------
// CartDrawer
// ---------------------------------------------------------------------------

export function CartDrawer({
  isOpen,
  onClose,
  items,
  summary,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // ---- Body scroll lock ----
  useEffect(() => {
    if (!isOpen) return

    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  // ---- Focus management ----
  useEffect(() => {
    if (isOpen) {
      // Small delay to let animation start before focusing
      requestAnimationFrame(() => closeButtonRef.current?.focus())
    }
  }, [isOpen])

  // ---- Escape key ----
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (!isOpen) return
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleKeyDown])

  // ---- Focus trap ----
  useEffect(() => {
    if (!isOpen) return

    function trapFocus(e: KeyboardEvent) {
      if (e.key !== 'Tab' || !drawerRef.current) return

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', trapFocus)
    return () => document.removeEventListener('keydown', trapFocus)
  }, [isOpen])

  const isEmpty = items.length === 0

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-cocoa/40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.div
            key="cart-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col',
              'bg-cream shadow-drawer',
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cocoa/10 px-5 py-4">
              <h2 className="font-display text-display-sm font-semibold text-cocoa">
                Your Cart
              </h2>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                aria-label="Close cart"
                className={cn(
                  'inline-flex h-9 w-9 items-center justify-center rounded-badge',
                  'text-cocoa-soft transition-colors hover:bg-paper hover:text-cocoa',
                )}
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Body — scrollable */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {isEmpty ? (
                <EmptyCart />
              ) : (
                <ul className="flex flex-col gap-3" role="list">
                  {items.map((item) => (
                    <li key={item.cartItemId}>
                      <CartItemCard
                        item={item}
                        onUpdateQuantity={onUpdateQuantity}
                        onRemove={onRemoveItem}
                        compact
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer — sticky */}
            {!isEmpty && (
              <div className="border-t border-cocoa/10 bg-cream px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-body text-body-md text-cocoa-soft">
                    Subtotal
                  </span>
                  <span className="font-display text-display-sm font-bold text-cocoa">
                    {formatPrice(summary.subtotalInCents)}
                  </span>
                </div>

                <a
                  href="#cart"
                  onClick={onClose}
                  className={cn(
                    'flex w-full items-center justify-center gap-2 rounded-badge',
                    'bg-teal px-6 py-3 font-body text-body-md font-semibold text-white',
                    'transition-colors hover:bg-teal-light active:scale-[0.98]',
                  )}
                >
                  <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" />
                  View Full Cart
                </a>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {/* Decorative swirl */}
      <svg
        viewBox="0 0 80 32"
        fill="none"
        className="mb-4 w-20 opacity-30"
        aria-hidden="true"
      >
        <path
          d="M0 16 Q 10 4 20 16 T 40 16 T 60 16 T 80 16"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-coral"
        />
      </svg>

      <h3 className="mb-1 font-accent text-2xl text-cocoa">
        Your cart is empty
      </h3>
      <p className="mb-6 text-body-sm text-cocoa-soft">
        Looks like you haven't added anything yet.
      </p>

      <a
        href="#menu"
        className={cn(
          'inline-flex items-center gap-2 rounded-badge',
          'bg-coral px-5 py-2.5 font-body text-body-sm font-semibold text-white',
          'transition-colors hover:bg-coral-dark',
        )}
      >
        Start browsing our menu
      </a>
    </div>
  )
}
