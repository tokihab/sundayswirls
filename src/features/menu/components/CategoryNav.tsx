'use client'

import { cn } from '@/shared/lib/cn'
import type { Category, CategoryId } from '../types/product.types'

interface CategoryNavProps {
  categories: Category[]
  activeCategory: CategoryId
  onSelect: (id: CategoryId) => void
}

export function CategoryNav({
  categories,
  activeCategory,
  onSelect,
}: CategoryNavProps) {
  return (
    <nav
      aria-label="Menu categories"
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-none"
    >
      {categories.map((category) => {
        const isActive = category.id === activeCategory
        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            aria-pressed={isActive}
            className={cn(
              'shrink-0 rounded-pill px-5 py-2 font-body text-body-sm font-medium',
              'transition-all duration-200 ease-smooth',
              'focus-visible:outline-2 focus-visible:outline-teal focus-visible:outline-offset-2',
              isActive
                ? 'bg-teal text-white shadow-sm'
                : 'border border-cocoa/20 text-cocoa hover:border-cocoa/40 hover:bg-cocoa/5'
            )}
          >
            {category.name}
          </button>
        )
      })}
    </nav>
  )
}
