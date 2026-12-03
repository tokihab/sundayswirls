'use client'

import { ProductCard } from './ProductCard'
import { getProductsByCategory } from '../data/products'
import type { Product } from '../types/product.types'

interface MenuSectionProps {
  onAddToCart: (product: Product) => void
}

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const products = getProductsByCategory('main-dishes')

  return (
    <section id="menu" className="bg-cream py-section-md">
      <div className="section-wrap">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="font-display text-display-lg font-bold text-cocoa">
            The Menu
          </h2>
          <p className="mt-2 font-body text-body-lg text-cocoa-soft">
            Fresh-baked, made to order
          </p>
        </div>

        {/* Product grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
