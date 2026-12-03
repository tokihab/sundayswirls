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
// Framer Motion variants (defined once; unused when reduced motion)
// ------------------------------------------------------------

/** Lifts the entire card upward on hover */
const cardVariants = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
  },
}

/** Gently rotates the lace doily on hover */
const doilyVariants = {
  rest: { rotate: 0 },
  hover: {
    rotate: 5,
    transition: { type: 'spring' as const, stiffness: 150, damping: 12 },
  },
}

/** Subtly zooms the product photo on hover */
const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
  },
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
      // Visible product name serves as the accessible button label;
      // the SVG curved text is aria-hidden to avoid duplicate announcements.
      aria-label={name}
      className="flex flex-col items-center text-center"
      initial={animated ? 'rest' : undefined}
      whileHover={animated ? 'hover' : undefined}
      variants={animated ? cardVariants : undefined}
    >
      {/* ── Stacked composition ───────────────────────────────── */}
      <div className="relative mx-auto aspect-square w-[185px] sm:w-[235px] lg:w-[270px]">

        {/* Bottom layer: lace doily image */}
        <motion.div
          className="absolute inset-0"
          variants={animated ? doilyVariants : undefined}
        >
          <Image
            src="/media/under-picks.png"
            alt=""
            fill
            className="object-contain"
            sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 320px"
          />
        </motion.div>

        {/* Top layer: product image, circular crop with thick cartoon outline */}
        <motion.div
          className="absolute inset-[12%] rounded-full"
          style={{ boxShadow: '0 0 0 4px #1a1a1a, 0 6px 22px rgba(0,0,0,0.28)' }}
          variants={animated ? imageVariants : undefined}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 190px, 218px"
            />
          </div>
        </motion.div>
      </div>

      {/* ── SVG curved name text ──────────────────────────────── */}
      <svg
        width="240"
        height="55"
        viewBox="0 0 240 55"
        aria-hidden="true"
        className="mt-1"
      >
        <defs>
          <path id={`curve-${id}`} d="M 10,50 Q 120,5 230,50" />
        </defs>
            {/* Outline stroke (behind) */}
            <text
              style={{ fontFamily: 'var(--font-pacifico)' }}
              fontSize="18"
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="5"
              strokeLinejoin="round"
              textAnchor="middle"
            >
              <textPath href={`#curve-${id}`} startOffset="50%">
                {name}
              </textPath>
            </text>
            {/* Fill text on top */}
            <text
              style={{ fontFamily: 'var(--font-pacifico)' }}
              fontSize="18"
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

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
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
