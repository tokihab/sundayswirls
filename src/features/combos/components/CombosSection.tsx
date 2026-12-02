'use client'

import { useState } from 'react'
import { ComboCard } from './ComboCard'
import { ComboBuilder } from './ComboBuilder'
import { combos, getComboById } from '@/features/menu/data/combos'
import type { ComboSlotSelection } from '../types/combo.types'

interface CombosSectionProps {
  onAddCombo: (
    comboId: string,
    comboName: string,
    basePriceInCents: number,
    surchargeInCents: number,
    selections: ComboSlotSelection[],
    totalRolls: number,
    image: string | null,
  ) => void
}

export function CombosSection({ onAddCombo }: CombosSectionProps) {
  const [activeComboId, setActiveComboId] = useState<string | null>(null)
  const activeCombo = activeComboId ? getComboById(activeComboId) : null

  return (
    <section id="combos" className="bg-sage-pale py-section-md lg:py-section-lg">
      <div className="section-wrap">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="font-accent text-2xl text-teal">Save more, taste more</span>
          <h2 className="mt-2 font-display text-display-xl font-bold text-cocoa">
            Combo Deals
          </h2>
          <p className="mx-auto mt-3 max-w-md text-body-lg text-cocoa-soft">
            Mix, match, and save on your favourite flavours.
          </p>
        </div>

        {/* Combo cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          {combos
            .filter((c) => c.isAvailable)
            .map((combo) => (
              <ComboCard
                key={combo.id}
                combo={combo}
                onBuildCombo={setActiveComboId}
              />
            ))}
        </div>
      </div>

      {/* Combo builder modal */}
      {activeCombo && (
        <ComboBuilder
          combo={activeCombo}
          isOpen={!!activeComboId}
          onClose={() => setActiveComboId(null)}
          onAddCombo={onAddCombo}
        />
      )}
    </section>
  )
}
