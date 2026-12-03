import { describe, it, expect } from 'vitest'
import type { ComboDefinition, ComboSlotSelection } from '../types/combo.types'
import {
  validateComboSelection,
  calculateComboSurcharge,
  calculateComboTotal,
  getRemainingRolls,
} from '../logic/combo-validation'
import { combos } from '@/features/menu/data/combos'

// ---------------------------------------------------------------------------
// Grab real combo definitions — updated schema (3 patches of 4 for Sweet Celebration)
// ---------------------------------------------------------------------------

const sweetCelebration = combos.find((c) => c.id === 'sweet-celebration')!
const bakeryDuo = combos.find((c) => c.id === 'bakery-duo')!

// ---------------------------------------------------------------------------
// validateComboSelection — Sweet Celebration Pack (3 patches × 4 rolls = 12)
// ---------------------------------------------------------------------------

describe('validateComboSelection — Sweet Celebration Pack', () => {
  it('is valid when all three patches are fully selected (4+4+4 = 12 rolls)', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-patch-1', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'celebration-patch-2', productId: 'chocolate-rolls',         quantity: 4 },
      { slotId: 'celebration-patch-3', productId: 'biscoff-cinnamon-rolls',  quantity: 4 },
    ]

    const result = validateComboSelection(sweetCelebration, selections)

    expect(result.isValid).toBe(true)
    expect(result.totalSelected).toBe(12)
    expect(result.totalRequired).toBe(12)
    expect(result.errors).toHaveLength(0)
  })

  it('is invalid when a patch is under-selected (only 2 of 3 patches complete)', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-patch-1', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'celebration-patch-2', productId: 'chocolate-rolls',         quantity: 4 },
      // patch-3 missing
    ]

    const result = validateComboSelection(sweetCelebration, selections)

    expect(result.isValid).toBe(false)
    expect(result.totalSelected).toBe(8)
    expect(result.errors.length).toBeGreaterThan(0)
  })

  it('is invalid when a patch has too many rolls (5 instead of 4)', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-patch-1', productId: 'original-cinnamon-rolls', quantity: 5 },
      { slotId: 'celebration-patch-2', productId: 'chocolate-rolls',         quantity: 4 },
      { slotId: 'celebration-patch-3', productId: 'biscoff-cinnamon-rolls',  quantity: 4 },
    ]

    const result = validateComboSelection(sweetCelebration, selections)

    expect(result.isValid).toBe(false)
    expect(result.totalSelected).toBe(13)
    expect(result.errors.length).toBeGreaterThan(0)
  })
})

// ---------------------------------------------------------------------------
// validateComboSelection — Bakery Duo
// ---------------------------------------------------------------------------

describe('validateComboSelection — Bakery Duo', () => {
  it('is valid with 4 Original locked + 4 of another flavour', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice',    productId: 'chocolate-rolls',         quantity: 4 },
    ]

    const result = validateComboSelection(bakeryDuo, selections)

    expect(result.isValid).toBe(true)
    expect(result.totalSelected).toBe(8)
    expect(result.totalRequired).toBe(8)
    expect(result.errors).toHaveLength(0)
  })

  it('is invalid without Original in the locked slot', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'chocolate-rolls',        quantity: 4 },
      { slotId: 'duo-choice',    productId: 'biscoff-cinnamon-rolls', quantity: 4 },
    ]

    const result = validateComboSelection(bakeryDuo, selections)

    expect(result.isValid).toBe(false)
    expect(result.errors.length).toBeGreaterThan(0)
  })
})

// ---------------------------------------------------------------------------
// calculateComboSurcharge
// ---------------------------------------------------------------------------

describe('calculateComboSurcharge', () => {
  it('returns 0 when no premium selections are made', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice',    productId: 'chocolate-rolls',         quantity: 4 },
    ]

    expect(calculateComboSurcharge(bakeryDuo, selections)).toBe(0)
  })

  it('returns correct surcharge for premium selections (Strawberry = 100 cents per roll)', () => {
    // Strawberry: isPremium=true, premiumSurchargeInCents=100
    // 4 Strawberry × 100 cents = 400 cents
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice',    productId: 'strawberry-rolls',        quantity: 4 },
    ]

    expect(calculateComboSurcharge(bakeryDuo, selections)).toBe(400)
  })

  it('returns correct surcharge for Sweet Celebration with premium patches', () => {
    // Strawberry (premium, 100 cents) × 4 = 400
    // Strawberry (premium, 100 cents) × 4 = 400
    // Original (not premium) × 4 = 0
    // Total surcharge = 800
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-patch-1', productId: 'strawberry-rolls',         quantity: 4 },
      { slotId: 'celebration-patch-2', productId: 'strawberry-rolls',         quantity: 4 },
      { slotId: 'celebration-patch-3', productId: 'original-cinnamon-rolls',  quantity: 4 },
    ]

    expect(calculateComboSurcharge(sweetCelebration, selections)).toBe(800)
  })

  it('returns 0 when combo has hasPremiumSurcharges=false', () => {
    const noPremiumCombo: ComboDefinition = { ...bakeryDuo, hasPremiumSurcharges: false }
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice',    productId: 'strawberry-rolls',        quantity: 4 },
    ]

    expect(calculateComboSurcharge(noPremiumCombo, selections)).toBe(0)
  })
})

// ---------------------------------------------------------------------------
// calculateComboTotal
// ---------------------------------------------------------------------------

describe('calculateComboTotal', () => {
  it('equals base price + surcharge', () => {
    // Bakery Duo base = 2380 cents
    // 4 Strawberry × 100 cents = 400 surcharge
    // Total = 2780 cents
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice',    productId: 'strawberry-rolls',        quantity: 4 },
    ]

    expect(calculateComboTotal(bakeryDuo, selections)).toBe(2780)
  })

  it('equals base price when no surcharges apply', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice',    productId: 'chocolate-rolls',         quantity: 4 },
    ]

    expect(calculateComboTotal(bakeryDuo, selections)).toBe(2380)
  })
})

// ---------------------------------------------------------------------------
// getRemainingRolls
// ---------------------------------------------------------------------------

describe('getRemainingRolls', () => {
  it('returns correct remaining count for a Sweet Celebration patch', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-patch-1', productId: 'original-cinnamon-rolls', quantity: 1 },
    ]

    // patch-1 rollCount=4, 1 selected → 3 remaining
    expect(getRemainingRolls(sweetCelebration, 'celebration-patch-1', selections)).toBe(3)
  })

  it('returns full count when nothing is selected', () => {
    expect(getRemainingRolls(sweetCelebration, 'celebration-patch-2', [])).toBe(4)
  })

  it('returns 0 when slot is fully selected', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-patch-3', productId: 'biscoff-cinnamon-rolls', quantity: 4 },
    ]

    expect(getRemainingRolls(sweetCelebration, 'celebration-patch-3', selections)).toBe(0)
  })

  it('returns 0 for a non-existent slot', () => {
    expect(getRemainingRolls(sweetCelebration, 'non-existent-slot', [])).toBe(0)
  })
})
