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

/** Branded placeholder for products without a photo. */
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

  const ingredientNote = product.description
    ? product.description
    : 'Ingredients not yet available. Contact us for allergen information.'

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
      className={cn(
        'group relative flex flex-col rounded-lg border border-cocoa/10 bg-white',
        'transition-shadow duration-200',
        'hover:shadow-card-hover',
        showPopover && 'z-30'
      )}
    >
      {/* ── Image ─────────────────────────────────────────────────── */}
      <div className="relative aspect-[4/3] bg-white">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain"
          />
        ) : (
          <PlaceholderImage name={product.name} />
        )}
      </div>

      {/* ── Content ───────────────────────────────────────────────── */}
      <div className="relative flex flex-1 flex-col p-3">
        {/* Row 1: product name + weight/count */}
        <h3 className="font-display text-base font-semibold leading-snug text-cocoa">
          {product.name}
        </h3>
        <p className="mt-0.5 text-body-sm text-cocoa-soft">
          {product.quantity}&nbsp;{pieceLabel}
        </p>

        {/* Row 2: ingredients link (left) + price chip (right) */}
        {/* pr-10 reserves space so the absolute + button doesn't overlay the chip */}
        <div className="relative mt-2 flex items-center justify-between gap-2 pr-10">
          {/* Ingredients trigger */}
          <button
            ref={triggerRef}
            onClick={(e) => {
              e.stopPropagation()
              setShowPopover((prev) => !prev)
            }}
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

          {/* Floating ingredients popover */}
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
                  'rounded-lg border border-cocoa/10 bg-white p-4 shadow-float'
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

          {/* Price chip */}
          <span className="shrink-0 rounded-full bg-paper px-2.5 py-0.5 font-display text-sm font-bold text-cocoa">
            {formatPrice(product.priceInCents)}
          </span>
        </div>
      </div>

      {/* ── Subtle add-to-cart "+" button — bottom-right corner ─── */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onAddToCart(product)
        }}
        aria-label={`Add ${product.name} to cart`}
        className={cn(
          'absolute bottom-2 right-2 z-10',
          'flex h-8 w-8 items-center justify-center rounded-full',
          'bg-coral text-white shadow-sm',
          'transition-all duration-200 ease-smooth',
          'hover:bg-coral-dark hover:shadow-md active:scale-95'
        )}
      >
        <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </motion.article>
  )
}
