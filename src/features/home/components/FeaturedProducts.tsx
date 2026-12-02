'use client'

import Image from 'next/image'
import { products } from '@/features/menu/data/products'
import { formatPrice } from '@/shared/utils/format-price'

const FEATURED_IDS = [
  'original-cinnamon-rolls',
  'chocolate-rolls',
  'biscoff-cinnamon-rolls',
  'strawberry-rolls',
] as const

interface FeaturedProductsProps {
  onAddToCart?: (productId: string) => void
}

/**
 * Decorative paper-doily SVG — a mandala-like circular lace pattern
 * placed behind each product image.
 */
function DoilySvg({ className }: { className?: string }) {
  const scallops = 24
  const outerR = 95
  const scallopR = 12
  const innerRingR = 72
  const innerScallops = 16
  const innerScallopR = 8

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background fill circle */}
      <circle cx="100" cy="100" r="96" fill="#FFF3D0" />

      {/* Outer scalloped edge — ring of overlapping circles */}
      {Array.from({ length: scallops }).map((_, i) => {
        const angle = (i / scallops) * Math.PI * 2
        const x = 100 + outerR * Math.cos(angle)
        const y = 100 + outerR * Math.sin(angle)
        return (
          <circle
            key={`outer-${i}`}
            cx={x}
            cy={y}
            r={scallopR}
            fill="#FFF3D0"
            stroke="#3D2416"
            strokeOpacity={0.1}
            strokeWidth={0.6}
          />
        )
      })}

      {/* Outer rim line */}
      <circle
        cx="100"
        cy="100"
        r="88"
        fill="none"
        stroke="#3D2416"
        strokeOpacity={0.08}
        strokeWidth={0.5}
      />

      {/* Inner decorative scallop ring */}
      {Array.from({ length: innerScallops }).map((_, i) => {
        const angle = (i / innerScallops) * Math.PI * 2
        const x = 100 + innerRingR * Math.cos(angle)
        const y = 100 + innerRingR * Math.sin(angle)
        return (
          <circle
            key={`inner-${i}`}
            cx={x}
            cy={y}
            r={innerScallopR}
            fill="none"
            stroke="#3D2416"
            strokeOpacity={0.1}
            strokeWidth={0.5}
          />
        )
      })}

      {/* Middle concentric ring */}
      <circle
        cx="100"
        cy="100"
        r="62"
        fill="none"
        stroke="#3D2416"
        strokeOpacity={0.07}
        strokeWidth={0.5}
      />

      {/* Radial lace spokes — teardrop petal lines from center outward */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const x1 = 100 + 30 * Math.cos(angle)
        const y1 = 100 + 30 * Math.sin(angle)
        const x2 = 100 + 60 * Math.cos(angle)
        const y2 = 100 + 60 * Math.sin(angle)
        return (
          <line
            key={`spoke-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#3D2416"
            strokeOpacity={0.07}
            strokeWidth={0.5}
          />
        )
      })}

      {/* Tiny inner petal ring */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const x = 100 + 38 * Math.cos(angle)
        const y = 100 + 38 * Math.sin(angle)
        return (
          <circle
            key={`petal-${i}`}
            cx={x}
            cy={y}
            r={5}
            fill="none"
            stroke="#3D2416"
            strokeOpacity={0.09}
            strokeWidth={0.4}
          />
        )
      })}

      {/* Centre accent circle */}
      <circle
        cx="100"
        cy="100"
        r="22"
        fill="none"
        stroke="#3D2416"
        strokeOpacity={0.08}
        strokeWidth={0.5}
      />
    </svg>
  )
}

export function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  const featured = FEATURED_IDS.map((id) =>
    products.find((p) => p.id === id),
  ).filter(Boolean)

  return (
    <section id="featured" className="py-section-md lg:py-section-lg">
      <div className="section-wrap">
        {/* Header */}
        <div className="mb-10 text-center lg:mb-14">
          <h2 className="font-display text-display-lg font-bold text-cocoa">
            Our Favourites
          </h2>
        </div>

        {/* Product grid — 2 cols mobile, 3 tablet, 4 desktop */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {featured.map((product) => {
            if (!product) return null

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onAddToCart?.(product.id)}
                className="group flex flex-col items-center text-center"
              >
                {/* Image + doily container */}
                <div className="relative mx-auto w-[180px] sm:w-[220px] lg:w-[260px]">
                  {/* Doily behind the image */}
                  <DoilySvg className="absolute inset-0 h-full w-full transition-transform duration-500 ease-spring group-hover:rotate-[3deg]" />

                  {/* Circular product photo */}
                  <div className="relative z-10 m-[10%] aspect-square overflow-hidden rounded-full">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
                        sizes="(max-width: 640px) 160px, (max-width: 1024px) 200px, 240px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-paper">
                        <span className="font-accent text-lg text-cocoa-soft">
                          {product.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Product name */}
                <h3 className="mt-3 font-brand text-xl text-cocoa sm:text-2xl">
                  {product.name}
                </h3>

                {/* Price */}
                <span className="mt-1 font-display text-body-md font-semibold text-cocoa-soft">
                  {formatPrice(product.priceInCents)}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
