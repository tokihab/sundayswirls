'use client'

import { useState, useCallback, useMemo, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Check } from 'lucide-react'
import type { ComboDefinition, ComboSlotSelection } from '../types/combo.types'
import {
  validateComboSelection,
  calculateComboSurcharge,
  calculateComboTotal,
  getRemainingRolls,
} from '../logic/combo-validation'
import { getComboEligibleProducts, getProductById } from '@/features/menu/data/products'
import { formatPrice } from '@/shared/utils/format-price'
import { cn } from '@/shared/lib/cn'

interface ComboBuilderProps {
  combo: ComboDefinition
  isOpen: boolean
  onClose: () => void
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

export function ComboBuilder({ combo, isOpen, onClose, onAddCombo }: ComboBuilderProps) {
  const eligibleProducts = useMemo(() => getComboEligibleProducts(), [])

  // Initialize selections — auto-fill locked slots
  const buildInitialSelections = useCallback((): ComboSlotSelection[] => {
    const initial: ComboSlotSelection[] = []
    for (const slot of combo.slots) {
      if (slot.lockedProductId) {
        initial.push({
          slotId: slot.id,
          productId: slot.lockedProductId,
          quantity: slot.rollCount,
        })
      }
    }
    return initial
  }, [combo.slots])

  const [selections, setSelections] = useState<ComboSlotSelection[]>(buildInitialSelections)

  // Reset when combo changes or modal opens
  useEffect(() => {
    if (isOpen) setSelections(buildInitialSelections())
  }, [isOpen, buildInitialSelections])

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [isOpen])

  const validation = useMemo(
    () => validateComboSelection(combo, selections),
    [combo, selections],
  )

  const surcharge = useMemo(
    () => calculateComboSurcharge(combo, selections),
    [combo, selections],
  )

  const total = useMemo(
    () => calculateComboTotal(combo, selections),
    [combo, selections],
  )

  const updateSelection = useCallback(
    (slotId: string, productId: string, delta: number) => {
      setSelections((prev) => {
        const existing = prev.find(
          (s) => s.slotId === slotId && s.productId === productId,
        )
        if (existing) {
          const newQty = existing.quantity + delta
          if (newQty <= 0) {
            return prev.filter(
              (s) => !(s.slotId === slotId && s.productId === productId),
            )
          }
          return prev.map((s) =>
            s.slotId === slotId && s.productId === productId
              ? { ...s, quantity: newQty }
              : s,
          )
        }
        if (delta > 0) {
          return [...prev, { slotId, productId, quantity: delta }]
        }
        return prev
      })
    },
    [],
  )

  const getSelectionQty = (slotId: string, productId: string): number => {
    return (
      selections.find(
        (s) => s.slotId === slotId && s.productId === productId,
      )?.quantity ?? 0
    )
  }

  const handleAdd = () => {
    if (!validation.isValid) return
    onAddCombo(
      combo.id,
      combo.name,
      combo.priceInCents,
      surcharge,
      selections.filter((s) => {
        const slot = combo.slots.find((sl) => sl.id === s.slotId)
        return !slot?.lockedProductId
      }).concat(
        // Include locked selections too for cart display
        selections.filter((s) => {
          const slot = combo.slots.find((sl) => sl.id === s.slotId)
          return !!slot?.lockedProductId
        }),
      ),
      combo.totalRolls,
      combo.image,
    )
    onClose()
  }

