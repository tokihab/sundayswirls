import type { Product } from '../types/product.types'

/**
 * Sunday Swirls product catalogue.
 *
 * All prices in integer EUR cents.
 * Image mapping based on available photography — see DESIGN.md § Image Art Direction.
 *
 * Photo assignments:
 *   original-rolls.jpeg  → Original Cinnamon Rolls (cream-cheese iced in box)
 *   chocolate-rolls.jpeg → Chocolate Rolls (chocolate-topped in box)
 *   caramel-mix.jpeg     → Biscoff Cinnamon Rolls (mixed box with caramel)
 *   original-plate.jpeg  → Apple Cinnamon Rolls (swirl visible on plate — closest match)
 *   raw-swirls.jpeg      → Pecan Salted Caramel (raw spiral, parchment — earthy feel)
 *   original-pan.jpeg    → Strawberry Rolls (gooey pan shot — festive)
 *   No real photo         → Monkey Bites (branded placeholder)
 */
export const products: Product[] = [
  {
    id: 'original-cinnamon-rolls',
    name: 'Original Cinnamon Rolls',
    description: 'Our classic cinnamon rolls with signature cream cheese frosting.',
    categoryId: 'main-dishes',
    priceInCents: 1400,
    quantity: 4,
    image: '/images/products/original-rolls.jpeg',
    hasRealImage: true,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'pecan-salted-caramel',
    name: 'Pecan Salted Caramel',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1800,
    quantity: 4,
    image: '/images/products/raw-swirls.jpeg',
    hasRealImage: true,
    isPremium: true,
    premiumSurchargeInCents: 100,
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'apple-cinnamon-rolls',
    name: 'Apple Cinnamon Rolls',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1800,
    quantity: 4,
    image: '/images/products/original-plate.jpeg',
    hasRealImage: true,
    isPremium: true,
    premiumSurchargeInCents: 100,
    isAvailable: true,
    sortOrder: 3,
  },
  {
    id: 'chocolate-rolls',
    name: 'Chocolate Rolls',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1600,
    quantity: 4,
    image: '/images/products/chocolate-rolls.jpeg',
    hasRealImage: true,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 4,
  },
  {
    id: 'biscoff-cinnamon-rolls',
    name: 'Biscoff Cinnamon Rolls',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1600,
    quantity: 4,
    image: '/images/products/caramel-mix.jpeg',
    hasRealImage: true,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 5,
  },
  {
    id: 'monkey-bites',
    name: 'Monkey Bites',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1200,
    quantity: 8,
    image: null,
    hasRealImage: false,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 6,
  },
  {
    id: 'strawberry-rolls',
    name: 'Strawberry Rolls',
    description: 'Rolls with special strawberry filling topped with strawberry icing and strawberry cubes.',
    categoryId: 'main-dishes',
    priceInCents: 1800,
    quantity: 4,
    image: '/images/products/original-pan.jpeg',
    hasRealImage: true,
    isPremium: true,
    premiumSurchargeInCents: 100,
    isAvailable: true,
    sortOrder: 7,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products
    .filter((p) => p.categoryId === categoryId)
    .sort((a, b) => a.sortOrder - b.sortOrder)
}

/** Products eligible for combo selection (all main dishes that are single-flavour packs) */
export function getComboEligibleProducts(): Product[] {
  return products.filter(
    (p) => p.categoryId === 'main-dishes' && p.id !== 'monkey-bites' && p.isAvailable
  )
}
