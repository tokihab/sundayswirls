'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ComboDefinition, ComboSlotSelection } from '../types/combo.types'
import { cn } from '@/shared/lib/cn'

const FLAVOUR_OPTIONS = [
  { productId: 'original-cinnamon-rolls', name: 'Original',   boxImage: '/media/box-1.png' },
  { productId: 'strawberry-rolls',        name: 'Strawberry', boxImage: '/media/box-2.png' },
  { productId: 'chocolate-rolls',         name: 'Chocolate',  boxImage: '/media/box-3.png' },
  { productId: 'biscoff-cinnamon-rolls',  name: 'Biscoff',    boxImage: '/media/box-4.png' },
]

interface ComboInlinePickerProps {
  combo: ComboDefinition
  selections: ComboSlotSelection[]
  onSelectFlavour: (slotId: string, productId: string) => void
  onReset: () => void
  onClose: () => void
}

export function ComboInlinePicker({
  combo,
  selections,
  onSelectFlavour,
  onReset,
  onClose,
}: ComboInlinePickerProps) {
  const selectableSlots = combo.slots.filter((s) => !s.lockedProductId)
  const totalSteps = selectableSlots.length

  /**
   * Active step is managed locally so the user can:
   *   • Click a step chip to jump to any box and re-pick it.
   *   • Press Back to go to the previous step (or close at step 0).
   * State resets on each mount (picker is re-keyed when combo changes).
   */
  const [activeStep, setActiveStep] = useState(() => {
    const firstUnfilled = selectableSlots.findIndex(
      (slot) => !selections.some((s) => s.slotId === slot.id),
    )
    return firstUnfilled === -1 ? 0 : firstUnfilled
  })

  const currentSlot = selectableSlots[activeStep]
  const allComplete = selectableSlots.every((slot) =>
    selections.some((s) => s.slotId === slot.id),
  )

  // Which productId is currently selected for the active step (if any)
  const currentSelection = currentSlot
    ? (selections.find((s) => s.slotId === currentSlot.id)?.productId ?? null)
    : null

  // ── Handlers ────────────────────────────────────────────────────────────

  function handleFlavourClick(productId: string) {
    if (!currentSlot) return

    const wasAlreadyFilled = selections.some((s) => s.slotId === currentSlot.id)
    onSelectFlavour(currentSlot.id, productId)

    if (!wasAlreadyFilled) {
      // Fresh pick → auto-advance to next empty slot
      const filledAfter = new Set([
        ...selections.map((s) => s.slotId),
        currentSlot.id,
      ])
      const nextIdx = selectableSlots.findIndex(
        (slot, i) => i > activeStep && !filledAfter.has(slot.id),
      )
      if (nextIdx !== -1) setActiveStep(nextIdx)
      // If all done, stay on current step (chips show summary)
    }
    // Editing a filled step → stay put so user can keep tweaking
  }

  function handleBack() {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1)
    } else {
      onClose()
    }
  }

  function handleReset() {
    onReset()
    setActiveStep(0)
  }

  // ── UI ──────────────────────────────────────────────────────────────────

  const stepLabel = allComplete
    ? 'All boxes selected — tap a chip above to change any'
    : totalSteps === 1
      ? 'Pick a flavour for your box'
      : `Choose a flavour for Box ${activeStep + 1}`

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="overflow-hidden"
    >
      <div className="mt-6 rounded-card border border-teal/20 bg-white p-6 shadow-card">

        {/* ── Header ───────────────────────────────────────────── */}
        <div className="mb-4 flex items-center gap-3">
          {/* Back / close */}
          <button
            type="button"
            onClick={handleBack}
            className="flex shrink-0 items-center gap-1 text-body-sm font-semibold text-cocoa-soft transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            aria-label={activeStep > 0 ? 'Go to previous box' : 'Close picker'}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back
          </button>

          {/* Step chips — click any to jump to that box */}
          <div className="flex flex-1 flex-wrap items-center justify-center gap-2">
            {selectableSlots.map((slot, i) => {
              const sel = selections.find((s) => s.slotId === slot.id)
              const flavourName = sel
                ? FLAVOUR_OPTIONS.find((f) => f.productId === sel.productId)?.name
                : null
              const isActive  = i === activeStep
              const isFilled  = !!sel

              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={cn(
                    'flex shrink-0 items-center gap-1 rounded-full px-3 py-1',
                    'text-body-sm font-semibold transition-all',
                    isActive && 'bg-teal text-white shadow-sm',
                    !isActive && isFilled  && 'bg-teal-pale text-teal hover:bg-teal-pale/80',
                    !isActive && !isFilled && 'bg-paper text-cocoa-soft hover:bg-sage-pale/60',
                  )}
                >
                  {isFilled && !isActive && (
                    <Check size={11} className="shrink-0" aria-hidden="true" />
                  )}
                  {flavourName
                    ? `Box ${i + 1}: ${flavourName}`
                    : `Box ${i + 1}`}
                </button>
              )
            })}
          </div>

          {/* Reset */}
          {selections.length > 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className="shrink-0 text-body-sm text-cocoa-soft underline transition-colors hover:text-teal"
            >
              Reset
            </button>
          ) : (
            <div className="w-12" aria-hidden="true" />
          )}
        </div>

        {/* Step label */}
        <p className="mb-5 text-center font-brand text-lg text-cocoa">{stepLabel}</p>

        {/* ── Flavour grid — never disabled ────────────────────── */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {FLAVOUR_OPTIONS.map((option) => {
            const isSelected = currentSelection === option.productId

            // Badges for other steps (≠ activeStep) that already use this flavour
            const otherStepBadges = selectableSlots
              .map((slot, i) => ({ slot, i }))
              .filter(
                ({ slot, i }) =>
                  i !== activeStep &&
                  selections.find((s) => s.slotId === slot.id)?.productId === option.productId,
              )
              .map(({ i }) => i + 1)

            return (
              <button
                key={option.productId}
                type="button"
                onClick={() => handleFlavourClick(option.productId)}
                className={cn(
                  'relative flex flex-col items-center rounded-xl p-3 transition-all',
                  isSelected
                    ? 'bg-teal-pale/20 ring-2 ring-teal ring-offset-2'
                    : 'hover:bg-sage-pale/50 active:scale-95',
                )}
              >
                {/* Badges: other steps that picked this flavour */}
                {otherStepBadges.length > 0 && (
                  <div className="absolute right-1 top-1 z-10 flex gap-0.5">
                    {otherStepBadges.map((num) => (
                      <span
                        key={num}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-cocoa/20 text-xs font-bold text-cocoa"
                      >
                        {num}
                      </span>
                    ))}
                  </div>
                )}

                {/* Doily + box composition */}
                <div className="relative aspect-square w-[120px] sm:w-[140px]">
                  <Image
                    src="/media/under-picks.png"
                    alt=""
                    fill
                    className="object-contain"
                    sizes="140px"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-[10%]">
                    <Image
                      src={option.boxImage}
                      alt={option.name}
                      fill
                      className="object-contain"
                      sizes="120px"
                    />
                  </div>
                </div>

                <span className="mt-2 font-brand text-base text-cocoa">{option.name}</span>
              </button>
            )
          })}
        </div>

      </div>
    </motion.div>
  )
}
