'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

// ------------------------------------------------------------
// Static data
// ------------------------------------------------------------

const PICKS = [
  { id: 'strawberry', name: 'Strawberry Rolls', image: '/media/picks-1.png' },
  { id: 'chocolate',  name: 'Chocolate Rolls',  image: '/media/picks-3.png' },
  { id: 'original',   name: 'Original Rolls',   image: '/media/picks-4.png' },
  { id: 'biscoff',    name: 'Biscoff Rolls',     image: '/media/picks-5.png' },
] as const

/** Maps the short pick id to the full product id used by the cart. */
const PRODUCT_ID_MAP: Record<string, string> = {
  strawberry: 'strawberry-rolls',
  chocolate:  'chocolate-rolls',
  original:   'original-cinnamon-rolls',
  biscoff:    'biscoff-cinnamon-rolls',
}

// ------------------------------------------------------------
// Framer Motion variants
// ------------------------------------------------------------

const cardVariants = {
  rest:  { y: 0 },
  hover: { y: -4, transition: { type: 'spring' as const, stiffness: 300, damping: 20 } },
}

const doilyVariants = {
  rest:  { rotate: 0 },
  hover: { rotate: 5, transition: { type: 'spring' as const, stiffness: 150, damping: 12 } },
}

const imageVariants = {
  rest:  { scale: 1 },
  hover: { scale: 1.05, transition: { type: 'spring' as const, stiffness: 300, damping: 20 } },
}

// ------------------------------------------------------------
// PickCard
// ------------------------------------------------------------

interface PickCardProps {
  id: string
  name: string
  image: string
  onAddToCart?: (productId: string) => void
}

function PickCard({ id, name, image, onAddToCart }: PickCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const animated = !prefersReducedMotion
  const productId = PRODUCT_ID_MAP[id] ?? id

  return (
    <motion.button
      type="button"
      onClick={() => onAddToCart?.(productId)}
      aria-label={name}
      className="flex flex-col items-center text-center"
      initial={animated ? 'rest' : undefined}
      whileHover={animated ? 'hover' : undefined}
      variants={animated ? cardVariants : undefined}
    >
      {/* ── Stacked composition ──────────────────────────────────── */}
      {/*
        Container holds the full doily at inset-0.
        The circular roll image sits at inset-[18%] showing 18% doily on all sides.
        No black border — just a soft shadow under the roll.
        w-full max-w-[280px] lets the grid cell dictate width responsively.
      */}
      <div className="relative mx-auto aspect-square w-full max-w-[280px]">

        {/* Bottom layer: lace doily fills the entire container */}
        <motion.div
          className="absolute inset-0"
          variants={animated ? doilyVariants : undefined}
        >
          <Image
            src="/media/under-picks.png"
            alt=""
            fill
            className="object-contain"
            sizes="280px"
          />
        </motion.div>

        {/* Top layer: circular roll crop — 18% inset shows ample doily, no ring border */}
        <motion.div
          className="absolute inset-[18%] rounded-full"
          style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.20)' }}
          variants={animated ? imageVariants : undefined}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 45vw, 180px"
            />
          </div>
        </motion.div>
      </div>

      {/* ── SVG curved name text ─────────────────────────────────── */}
      {/* mt-2: doily at inset-0 ends at container bottom; text sits just below */}
      <svg
        width="240"
        height="55"
        viewBox="0 0 240 55"
        aria-hidden="true"
        className="mt-2 max-w-full"
      >
        <defs>
          <path id={`curve-${id}`} d="M 10,50 Q 120,5 230,50" />
        </defs>
        <text
          style={{ fontFamily: 'var(--font-pacifico)' }}
          fontSize="20"
          fill="#3D2416"
          textAnchor="middle"
        >
          <textPath href={`#curve-${id}`} startOffset="50%">
            {name}
          </textPath>
        </text>
      </svg>
    </motion.button>
  )
}

// ------------------------------------------------------------
// OurRoaster section
// ------------------------------------------------------------

interface OurRoasterProps {
  onAddToCart?: (productId: string) => void
}

export function OurRoaster({ onAddToCart }: OurRoasterProps) {
  return (
    <section id="roaster" className="py-section-md lg:py-section-lg">
      <div className="section-wrap">
        <div className="mb-10 text-center lg:mb-14">
          <h2 className="font-display text-display-xl font-bold text-cocoa">
            Our Roaster
          </h2>
        </div>

        {/*
          4 items in one row on md+, 2×2 on mobile.
          gap-6 on mobile, gap-8 on md+ — no overflow to cause doily collisions.
        */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {PICKS.map((pick) => (
            <PickCard
              key={pick.id}
              id={pick.id}
              name={pick.name}
              image={pick.image}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
