'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useAnimation } from 'framer-motion'

// ------------------------------------------------------------
// Static data — OurRoaster is purely decorative now.
// Clicking a roll triggers a satisfying spin animation only.
// ------------------------------------------------------------

const PICKS = [
  { id: 'strawberry', name: 'Strawberry Rolls', image: '/media/picks-1.png' },
  { id: 'chocolate',  name: 'Chocolate Rolls',  image: '/media/picks-3.png' },
  { id: 'original',   name: 'Original Rolls',   image: '/media/picks-4.png' },
  { id: 'biscoff',    name: 'Biscoff Rolls',     image: '/media/picks-5.png' },
] as const

// ------------------------------------------------------------
// PickCard
// ------------------------------------------------------------

interface PickCardProps {
  id: string
  name: string
  image: string
}

function PickCard({ id, name, image }: PickCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const rollControls = useAnimation()

  async function handleClick() {
    if (prefersReducedMotion) return
    // Spin the roll 360° and snap back instantly
    await rollControls.start({
      rotate: 360,
      transition: { duration: 0.55, ease: [0.35, 0, 0.25, 1] },
    })
    rollControls.set({ rotate: 0 })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`${name} — click to spin`}
      className="group flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
    >
      {/* ── Stacked composition ──────────────────────────────────── */}
      <div className="relative mx-auto aspect-square w-full max-w-[280px]">

        {/* Bottom layer: lace doily — rotates gently on hover */}
        <div className="absolute inset-0 transition-transform duration-500 group-hover:rotate-6">
          <Image
            src="/media/under-picks.png"
            alt=""
            fill
            className="object-contain"
            sizes="280px"
          />
        </div>

        {/* Top layer: circular roll — spins on click */}
        <motion.div
          className="absolute inset-[18%] rounded-full"
          style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.20)' }}
          animate={rollControls}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105">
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
    </button>
  )
}

// ------------------------------------------------------------
// OurRoaster section
// ------------------------------------------------------------

export function OurRoaster() {
  return (
    <section id="roaster" className="py-section-md lg:py-section-lg">
      <div className="section-wrap">
        <div className="mb-10 text-center lg:mb-14">
          <h2 className="font-display text-display-xl font-bold text-cocoa">
            Our Roaster
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {PICKS.map((pick) => (
            <PickCard key={pick.id} id={pick.id} name={pick.name} image={pick.image} />
          ))}
        </div>
      </div>
    </section>
  )
}
