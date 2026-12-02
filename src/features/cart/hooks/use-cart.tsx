'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import type {
  CartItem,
  CartProductItem,
  CartComboItem,
  CartState,
  CartSummary,
} from '../types/cart.types'
import type { ComboSlotSelection } from '@/features/combos/types/combo.types'
import type { Product } from '@/features/menu/types/product.types'

import {
  calculateCartSummary,
  findMatchingProductItem,
  findMatchingComboItem,
  generateProductCartId,
  generateComboCartId,
} from '../logic/cart-calculations'
import { loadCart, saveCart, clearSavedCart } from '../logic/cart-storage'

// ---------------------------------------------------------------------------
// Context shape
// ---------------------------------------------------------------------------

interface CartContextValue {
  items: CartItem[]
  summary: CartSummary
  itemCount: number
  addProduct: (product: Product) => void
  addCombo: (
    comboId: string,
    comboName: string,
    basePriceInCents: number,
    surchargeInCents: number,
    selections: ComboSlotSelection[],
    totalRolls: number,
    image: string | null,
  ) => void
  removeItem: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const isInitialised = useRef(false)

  // Load persisted cart on mount
  useEffect(() => {
    const saved = loadCart()
    if (saved) {
      setItems(saved.items)
    }
    isInitialised.current = true
  }, [])

  // Persist on every change (skip the very first render before hydration)
  useEffect(() => {
    if (!isInitialised.current) return
    const state: CartState = { items, lastModified: Date.now() }
    saveCart(state)
  }, [items])

  // Computed summary
  const summary = useMemo(() => calculateCartSummary(items), [items])
  const itemCount = summary.itemCount

  // ------ actions ------

  const addProduct = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = findMatchingProductItem(prev, product.id)
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === existing.cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      const newItem: CartProductItem = {
        type: 'product',
        cartItemId: generateProductCartId(product.id),
        productId: product.id,
        productName: product.name,
        image: product.image,
        unitPriceInCents: product.priceInCents,
        quantity: 1,
        piecesPerUnit: product.quantity,
      }
      return [...prev, newItem]
    })
  }, [])

  const addCombo = useCallback(
    (
      comboId: string,
      comboName: string,
      basePriceInCents: number,
      surchargeInCents: number,
      selections: ComboSlotSelection[],
      totalRolls: number,
      image: string | null,
    ) => {
      setItems((prev) => {
        const existing = findMatchingComboItem(prev, comboId, selections)
        if (existing) {
          return prev.map((item) =>
            item.cartItemId === existing.cartItemId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        }
        const newItem: CartComboItem = {
          type: 'combo',
          cartItemId: generateComboCartId(comboId),
          comboId,
          comboName,
          image,
          basePriceInCents,
          surchargeInCents,
          totalPriceInCents: basePriceInCents + surchargeInCents,
          quantity: 1,
          selections,
          totalRolls,
        }
        return [...prev, newItem]
      })
    },
    [],
  )

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId))
  }, [])

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId))
      return
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item,
      ),
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    clearSavedCart()
  }, [])

  // ------ value ------

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      summary,
      itemCount,
      addProduct,
      addCombo,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, summary, itemCount, addProduct, addCombo, removeItem, updateQuantity, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within a <CartProvider>')
  }
  return ctx
}
