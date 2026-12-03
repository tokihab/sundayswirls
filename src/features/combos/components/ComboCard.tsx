'use client'

import Image from 'next/image'
import { Package } from 'lucide-react'
import type { ComboDefinition, ComboSlotSelection } from '../types/combo.types'
import { getComboBoxImages } from '@/features/menu/data/combos'
import { formatPrice } from '@/shared/utils/format-price'
import { cn } from '@/shared/lib/cn'

interface ComboCardProps {
  combo: ComboDefinition
  /** Full selections (locked + user) for live box image display. */
  selections: ComboSlotSelection[]
  isActive: boolean
  isComplete: boolean
  onTogglePicker: (comboId: string) => void
  onAddToCart: () => void
}

export function ComboCard({
  combo,
  selections,
  isActive,
  isComplete,
  onTogglePicker,
  onAddToCart,
}: ComboCardProps) {
  const savingsPercent = Math.round(
    ((combo.originalPriceInCents - combo.priceInCents) / combo.originalPriceInCents) * 100,
  )

  const boxImages = getComboBoxImages(combo.id, selections)

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-card border bg-white shadow-card transition-all duration-300',
        isActive
          ? 'border-teal shadow-card-hover'
          : 'border-cocoa/10 hover:-translate-y-1 hover:shadow-card-hover',
      )}
    >
      {/* Dynamic box image display — larger (h-48) */}
      <div className="relative overflow-hidden bg-paper px-6 pb-4 pt-6">
        <div className="flex h-48 items-center justify-center gap-3">
          {boxImages.map((src, i) => (
            <div key={i} className="relative h-full max-w-[140px] flex-1">
              <Image
                src={src}
                alt={`${combo.name} — box ${i + 1}`}
                fill
                className="object-contain"
                sizes="140px"
              />
            </div>
          ))}
        </div>

        {/* Savings badge */}
        <span className="absolute right-3 top-3 rounded-badge bg-coral px-3 py-1 font-display text-sm font-bold text-white shadow-float">
          Save {savingsPercent}%
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-display-sm font-bold text-cocoa">{combo.name}</h3>
        <p className="mt-2 text-body-md text-cocoa-soft">{combo.description}</p>

        {/* Rolls indicator */}
        <div className="mt-3 flex items-center gap-2 text-body-sm text-cocoa-soft">
          <Package className="h-4 w-4 text-teal" />
          <span>{combo.totalRolls} rolls</span>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-display-md font-bold text-cocoa">
            {formatPrice(combo.priceInCents)}
          </span>
          <span className="price-original">{formatPrice(combo.originalPriceInCents)}</span>
        </div>

        {/* CTA area */}
        <div className="mt-5 flex flex-col gap-3">
          {isComplete ? (
            <>
              <button
                type="button"
                onClick={onAddToCart}
                className="w-full rounded-pill bg-coral px-6 py-3 font-body text-body-md font-semibold text-white transition-colors hover:bg-coral-dark focus-visible:outline-offset-2"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => onTogglePicker(combo.id)}
                className="text-body-sm font-semibold text-teal transition-colors hover:text-teal-light"
              >
                {isActive ? 'Hide picker' : 'Change selections'}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onTogglePicker(combo.id)}
              className="font-body text-body-md font-semibold text-teal transition-colors hover:text-teal-light"
            >
              Choose Your Rolls →
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
