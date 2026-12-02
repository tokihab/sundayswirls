import type { Product } from '../types/product.types'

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
    image: '/images/products/pecan-rolls.jpeg',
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
    description:
      'Rolls with special strawberry filling topped with strawberry icing and strawberry cubes.',
    categoryId: 'main-dishes',
    priceInCents: 1800,
    quantity: 4,
    image: '/images/products/strawberry-rolls.jpeg',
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

export function getComboEligibleProducts(): Product[] {
  return products.filter(
    (p) => p.categoryId === 'main-dishes' && p.id !== 'monkey-bites' && p.isAvailable,
  )
}
