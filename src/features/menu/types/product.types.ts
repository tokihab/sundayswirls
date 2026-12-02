/**
 * Sunday Swirls — Product type definitions.
 * Source of truth for all product data structures.
 */

export type CategoryId = 'main-dishes' | 'combos' | 'add-ons'

export interface Category {
  id: CategoryId
  name: string
  description?: string
  sortOrder: number
}

export interface Product {
  id: string
  name: string
  description: string | null
  categoryId: CategoryId
  /** Price in integer EUR cents */
  priceInCents: number
  /** Number of pieces per purchasable unit */
  quantity: number
  /** Product image path relative to /images/products/ */
  image: string | null
  /** Whether a real photograph is available */
  hasRealImage: boolean
  /** Whether this is considered a premium flavour (affects combo pricing) */
  isPremium: boolean
  /** Premium surcharge in cents (applied per unit in combos) */
  premiumSurchargeInCents: number
  /** Whether this product is currently available */
  isAvailable: boolean
  /** Sort order within category */
  sortOrder: number
}

export interface ProductWithCategory extends Product {
  category: Category
}