  // Calculate total selected across all free slots
  const totalFreeRequired = combo.slots
    .filter((s) => !s.lockedProductId)
    .reduce((sum, s) => sum + s.rollCount, 0)
  const totalFreeSelected = selections
    .filter((s) => {
      const slot = combo.slots.find((sl) => sl.id === s.slotId)
      return !slot?.lockedProductId
    })
    .reduce((sum, s) => sum + s.quantity, 0)
  const progressPercent = Math.min(
    100,
    (totalFreeSelected / totalFreeRequired) * 100,
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-cocoa/50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Build your ${combo.name}`}
            className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-[1.5rem] bg-cream sm:max-w-2xl sm:rounded-card"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onKeyDown={(e) => { if (e.key === 'Escape') onClose() }}
            tabIndex={-1}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cocoa/10 px-5 py-4">
              <div>
                <h3 className="font-display text-display-sm font-bold text-cocoa">
                  {combo.name}
                </h3>
                <p className="text-body-sm text-cocoa-soft">
                  {combo.totalRolls} rolls total
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-cocoa-soft transition-colors hover:bg-cocoa/5 hover:text-cocoa"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="border-b border-cocoa/10 px-5 py-3">
              <div className="flex items-center justify-between text-body-sm">
                <span className="font-semibold text-cocoa">
                  {totalFreeSelected} of {totalFreeRequired} rolls selected
                </span>
                {totalFreeSelected === totalFreeRequired ? (
                  <span className="flex items-center gap-1 text-success">
                    <Check className="h-4 w-4" /> Ready
                  </span>
                ) : (
                  <span className="text-cocoa-soft">
                    {totalFreeRequired - totalFreeSelected} more to go
                  </span>
                )}
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-cocoa/10">
                <motion.div
                  className="h-full rounded-full bg-teal"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                />
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {combo.slots.map((slot) => (
                <div key={slot.id} className="mb-6 last:mb-0">
                  <h4 className="mb-3 font-display text-lg font-semibold text-cocoa">
                    {slot.label}
                  </h4>

                  {slot.lockedProductId ? (
                    // Locked slot
                    <div className="flex items-center gap-3 rounded-badge bg-sage-pale px-4 py-3">
                      {(() => {
                        const product = getProductById(slot.lockedProductId!)
                        return product ? (
                          <>
                            {product.image && (
                              <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                  sizes="40px"
                                />
                              </div>
                            )}
                            <div className="flex-1">
                              <span className="text-body-md font-semibold text-cocoa">
                                {product.name}
                              </span>
                              <span className="ml-2 text-body-sm text-cocoa-soft">
                                × {slot.rollCount}
                              </span>
                            </div>
                            <span className="rounded-badge bg-teal/10 px-2 py-0.5 text-label font-semibold text-teal">
                              Included
                            </span>
                          </>
                        ) : null
                      })()}
                    </div>
                  ) : (
                    // Free-pick slot
                    <div className="space-y-2">
                      {eligibleProducts.map((product) => {
                        const qty = getSelectionQty(slot.id, product.id)
                        const remaining = getRemainingRolls(combo, slot.id, selections)
                        const canAdd = remaining > 0

                        return (
                          <div
                            key={product.id}
                            className={cn(
                              'flex items-center gap-3 rounded-badge border px-3 py-2.5 transition-colors',
                              qty > 0
                                ? 'border-teal/30 bg-teal-pale/50'
                                : 'border-cocoa/10 bg-white',
                            )}
                          >
                            {/* Thumbnail */}
                            <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg">
                              {product.image ? (
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                  sizes="40px"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center bg-sage/30 text-xs font-bold text-cocoa-soft">
                                  {product.name[0]}
                                </div>
                              )}
                            </div>

                            {/* Name + surcharge */}
                            <div className="flex-1 min-w-0">
                              <span className="text-body-md font-semibold text-cocoa truncate block">
                                {product.name}
                              </span>
                              {product.isPremium && product.premiumSurchargeInCents > 0 && (
                                <span className="text-label text-coral">
                                  +{formatPrice(product.premiumSurchargeInCents)} each
                                </span>
                              )}
                            </div>

                            {/* Counter */}
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateSelection(slot.id, product.id, -1)}
                                disabled={qty === 0}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-colors hover:bg-cocoa/5 disabled:cursor-not-allowed disabled:opacity-30"
                                aria-label={`Remove one ${product.name}`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-body-md font-bold text-cocoa tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateSelection(slot.id, product.id, 1)}
                                disabled={!canAdd}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-teal text-white transition-colors hover:bg-teal-light disabled:cursor-not-allowed disabled:opacity-30"
                                aria-label={`Add one ${product.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-cocoa/10 bg-white px-5 py-4">
              {/* Price breakdown */}
              <div className="mb-3 space-y-1">
                <div className="flex justify-between text-body-sm text-cocoa-soft">
                  <span>Base price</span>
                  <span>{formatPrice(combo.priceInCents)}</span>
                </div>
                {surcharge > 0 && (
                  <div className="flex justify-between text-body-sm text-coral">
                    <span>Premium surcharge</span>
                    <span>+{formatPrice(surcharge)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-cocoa/10 pt-1 font-display text-lg font-bold text-cocoa">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={!validation.isValid}
                className={cn(
                  'w-full rounded-pill py-3 text-body-md font-semibold transition-all',
                  validation.isValid
                    ? 'bg-coral text-white hover:bg-coral-dark shadow-card'
                    : 'cursor-not-allowed bg-cocoa/10 text-cocoa-soft',
                )}
              >
                {validation.isValid ? 'Add to Cart' : `Select ${totalFreeRequired - totalFreeSelected} more rolls`}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
