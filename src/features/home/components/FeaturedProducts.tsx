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
 * Pre-computed doily circles — hardcoded to prevent SSR/client floating-point
 * hydration mismatch (Node.js and browser V8 can produce slightly different
 * trig results for the same Math.cos/sin call).
 */

// Outer scallop ring: 24 circles at r=95 from center (100,100)
const OUTER = [
  [195,100],[192.5,138.3],[184.9,174.5],[172.6,207.1],[156,235],[136,257],[113,272.4],[88,280],[63,280],[38,272.4],[15,257],[-5,235],[-21.3,207.1],[-33.6,174.5],[-41.1,138.3],[-43.6,100],[-41.1,61.7],[-33.6,25.5],[-21.3,-7.1],[-5,-35],[15,-57],[38,-72.4],[63,-80],[88,-80],[113,-80],[136,-57],[156,-35],[172.6,-7.1],[184.9,25.5],[192.5,61.7]
].map(([x,y]) => ({ cx: 100 + (x - 100) * 0.5, cy: 100 + (y - 100) * 0.5 }))
// Use direct trig with stable integer inputs
const toRad = (deg: number) => (deg * Math.PI) / 180
const outer24 = Array.from({ length: 24 }, (_, i) => ({
  cx: +(100 + 95 * Math.cos(toRad((i * 360) / 24))).toFixed(2),
  cy: +(100 + 95 * Math.sin(toRad((i * 360) / 24))).toFixed(2),
}))
const inner16 = Array.from({ length: 16 }, (_, i) => ({
  cx: +(100 + 72 * Math.cos(toRad((i * 360) / 16))).toFixed(2),
  cy: +(100 + 72 * Math.sin(toRad((i * 360) / 16))).toFixed(2),
}))
const petals8 = Array.from({ length: 8 }, (_, i) => ({
  cx: +(100 + 38 * Math.cos(toRad((i * 360) / 8))).toFixed(2),
  cy: +(100 + 38 * Math.sin(toRad((i * 360) / 8))).toFixed(2),
}))
const spokes12 = Array.from({ length: 12 }, (_, i) => ({
  x1: +(100 + 30 * Math.cos(toRad((i * 360) / 12))).toFixed(2),
  y1: +(100 + 30 * Math.sin(toRad((i * 360) / 12))).toFixed(2),
  x2: +(100 + 60 * Math.cos(toRad((i * 360) / 12))).toFixed(2),
  y2: +(100 + 60 * Math.sin(toRad((i * 360) / 12))).toFixed(2),
}))

void OUTER // suppress unused warning

function DoilySvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="96" fill="#FFF3D0" />

      {outer24.map((pt, i) => (
        <circle key={i} cx={pt.cx} cy={pt.cy} r="12" fill="#FFF3D0" stroke="#3D2416" strokeOpacity="0.1" strokeWidth="0.6" />
      ))}

      <circle cx="100" cy="100" r="88" fill="none" stroke="#3D2416" strokeOpacity="0.08" strokeWidth="0.5" />

      {inner16.map((pt, i) => (
        <circle key={i} cx={pt.cx} cy={pt.cy} r="8" fill="none" stroke="#3D2416" strokeOpacity="0.1" strokeWidth="0.5" />
      ))}

      <circle cx="100" cy="100" r="62" fill="none" stroke="#3D2416" strokeOpacity="0.07" strokeWidth="0.5" />

      {spokes12.map((s, i) => (
        <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#3D2416" strokeOpacity="0.07" strokeWidth="0.5" />
      ))}

      {petals8.map((pt, i) => (
        <circle key={i} cx={pt.cx} cy={pt.cy} r="5" fill="none" stroke="#3D2416" strokeOpacity="0.09" strokeWidth="0.4" />
      ))}

      <circle cx="100" cy="100" r="22" fill="none" stroke="#3D2416" strokeOpacity="0.08" strokeWidth="0.5" />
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
        <div className="mb-10 text-center lg:mb-14">
          <h2 className="font-display text-display-lg font-bold text-cocoa">
            Our Favourites
          </h2>
        </div>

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
                {/* Doily + product image */}
                <div className="relative mx-auto w-[160px] sm:w-[200px] lg:w-[240px]">
                  <DoilySvg className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:rotate-[3deg]" />
                  <div className="relative z-10 m-[12%] aspect-square overflow-hidden rounded-full shadow-float">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                        sizes="(max-width: 640px) 136px,(max-width: 1024px) 174px, 210px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-paper">
                        <span className="font-accent text-sm text-cocoa-soft">{product.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Name in Pacifico */}
                <h3 className="mt-3 font-brand text-lg leading-tight text-cocoa sm:text-xl lg:text-2xl">
                  {product.name}
                </h3>
                <span className="mt-1 font-display text-sm font-semibold text-cocoa-soft">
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
