'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { SPRITES } from '@/shared/constants/assets'

/**
 * HeroLogoBurst
 *
 * Sprite strategy: Individual transparent PNGs
 * ─────────────────────────────────────────────
 * Six cropped botanical sprites (hibiscus, passionflower, cinnamon, coconut,
 * nutmeg, leaves) are each used 2–3 times at different scales and rotations
 * around the central logo, creating an organic halo burst.
 *
 * All x/y/rotation/scale values come from a fixed table (not Math.random())
 * to prevent SSR/client hydration mismatches.
 *
 * Layout:
 *   Layer 1 (z-1, pointer-events:none): burst sprites, inset-0, behind logo
 *   Layer 2 (z-2): central emblem (children prop)
 */

interface BurstSprite {
  id: number
  /** Path to the sprite image */
  src: string
  /** Final translation from center in px — desktop. Scales down on mobile. */
  tx: number
  ty: number
  /** Initial rotation offset in degrees */
  rotStart: number
  /** Final rotation in degrees */
  rotEnd: number
  scale: number
  /** Mirror horizontally with scaleX(-1) */
  mirror: boolean
  delay: number
  /** Drift animation offset in px for ambient float */
  driftY: number
}

// Fixed table — 16 sprites, each of the 6 botanicals used 2–3×
const BURST_ITEMS: BurstSprite[] = [
  // top cluster (12 o'clock)
  { id: 0,  src: SPRITES.hibiscus,      tx:  -20, ty: -220, rotStart: -35, rotEnd:  20, scale: 0.70, mirror: false, delay: 0.00, driftY: 4 },
  { id: 1,  src: SPRITES.passionflower, tx:   60, ty: -200, rotStart:  30, rotEnd: -15, scale: 0.55, mirror: true,  delay: 0.05, driftY: 3 },
  // top-right (1–2 o'clock)
  { id: 2,  src: SPRITES.cinnamon,      tx:  180, ty: -150, rotStart:  25, rotEnd: -30, scale: 0.65, mirror: false, delay: 0.10, driftY: 5 },
  { id: 3,  src: SPRITES.coconut,       tx:  220, ty:  -60, rotStart: -20, rotEnd:  40, scale: 0.50, mirror: true,  delay: 0.15, driftY: 3 },
  // right side (3–4 o'clock)
  { id: 4,  src: SPRITES.nutmeg,        tx:  240, ty:   40, rotStart:  40, rotEnd: -20, scale: 0.60, mirror: false, delay: 0.20, driftY: 4 },
  { id: 5,  src: SPRITES.leaves,        tx:  210, ty:  150, rotStart: -30, rotEnd:  25, scale: 0.72, mirror: true,  delay: 0.25, driftY: 3 },
  // bottom-right (5 o'clock)
  { id: 6,  src: SPRITES.hibiscus,      tx:  130, ty:  195, rotStart:  20, rotEnd: -35, scale: 0.55, mirror: false, delay: 0.30, driftY: 5 },
  { id: 7,  src: SPRITES.passionflower, tx:   30, ty:  210, rotStart: -40, rotEnd:  15, scale: 0.48, mirror: true,  delay: 0.35, driftY: 4 },
  // bottom-left (7 o'clock)
  { id: 8,  src: SPRITES.cinnamon,      tx:  -80, ty:  210, rotStart:  35, rotEnd: -20, scale: 0.60, mirror: false, delay: 0.40, driftY: 3 },
  { id: 9,  src: SPRITES.coconut,       tx: -170, ty:  160, rotStart: -25, rotEnd:  40, scale: 0.52, mirror: true,  delay: 0.45, driftY: 5 },
  // left side (9 o'clock)
  { id: 10, src: SPRITES.nutmeg,        tx: -220, ty:   80, rotStart:  30, rotEnd: -25, scale: 0.62, mirror: false, delay: 0.50, driftY: 4 },
  { id: 11, src: SPRITES.leaves,        tx: -210, ty:  -30, rotStart: -20, rotEnd:  35, scale: 0.70, mirror: true,  delay: 0.55, driftY: 3 },
  // top-left (10–11 o'clock)
  { id: 12, src: SPRITES.hibiscus,      tx: -150, ty: -160, rotStart:  40, rotEnd: -15, scale: 0.58, mirror: false, delay: 0.60, driftY: 4 },
  { id: 13, src: SPRITES.passionflower, tx:  -60, ty: -210, rotStart: -30, rotEnd:  20, scale: 0.65, mirror: true,  delay: 0.65, driftY: 5 },
  // extra far-out accents
  { id: 14, src: SPRITES.coconut,       tx:  280, ty: -100, rotStart:  15, rotEnd: -40, scale: 0.45, mirror: false, delay: 0.70, driftY: 3 },
  { id: 15, src: SPRITES.leaves,        tx: -260, ty: -100, rotStart: -40, rotEnd:  20, scale: 0.45, mirror: true,  delay: 0.75, driftY: 4 },
]

interface HeroLogoBurstProps {
  children: React.ReactNode
}

export function HeroLogoBurst({ children }: HeroLogoBurstProps) {
  const prefersReducedMotion = useReducedMotion()
  const SPRITE_SIZE = 140 // px — base size of each sprite

  return (
    <div className="relative" style={{ width: 360, height: 360 }}>
      {/* Layer 1 — burst sprites, behind emblem */}
      <div
        className="pointer-events-none absolute inset-0 overflow-visible"
        aria-hidden="true"
        style={{ zIndex: 1 }}
      >
        {BURST_ITEMS.map((s) => {
          // Fade distant sprites; extra-reduce sprites extending past 200px downward
          // to avoid overlap with "Baked fresh, with love" text
          let finalOpacity =
            Math.abs(s.ty) > 180 || Math.abs(s.tx) > 180 ? 0.38 : 0.78
          if (s.ty > 200) finalOpacity = 0.2

          const mirrorX = s.mirror ? -1 : 1

          return (
            <motion.div
              key={s.id}
              className="absolute"
              style={{
                width: SPRITE_SIZE,
                height: SPRITE_SIZE,
                top: '50%',
                left: '50%',
                marginTop: -SPRITE_SIZE / 2,
                marginLeft: -SPRITE_SIZE / 2,
              }}
              initial={
                prefersReducedMotion
                  ? {
                      x: s.tx,
                      y: s.ty,
                      scaleX: s.scale * mirrorX,
                      scaleY: s.scale,
                      opacity: finalOpacity,
                      rotate: s.rotEnd,
                    }
                  : {
                      x: 0,
                      y: 0,
                      scaleX: 0.1 * mirrorX,
                      scaleY: 0.1,
                      opacity: 0,
                      rotate: s.rotStart,
                    }
              }
              animate={{
                x: s.tx,
                y: s.ty,
                scaleX: s.scale * mirrorX,
                scaleY: s.scale,
                opacity: finalOpacity,
                rotate: s.rotEnd,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 1.1 + (s.id % 3) * 0.1,
                      delay: s.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              {/* Ambient drift after entrance */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, s.driftY, 0, -s.driftY, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 6 + (s.id % 4),
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: s.delay + 1.4,
                      }
                }
              >
                <Image
                  src={s.src}
                  alt=""
                  width={SPRITE_SIZE}
                  height={SPRITE_SIZE}
                  className="object-contain"
                  sizes={`${SPRITE_SIZE}px`}
                />
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Layer 2 — central emblem */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 2 }}
      >
        {children}
      </div>
    </div>
  )
}
