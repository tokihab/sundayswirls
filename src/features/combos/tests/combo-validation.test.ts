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
// Grab real combo definitions from the catalogue
// ---------------------------------------------------------------------------

const sweetCelebration = combos.find((c) => c.id === 'sweet-celebration')!
const bakeryDuo = combos.find((c) => c.id === 'bakery-duo')!

// ---------------------------------------------------------------------------
// validateComboSelection — Sweet Celebration Pack
// ---------------------------------------------------------------------------

describe('validateComboSelection — Sweet Celebration Pack', () => {
  it('is valid when exactly 12 rolls are selected', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 8 },
      { slotId: 'celebration-picks', productId: 'chocolate-rolls', quantity: 4 },
    ]

    const result = validateComboSelection(sweetCelebration, selections)

    expect(result.isValid).toBe(true)
    expect(result.totalSelected).toBe(12)
    expect(result.totalRequired).toBe(12)
    expect(result.errors).toHaveLength(0)
  })

  it('is invalid when less than 12 rolls are selected', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 6 },
    ]

    const result = validateComboSelection(sweetCelebration, selections)

    expect(result.isValid).toBe(false)
    expect(result.totalSelected).toBe(6)
    expect(result.errors.length).toBeGreaterThan(0)
  })

  it('is invalid when more than 12 rolls are selected', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 10 },
      { slotId: 'celebration-picks', productId: 'chocolate-rolls', quantity: 4 },
    ]

    const result = validateComboSelection(sweetCelebration, selections)

    expect(result.isValid).toBe(false)
    expect(result.totalSelected).toBe(14)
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
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ]

    const result = validateComboSelection(bakeryDuo, selections)

    expect(result.isValid).toBe(true)
    expect(result.totalSelected).toBe(8)
    expect(result.totalRequired).toBe(8)
    expect(result.errors).toHaveLength(0)
  })

  it('is invalid without Original in the locked slot', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'chocolate-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'biscoff-cinnamon-rolls', quantity: 4 },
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
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ]

    expect(calculateComboSurcharge(bakeryDuo, selections)).toBe(0)
  })

  it('returns correct surcharge for premium selections', () => {
    // Strawberry Rolls: isPremium=true, premiumSurchargeInCents=100
    // 2 Strawberry × 100 cents = 200 cents surcharge
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'strawberry-rolls', quantity: 2 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 2 },
    ]

    expect(calculateComboSurcharge(bakeryDuo, selections)).toBe(200)
  })

  it('returns 0 when combo has hasPremiumSurcharges=false', () => {
    const noPremiumCombo: ComboDefinition = {
      ...bakeryDuo,
      hasPremiumSurcharges: false,
    }
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'strawberry-rolls', quantity: 4 },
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
    // 2 Strawberry × 100 cents = 200 cents surcharge
    // Total = 2580 cents
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'strawberry-rolls', quantity: 2 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 2 },
    ]

    expect(calculateComboTotal(bakeryDuo, selections)).toBe(2580)
  })

  it('equals base price when no surcharges apply', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'duo-signature', productId: 'original-cinnamon-rolls', quantity: 4 },
      { slotId: 'duo-choice', productId: 'chocolate-rolls', quantity: 4 },
    ]

    expect(calculateComboTotal(bakeryDuo, selections)).toBe(2380)
  })
})

// ---------------------------------------------------------------------------
// getRemainingRolls
// ---------------------------------------------------------------------------

describe('getRemainingRolls', () => {
  it('returns correct remaining count', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 5 },
    ]

    // Sweet Celebration "celebration-picks" slot has rollCount=12
    // 12 - 5 = 7 remaining
    expect(getRemainingRolls(sweetCelebration, 'celebration-picks', selections)).toBe(7)
  })

  it('returns full count when nothing is selected', () => {
    expect(getRemainingRolls(sweetCelebration, 'celebration-picks', [])).toBe(12)
  })

  it('returns 0 when slot is fully selected', () => {
    const selections: ComboSlotSelection[] = [
      { slotId: 'celebration-picks', productId: 'original-cinnamon-rolls', quantity: 8 },
      { slotId: 'celebration-picks', productId: 'chocolate-rolls', quantity: 4 },
    ]

    expect(getRemainingRolls(sweetCelebration, 'celebration-picks', selections)).toBe(0)
  })

  it('returns 0 for a non-existent slot', () => {
    expect(getRemainingRolls(sweetCelebration, 'non-existent-slot', [])).toBe(0)
  })
})
