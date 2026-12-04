'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ComboCard } from './ComboCard'
import { ComboInlinePicker } from './ComboInlinePicker'
import { combos, getComboById, getComboBoxImages } from '@/features/menu/data/combos'
import { calculateComboSurcharge } from '../logic/combo-validation'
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
  const [selectionsMap, setSelectionsMap] = useState<Record<string, ComboSlotSelection[]>>({})

  const activeCombo = activeComboId ? getComboById(activeComboId) : null

  /** Get user selections (non-locked slots only) for a combo. */
  const getUserSelections = useCallback(
    (comboId: string) => selectionsMap[comboId] ?? [],
    [selectionsMap],
  )

  /** Get full selections including locked slots for card display & cart. */
  const getFullSelections = useCallback(
    (comboId: string): ComboSlotSelection[] => {
      const combo = getComboById(comboId)
      if (!combo) return []
      const userSelections = selectionsMap[comboId] ?? []
      const lockedSelections = combo.slots
        .filter((s) => s.lockedProductId)
        .map((s) => ({
          slotId: s.id,
          productId: s.lockedProductId!,
          quantity: s.rollCount,
        }))
      return [...lockedSelections, ...userSelections]
    },
    [selectionsMap],
  )

  /** Check if all selectable slots are filled. */
  const isComboComplete = useCallback(
    (comboId: string): boolean => {
      const combo = getComboById(comboId)
      if (!combo) return false
      const selectableSlots = combo.slots.filter((s) => !s.lockedProductId)
      const userSelections = selectionsMap[comboId] ?? []
      return selectableSlots.every((slot) =>
        userSelections.some((s) => s.slotId === slot.id),
      )
    },
    [selectionsMap],
  )

  /** Toggle the inline picker for a combo. */
  const handleTogglePicker = useCallback(
    (comboId: string) => {
      setActiveComboId((prev) => (prev === comboId ? null : comboId))
    },
    [],
  )

  /** Handle flavour selection in picker. */
  const handleSelectFlavour = useCallback(
    (slotId: string, productId: string) => {
      if (!activeComboId) return
      const combo = getComboById(activeComboId)
      if (!combo) return
      const slot = combo.slots.find((s) => s.id === slotId)
      if (!slot) return

      setSelectionsMap((prev) => {
        const current = prev[activeComboId] ?? []
        const filtered = current.filter((s) => s.slotId !== slotId)
        return {
          ...prev,
          [activeComboId]: [...filtered, { slotId, productId, quantity: slot.rollCount }],
        }
      })
    },
    [activeComboId],
  )

  /** Reset selections for the active combo. */
  const handleReset = useCallback(() => {
    if (!activeComboId) return
    setSelectionsMap((prev) => {
      const next = { ...prev }
      delete next[activeComboId]
      return next
    })
  }, [activeComboId])

  /** Add completed combo to cart. */
  const handleAddToCart = useCallback(
    (comboId: string) => {
      const combo = getComboById(comboId)
      if (!combo) return

      const fullSelections = getFullSelections(comboId)
      const surcharge = calculateComboSurcharge(combo, fullSelections)
      const boxImages = getComboBoxImages(comboId, fullSelections)

      onAddCombo(
        combo.id,
        combo.name,
        combo.priceInCents,
        surcharge,
        fullSelections,
        combo.totalRolls,
        boxImages[0] ?? combo.image,
      )

      // Clear state after adding
      setActiveComboId(null)
      setSelectionsMap((prev) => {
        const next = { ...prev }
        delete next[comboId]
        return next
      })
    },
    [getFullSelections, onAddCombo],
  )

  const pickerRef = useRef<HTMLDivElement>(null)

  // Scroll aggressively so the picker top is fully visible below the navbar
  useEffect(() => {
    if (!activeComboId || !pickerRef.current) return
    const timer = setTimeout(() => {
      const el = pickerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      // Place the picker 90 px from viewport top (clears the fixed navbar)
      const targetY = window.scrollY + rect.top - 90
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }, 180) // wait for the AnimatePresence enter to begin
    return () => clearTimeout(timer)
  }, [activeComboId])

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

        {/* Combo cards + inline picker */}
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {combos
              .filter((c) => c.isAvailable)
              .map((combo) => (
                <ComboCard
                  key={combo.id}
                  combo={combo}
                  selections={getFullSelections(combo.id)}
                  isActive={activeComboId === combo.id}
                  isComplete={isComboComplete(combo.id)}
                  onTogglePicker={handleTogglePicker}
                  onAddToCart={() => handleAddToCart(combo.id)}
                />
              ))}
          </div>

          {/* Inline picker slides in below the card grid — ref for auto-scroll */}
          <AnimatePresence mode="wait">
            {activeCombo && activeComboId && (
              <div ref={pickerRef}>
                <ComboInlinePicker
                  key={activeComboId}
                  combo={activeCombo}
                  selections={getUserSelections(activeComboId)}
                  onSelectFlavour={handleSelectFlavour}
                  onReset={handleReset}
                  onClose={() => setActiveComboId(null)}
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
