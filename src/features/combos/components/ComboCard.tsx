'use client'

import Image from 'next/image'
import { Package } from 'lucide-react'
import type { ComboDefinition, ComboSlotSelection } from '../types/combo.types'
import { getComboBoxImages } from '@/features/menu/data/combos'
import { formatPrice } from '@/shared/utils/format-price'

interface ComboCardProps {
  combo: ComboDefinition
  /** Current builder state from parent — drives the live box image display. */
  selections: ComboSlotSelection[]
  onBuildCombo: (comboId: string) => void
}

export function ComboCard({ combo, selections, onBuildCombo }: ComboCardProps) {
  const savingsPercent = Math.round(
    ((combo.originalPriceInCents - combo.priceInCents) / combo.originalPriceInCents) * 100,
  )

  // getComboBoxImages handles the placeholder (box-1) when selections is empty
  const boxImages = getComboBoxImages(combo.id, selections)

  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-cocoa/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {/* Dynamic box image display */}
      <div className="relative overflow-hidden bg-paper px-6 pb-4 pt-6">
        <div className="flex h-36 items-center justify-center gap-3">
          {boxImages.map((src, i) => (
            <div
              key={i}
              className="relative h-full flex-1 max-w-[110px]"
            >
              <Image
                src={src}
                alt={`${combo.name} — box ${i + 1}`}
                fill
                className="object-contain"
                sizes="110px"
              />
            </div>
          ))}
        </div>

        {/* Savings badge — top-right of image area */}
        <span className="absolute right-3 top-3 rounded-badge bg-coral px-3 py-1 font-display text-sm font-bold text-white shadow-float">
          Save {savingsPercent}%
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-display-sm font-bold text-cocoa">
          {combo.name}
        </h3>
        <p className="mt-2 text-body-md text-cocoa-soft">{combo.description}</p>

        {/* Rolls indicator */}
        <div className="mt-3 flex items-center gap-2 text-body-sm text-cocoa-soft">
          <Package className="h-4 w-4 text-teal" />
          <span>{combo.totalRolls} rolls</span>
        </div>

        {/* Price: prominent current price + strikethrough original */}
        <div className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-display-md font-bold text-cocoa">
            {formatPrice(combo.priceInCents)}
          </span>
          <span className="price-original">
            {formatPrice(combo.originalPriceInCents)}
          </span>
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={() => onBuildCombo(combo.id)}
          className="mt-5 w-full rounded-pill bg-coral px-6 py-3 font-body text-body-md font-semibold text-white transition-colors hover:bg-coral-dark focus-visible:outline-offset-2"
        >
          Build Your Box
        </button>
      </div>
    </article>
  )
}
