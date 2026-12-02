'use client'

import Image from 'next/image'
import { Package } from 'lucide-react'
import type { ComboDefinition } from '../types/combo.types'
import { formatPrice } from '@/shared/utils/format-price'

interface ComboCardProps {
  combo: ComboDefinition
  onBuildCombo: (comboId: string) => void
}

export function ComboCard({ combo, onBuildCombo }: ComboCardProps) {
  const savingsPercent = Math.round(
    ((combo.originalPriceInCents - combo.priceInCents) /
      combo.originalPriceInCents) *
      100,
  )

  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-cocoa/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {/* Image */}
      <div className="relative overflow-hidden">
        <div className="relative aspect-[16/9]">
          {combo.image ? (
            <Image
              src={combo.image}
              alt={combo.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-paper">
              <span className="font-accent text-3xl text-cocoa-soft">
                {combo.name}
              </span>
            </div>
          )}
        </div>

        {/* Savings badge */}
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

        {/* Price */}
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
