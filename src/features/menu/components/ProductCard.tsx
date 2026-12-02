'use client'

import Image from 'next/image'
import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/shared/lib/cn'
import { formatPrice } from '@/shared/utils/format-price'
import type { Product } from '../types/product.types'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

function PlaceholderImage({ name }: { name: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-sage-pale p-6">
      {/* Decorative swirl */}
      <svg
        viewBox="0 0 60 24"
        fill="none"
        className="w-16 opacity-40"
        aria-hidden="true"
      >
        <path
          d="M0 12 Q 10 2 20 12 T 40 12 T 60 12"
          stroke="currentColor"
          strokeWidth="2"
          className="text-sage"
        />
      </svg>
      <span className="text-center font-display text-base font-semibold text-cocoa/60">
        {name}
      </span>
    </div>
  )
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const pieceLabel = product.quantity === 1 ? 'piece' : 'pieces'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group flex flex-col overflow-hidden rounded-card border border-cocoa/15 bg-white',
        'transition-all duration-300 ease-smooth',
        'hover:-translate-y-0.5 hover:shadow-card-hover'
      )}
    >
      {/* Image area */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.03]"
          />
        ) : (
          <PlaceholderImage name={product.name} />
        )}

        {product.isPremium && (
          <span className="absolute left-3 top-3 rounded-badge bg-coral px-2.5 py-0.5 font-display text-xs font-semibold text-white">
            Premium
          </span>
        )}
      </div>

      {/* Content area */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-display text-lg font-semibold text-cocoa">
          {product.name}
        </h3>

        <p className="text-body-sm text-cocoa-soft">
          {product.quantity} {pieceLabel}
        </p>

        {product.description && (
          <p className="line-clamp-2 text-body-sm text-cocoa-soft/80">
            {product.description}
          </p>
        )}

        {/* Price + Add button */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <span className="price-badge">
            {formatPrice(product.priceInCents)}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-badge bg-coral px-3.5 py-1.5',
              'font-body text-body-sm font-semibold text-white',
              'transition-colors duration-200 ease-smooth',
              'hover:bg-coral-dark active:scale-[0.97]'
            )}
          >
            <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
