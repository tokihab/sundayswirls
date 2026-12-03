'use client'

import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ComboDefinition, ComboSlotSelection } from '../types/combo.types'
import { cn } from '@/shared/lib/cn'

const FLAVOUR_OPTIONS = [
  { productId: 'original-cinnamon-rolls', name: 'Original', boxImage: '/media/box-1.png' },
  { productId: 'strawberry-rolls', name: 'Strawberry', boxImage: '/media/box-2.png' },
  { productId: 'chocolate-rolls', name: 'Chocolate', boxImage: '/media/box-3.png' },
  { productId: 'biscoff-cinnamon-rolls', name: 'Biscoff', boxImage: '/media/box-4.png' },
]

interface ComboInlinePickerProps {
  combo: ComboDefinition
  selections: ComboSlotSelection[]
  onSelectFlavour: (slotId: string, productId: string) => void
  onReset: () => void
  onClose: () => void
  currentStep: number
}

export function ComboInlinePicker({
  combo,
  selections,
  onSelectFlavour,
  onReset,
  onClose,
  currentStep,
}: ComboInlinePickerProps) {
  const selectableSlots = combo.slots.filter((s) => !s.lockedProductId)
  const currentSlot = selectableSlots[currentStep]
  const totalSteps = selectableSlots.length
  const allComplete = selectableSlots.every((slot) =>
    selections.some((s) => s.slotId === slot.id),
  )

  // Map productId → step numbers where it's been selected
  const selectedStepMap = new Map<string, number[]>()
  selectableSlots.forEach((slot, index) => {
    const sel = selections.find((s) => s.slotId === slot.id)
    if (sel) {
      const existing = selectedStepMap.get(sel.productId) ?? []
      selectedStepMap.set(sel.productId, [...existing, index + 1])
    }
  })

  // Current slot's selection
  const currentSelection = currentSlot
    ? selections.find((s) => s.slotId === currentSlot.id)?.productId
    : null

  // Step label
  const stepLabel = allComplete
    ? '✓ All boxes selected!'
    : totalSteps === 1
      ? 'Pick a flavour for your second box'
      : `Choose box ${currentStep + 1} of ${totalSteps}`

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="overflow-hidden"
    >
      <div className="mt-6 rounded-card border border-teal/20 bg-white p-6 shadow-card">
        {/* Header: back button + step label + reset */}
        <div className="mb-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex shrink-0 items-center gap-1 text-body-sm font-semibold text-cocoa-soft transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            aria-label="Close flavour picker"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back
          </button>
          <p className="flex-1 text-center font-brand text-xl text-cocoa">{stepLabel}</p>
          {selections.length > 0 && !allComplete ? (
            <button
              type="button"
              onClick={onReset}
              className="shrink-0 text-body-sm text-cocoa-soft underline transition-colors hover:text-teal"
            >
              Reset
            </button>
          ) : (
            <div className="w-12" aria-hidden="true" />
          )}
        </div>

        {/* Flavour grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {FLAVOUR_OPTIONS.map((option) => {
            const isCurrentSelection = currentSelection === option.productId
            const stepBadges = selectedStepMap.get(option.productId) ?? []
            const isDisabled = allComplete

            return (
              <button
                key={option.productId}
                type="button"
                onClick={() =>
                  !isDisabled &&
                  currentSlot &&
                  onSelectFlavour(currentSlot.id, option.productId)
                }
                disabled={isDisabled}
                className={cn(
                  'relative flex flex-col items-center rounded-xl p-3 transition-all',
                  isCurrentSelection && 'ring-2 ring-teal ring-offset-2',
                  stepBadges.length > 0 && !isCurrentSelection && 'bg-teal-pale/40',
                  !isDisabled && !isCurrentSelection && 'hover:bg-sage-pale/50',
                  isDisabled && 'cursor-default',
                )}
              >
                {/* Step badges — only for multi-step combos */}
                {stepBadges.length > 0 && totalSteps > 1 && (
                  <div className="absolute right-1 top-1 z-10 flex gap-0.5">
                    {stepBadges.map((num) => (
                      <span
                        key={num}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-teal text-xs font-bold text-white"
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

                {/* Flavour name */}
                <span className="mt-2 font-brand text-base text-cocoa">
                  {option.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
