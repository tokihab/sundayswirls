'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CategoryNav } from './CategoryNav'
import { ProductCard } from './ProductCard'
import { getProductsByCategory } from '../data/products'
import { categoryList } from '../data/categories'
import type { CategoryId, Product } from '../types/product.types'

interface MenuSectionProps {
  onAddToCart: (product: Product) => void
}

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>('main-dishes')

  const filteredProducts = getProductsByCategory(activeCategory)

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

        {/* Category tabs */}
        <div className="mb-8 flex justify-center">
          <CategoryNav
            categories={categoryList}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        {/* Grid / special states */}
        {activeCategory === 'combos' ? (
          <motion.div
            key="combos-message"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-auto max-w-md rounded-card border border-cocoa/10 bg-paper/60 p-8 text-center"
          >
            <p className="font-display text-display-sm font-semibold text-cocoa">
              Combo Deals
            </p>
            <p className="mt-2 text-body-md text-cocoa-soft">
              Mix &amp; match your favourites at a special price.
            </p>
            <a
              href="#combos"
              className="mt-4 inline-block font-body text-body-md font-semibold text-teal transition-colors hover:text-teal-light"
            >
              Check out our combo deals below&nbsp;↓
            </a>
          </motion.div>
        ) : activeCategory === 'add-ons' ? (
          <motion.div
            key="addons-empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-auto max-w-md rounded-card border border-dashed border-cocoa/15 p-8 text-center"
          >
            <p className="font-display text-display-sm font-semibold text-cocoa">
              Coming Soon
            </p>
            <p className="mt-2 text-body-md text-cocoa-soft">
              Check back for add-ons!
            </p>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  )
}
