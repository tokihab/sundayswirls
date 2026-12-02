'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { HeroLogoBurst } from './HeroLogoBurst'

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay },
        }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip bg-cream px-4 py-24"
    >
      {/* Speckle texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #3D2416 0.6px, transparent 0.6px)',
          backgroundSize: '24px 24px',
          opacity: 0.06,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo with burst — z-index layering handled inside HeroLogoBurst */}
        <motion.div {...(prefersReducedMotion ? {} : { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 } })}>
          <HeroLogoBurst>
            {/* Transparent-bg logo: rounded-full + object-contain, no shadow disc */}
            <Image
              src="/media/image.svg"
              alt="Sunday Swirls logo"
              width={360}
              height={360}
              className="h-[220px] w-[220px] sm:h-[280px] sm:w-[280px] lg:h-[340px] lg:w-[340px]"
              priority
            />
          </HeroLogoBurst>
        </motion.div>

        {/* §1 copy: "Baked fresh, with love" replaces "Sunday Swirls" h1 */}
        <motion.h1
          className="mt-6 font-brand text-4xl text-cocoa sm:text-5xl lg:text-6xl"
          {...fadeUp(0.3)}
        >
          Baked fresh, with love
        </motion.h1>

        {/* Subtitle unchanged */}
        <motion.p
          className="mx-auto mt-4 max-w-md text-body-lg text-cocoa-soft"
          {...fadeUp(0.4)}
        >
          Handmade cinnamon rolls delivered in Enschede.
          <br />
          Pre-order at least 24 hours ahead.
        </motion.p>

        {/* CTAs unchanged */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          {...fadeUp(0.5)}
        >
          <a
            href="#menu"
            className="rounded-pill bg-coral px-8 py-3 font-body text-body-md font-semibold text-white transition-colors hover:bg-coral-dark"
          >
            Explore the Menu
          </a>
          <a
            href="#combos"
            className="rounded-pill border-2 border-cocoa px-8 py-3 font-body text-body-md font-semibold text-cocoa transition-colors hover:bg-cocoa hover:text-cream"
          >
            See Our Combos
          </a>
        </motion.div>
      </div>
    </section>
  )
}
