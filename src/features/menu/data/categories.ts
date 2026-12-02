import type { Category, CategoryId } from '../types/product.types'

export const categories: Record<CategoryId, Category> = {
  'main-dishes': {
    id: 'main-dishes',
    name: 'Cinnamon Rolls',
    description: 'Freshly baked, handmade cinnamon rolls — 4 pieces per box',
    sortOrder: 1,
  },
  combos: {
    id: 'combos',
    name: 'Combos',
    description: 'Mix and match your favourites at a special price',
    sortOrder: 2,
  },
  'add-ons': {
    id: 'add-ons',
    name: 'Add-ons',
    description: 'Coming soon',
    sortOrder: 3,
  },
}

export const categoryList: Category[] = Object.values(categories).sort(
  (a, b) => a.sortOrder - b.sortOrder
)
