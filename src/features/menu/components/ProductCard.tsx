'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Plus, Info, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import type { Product } from '../types/product.types'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

/** Branded placeholder for products without a photo — sage background, Caveat handwritten name. */
function PlaceholderImage({ name }: { name: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-sage/30 p-6">
      <span className="text-center font-accent text-xl font-bold leading-tight text-cocoa/70">
        {name}
      </span>
    </div>
  )
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [showPopover, setShowPopover] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  const pieceLabel = product.quantity === 1 ? 'piece' : 'pieces'

  // The ingredient note: use product description if present, otherwise a TODO placeholder.
  const ingredientNote = product.description
    ? product.description
    : 'TODO: Ingredients not yet available. Contact us for allergen information.'

  // Close popover on click outside or Escape key
  useEffect(() => {
    if (!showPopover) return

    function handleClickOutside(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setShowPopover(false)
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setShowPopover(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [showPopover])

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      // relative + z-30 when popover is open ensures the card stacks above siblings
      // (Framer Motion transforms on siblings create stacking contexts)
      className={cn(
        'group relative flex flex-col rounded-card border border-cocoa/10 bg-white',
        'shadow-card transition-all duration-300 ease-smooth',
        'hover:-translate-y-0.5 hover:shadow-card-hover',
        showPopover && 'z-30'
      )}
    >
      {/* ── Image ─────────────────────────────────────────────────────────── */}
      {/* rounded-t-card clips image corners so article can drop overflow-hidden,
          allowing the popover to escape the card boundary. */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-card bg-cream">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.03]"
          />
        ) : (
          <PlaceholderImage name={product.name} />
        )}
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col p-4">
        {/* Row 1: product name (left) + price chip (right) */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-snug text-cocoa">
            {product.name}
          </h3>
          <span className="price-badge shrink-0">
            {formatPrice(product.priceInCents)}
          </span>
        </div>

        {/* Row 2: piece count */}
        <p className="mt-0.5 text-body-sm text-cocoa-soft">
          {product.quantity}&nbsp;{pieceLabel}
        </p>

        {/* Divider */}
        <hr className="my-3 border-cocoa/10" />

        {/* Row 3: ingredients link (left) + add button (right) */}
        <div className="relative flex items-center justify-between gap-3">
          {/* Ingredients trigger */}
          <button
            ref={triggerRef}
            onClick={() => setShowPopover((prev) => !prev)}
            aria-expanded={showPopover}
            aria-haspopup="dialog"
            className={cn(
              'inline-flex items-center gap-1 text-body-sm text-cocoa-soft',
              'underline underline-offset-2 transition-colors duration-200',
              'hover:text-teal focus-visible:text-teal focus-visible:outline-none'
            )}
          >
            <Info size={13} strokeWidth={2} aria-hidden="true" className="shrink-0" />
            Ingredients
          </button>

          {/* Floating ingredients popover — anchored above the action bar */}
          <AnimatePresence>
            {showPopover && (
              <motion.div
                ref={popoverRef}
                role="dialog"
                aria-label={`Ingredients for ${product.name}`}
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'absolute bottom-full left-0 z-20 mb-2 w-64',
                  'rounded-card border border-cocoa/10 bg-white p-4 shadow-float'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display text-sm font-semibold text-cocoa">
                    {product.name}
                  </p>
                  <button
                    onClick={() => {
                      setShowPopover(false)
                      triggerRef.current?.focus()
                    }}
                    aria-label="Close ingredients"
                    className={cn(
                      'mt-0.5 shrink-0 rounded text-cocoa-soft/60',
                      'transition-colors hover:text-cocoa',
                      'focus-visible:outline-2 focus-visible:outline-teal'
                    )}
                  >
                    <X size={14} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-2 text-body-sm leading-relaxed text-cocoa-soft">
                  {ingredientNote}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Add to cart */}
          <button
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-pill bg-coral px-3.5 py-1.5',
              'font-body text-body-sm font-semibold text-white',
              'transition-colors duration-200 ease-smooth',
              'hover:bg-coral-dark active:scale-[0.97]'
            )}
          >
            <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
