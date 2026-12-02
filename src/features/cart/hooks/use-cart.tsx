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

interface CartContextValue {
  items: CartItem[]
  summary: CartSummary
  itemCount: number
  deliveryDate: string | undefined
  setDeliveryDate: (date: string) => void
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

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [deliveryDate, setDeliveryDateState] = useState<string | undefined>(undefined)
  const isInitialised = useRef(false)

  // Load persisted cart on mount — always in useEffect to avoid SSR/client mismatch
  useEffect(() => {
    const saved = loadCart()
    if (saved) {
      setItems(saved.items)
      if (saved.deliveryDate) setDeliveryDateState(saved.deliveryDate)
    }
    isInitialised.current = true
  }, [])

  // Persist whenever items or deliveryDate change
  useEffect(() => {
    if (!isInitialised.current) return
    const state: CartState = { items, lastModified: Date.now(), deliveryDate }
    saveCart(state)
  }, [items, deliveryDate])

  const summary = useMemo(
    () => ({ ...calculateCartSummary(items), deliveryDate }),
    [items, deliveryDate],
  )
  const itemCount = summary.itemCount

  const setDeliveryDate = useCallback((date: string) => {
    setDeliveryDateState(date)
  }, [])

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
    setDeliveryDateState(undefined)
    clearSavedCart()
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      summary,
      itemCount,
      deliveryDate,
      setDeliveryDate,
      addProduct,
      addCombo,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, summary, itemCount, deliveryDate, setDeliveryDate, addProduct, addCombo, removeItem, updateQuantity, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a <CartProvider>')
  return ctx
}
