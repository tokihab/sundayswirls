'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
      }

  const scaleIn = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.85 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.1,
        },
      }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-4 py-24"
    >
      {/* Speckle texture overlay — inspired by Gabe's Cookies */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, #3D2416 0.6px, transparent 0.6px)',
          backgroundSize: '24px 24px',
          opacity: 0.06,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Tagline above logo */}
        <motion.p
          className="font-accent text-xl text-teal sm:text-2xl"
          {...fadeUp}
        >
          Baked fresh, with love ✨
        </motion.p>

        {/* Large centered logo */}
        <motion.div className="mt-6 sm:mt-8" {...scaleIn}>
          <Image
            src="/images/brand/logo.jpeg"
            alt="Sunday Swirls logo"
            width={320}
            height={320}
            className="h-[240px] w-[240px] rounded-full object-cover shadow-float sm:h-[300px] sm:w-[300px] lg:h-[360px] lg:w-[360px]"
            priority
          />
        </motion.div>

        {/* Brand name below logo — uppercase, tracked out */}
        <motion.h1
          className="mt-6 font-display text-display-md font-bold uppercase tracking-[0.15em] text-cocoa sm:text-display-lg"
          {...fadeUp}
          transition={{
            ...fadeUp.transition,
            delay: prefersReducedMotion ? 0 : 0.3,
          }}
        >
          Sunday Swirls
        </motion.h1>

        {/* Description */}
        <motion.p
          className="mx-auto mt-4 max-w-md text-body-lg text-cocoa-soft"
          {...fadeUp}
          transition={{
            ...fadeUp.transition,
            delay: prefersReducedMotion ? 0 : 0.4,
          }}
        >
          Handmade cinnamon rolls delivered in Enschede.
          <br />
          Pre-order at least 24 hours ahead.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          {...fadeUp}
          transition={{
            ...fadeUp.transition,
            delay: prefersReducedMotion ? 0 : 0.5,
          }}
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
