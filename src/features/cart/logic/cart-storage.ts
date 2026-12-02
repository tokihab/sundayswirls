import type { CartState } from '../types/cart.types'

const CART_STORAGE_KEY = 'sunday-swirls-cart'

/**
 * Save cart state to localStorage.
 */
export function saveCart(state: CartState): void {
  if (typeof window === 'undefined') return
  try {
    const json = JSON.stringify(state)
    localStorage.setItem(CART_STORAGE_KEY, json)
  } catch {
    // localStorage full or unavailable — fail silently
    console.warn('Failed to save cart to localStorage')
  }
}

/**
 * Load cart state from localStorage.
 * Returns null if no saved cart exists or data is corrupted.
 */
export function loadCart(): CartState | null {
  if (typeof window === 'undefined') return null
  try {
    const json = localStorage.getItem(CART_STORAGE_KEY)
    if (!json) return null
    const state = JSON.parse(json) as CartState
    if (!state.items || !Array.isArray(state.items)) return null
    return state
  } catch {
    return null
  }
}

/**
 * Clear saved cart from localStorage.
 */
export function clearSavedCart(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CART_STORAGE_KEY)
}
