import type { Product } from '../types/product.types'

/**
 * Sunday Swirls product catalogue — source of truth: §0 of spec.
 * Only the 4 products that have box photos are listed.
 * Removed: Apple Cinnamon Rolls, Monkey Bites, Pecan Salted Caramel.
 *
 * Box photo mapping (renamed by the owner):
 *   original box (1).png → Original Cinnamon Rolls
 *   strawberry box (2).png → Strawberry Rolls
 *   choclate box (3).png → Chocolate Rolls
 *   bishouff lotus box (4).png → Biscoff Cinnamon Rolls
 */
export const products: Product[] = [
  {
    id: 'original-cinnamon-rolls',
    name: 'Original Cinnamon Rolls',
    description: 'Our classic cinnamon rolls with signature cream cheese frosting.',
    categoryId: 'main-dishes',
    priceInCents: 1400,
    quantity: 4,
    image: '/media/box-1.png',
    hasRealImage: true,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'strawberry-rolls',
    name: 'Strawberry Rolls',
    description:
      'Rolls with special strawberry filling topped with strawberry icing and strawberry cubes.',
    categoryId: 'main-dishes',
    priceInCents: 1800,
    quantity: 4,
    image: '/media/box-2.png',
    hasRealImage: true,
    isPremium: true,
    premiumSurchargeInCents: 100,
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'chocolate-rolls',
    name: 'Chocolate Rolls',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1600,
    quantity: 4,
    image: '/media/box-3.png',
    hasRealImage: true,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 3,
  },
  {
    id: 'biscoff-cinnamon-rolls',
    name: 'Biscoff Cinnamon Rolls',
    description: null,
    categoryId: 'main-dishes',
    priceInCents: 1600,
    quantity: 4,
    image: '/media/box-4.png',
    hasRealImage: true,
    isPremium: false,
    premiumSurchargeInCents: 0,
    isAvailable: true,
    sortOrder: 4,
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

export function getComboEligibleProducts(): Product[] {
  return products.filter((p) => p.categoryId === 'main-dishes' && p.isAvailable)
}
