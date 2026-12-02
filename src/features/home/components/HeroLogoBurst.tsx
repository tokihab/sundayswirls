'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * HeroLogoBurst
 *
 * Sprite strategy: PNG + mix-blend-mode:multiply
 * ─────────────────────────────────────────────
 * The vectorized logo SVG is a flat auto-trace with no semantic <g> groups,
 * so individual element extraction is not feasible. Instead, multiple copies
 * of the raster PNG logo are placed around the central emblem using
 * `mix-blend-mode: multiply`. On the cream (#FAF6EE) background this causes
 * white pixels to become invisible, leaving only the coloured botanical
 * elements (hibiscus, passionflower, cinnamon sticks, coconut, etc.) visible.
 * Each copy is clipped to a region of the logo using `object-position` +
 * `overflow: hidden`, scale is varied, some copies are mirrored with
 * `scaleX(-1)`, giving organic variety without image processing.
 *
 * All x/y/rotation/scale values come from a fixed table (not Math.random())
 * to prevent SSR/client hydration mismatches.
 *
 * Layout:
 *   Layer 1 (z-1, pointer-events:none): burst sprites, inset-0, behind logo
 *   Layer 2 (z-2): central emblem (children prop)
 */

interface Sprite {
  id: number
  /** Final translation from center in px — desktop. Scales down on mobile. */
  tx: number
  ty: number
  /** Initial rotation offset in degrees */
  rotStart: number
  /** Final rotation in degrees */
  rotEnd: number
  scale: number
  /** Mirror with scaleX(-1) */
  mirror: boolean
  /** Which quadrant of the PNG to crop into view (percentage offset) */
  cropX: number  // object-position x %
  cropY: number  // object-position y %
  delay: number  // animation stagger in s
  /** Drift animation offset in px for ambient float */
  driftY: number
}

// Fixed table — no Math.random() at render time
const SPRITES: Sprite[] = [
  // top cluster (hibiscus area)
  { id: 0,  tx:  -20, ty: -220, rotStart: -35, rotEnd:  20, scale: 0.7,  mirror: false, cropX: 20, cropY: 10, delay: 0.00, driftY: 4 },
  { id: 1,  tx:   60, ty: -200, rotStart:  30, rotEnd: -15, scale: 0.55, mirror: true,  cropX: 30, cropY: 15, delay: 0.05, driftY: 3 },
  // top-right (passionflower)
  { id: 2,  tx:  180, ty: -150, rotStart:  25, rotEnd: -30, scale: 0.65, mirror: false, cropX: 65, cropY: 10, delay: 0.10, driftY: 5 },
  { id: 3,  tx:  220, ty:  -60, rotStart: -20, rotEnd:  40, scale: 0.5,  mirror: true,  cropX: 70, cropY: 20, delay: 0.15, driftY: 3 },
  // right side
  { id: 4,  tx:  240, ty:   40, rotStart:  40, rotEnd: -20, scale: 0.6,  mirror: false, cropX: 75, cropY: 45, delay: 0.20, driftY: 4 },
  { id: 5,  tx:  210, ty:  150, rotStart: -30, rotEnd:  25, scale: 0.72, mirror: true,  cropX: 70, cropY: 60, delay: 0.25, driftY: 3 },
  // bottom-right (coconut area)
  { id: 6,  tx:  130, ty:  220, rotStart:  20, rotEnd: -35, scale: 0.6,  mirror: false, cropX: 60, cropY: 70, delay: 0.30, driftY: 5 },
  { id: 7,  tx:   30, ty:  240, rotStart: -40, rotEnd:  15, scale: 0.5,  mirror: true,  cropX: 50, cropY: 75, delay: 0.35, driftY: 4 },
  // bottom-left (cinnamon sticks)
  { id: 8,  tx:  -80, ty:  230, rotStart:  35, rotEnd: -20, scale: 0.68, mirror: false, cropX: 20, cropY: 70, delay: 0.40, driftY: 3 },
  { id: 9,  tx: -170, ty:  180, rotStart: -25, rotEnd:  40, scale: 0.55, mirror: true,  cropX: 15, cropY: 60, delay: 0.45, driftY: 5 },
  // left side
  { id: 10, tx: -220, ty:   80, rotStart:  30, rotEnd: -25, scale: 0.62, mirror: false, cropX: 10, cropY: 45, delay: 0.50, driftY: 4 },
  { id: 11, tx: -210, ty:  -30, rotStart: -20, rotEnd:  35, scale: 0.7,  mirror: true,  cropX: 10, cropY: 30, delay: 0.55, driftY: 3 },
  // top-left (hibiscus leaves)
  { id: 12, tx: -150, ty: -160, rotStart:  40, rotEnd: -15, scale: 0.58, mirror: false, cropX: 15, cropY: 15, delay: 0.60, driftY: 4 },
  { id: 13, tx:  -60, ty: -210, rotStart: -30, rotEnd:  20, scale: 0.65, mirror: true,  cropX: 25, cropY: 10, delay: 0.65, driftY: 5 },
  // extra far-out accents
  { id: 14, tx:  280, ty: -100, rotStart:  15, rotEnd: -40, scale: 0.45, mirror: false, cropX: 60, cropY: 15, delay: 0.70, driftY: 3 },
  { id: 15, tx: -260, ty: -100, rotStart: -40, rotEnd:  20, scale: 0.45, mirror: true,  cropX: 20, cropY: 15, delay: 0.75, driftY: 4 },
]

interface HeroLogoBurstProps {
  children: React.ReactNode
}

export function HeroLogoBurst({ children }: HeroLogoBurstProps) {
  const prefersReducedMotion = useReducedMotion()
  const SPRITE_SIZE = 160 // px — base size of each sprite crop window

  return (
    <div className="relative" style={{ width: 360, height: 360 }}>
      {/* Layer 1 — burst sprites, behind emblem */}
      <div
        className="pointer-events-none absolute inset-0 overflow-visible"
        aria-hidden="true"
        style={{ zIndex: 1 }}
      >
        {SPRITES.map((s) => {
          const finalOpacity = Math.abs(s.ty) > 180 || Math.abs(s.tx) > 180 ? 0.38 : 0.78

          return (
            <motion.div
              key={s.id}
              className="absolute overflow-hidden"
              style={{
                width: SPRITE_SIZE,
                height: SPRITE_SIZE,
                top: '50%',
                left: '50%',
                marginTop: -SPRITE_SIZE / 2,
                marginLeft: -SPRITE_SIZE / 2,
                borderRadius: '50%',
              }}
              initial={
                prefersReducedMotion
                  ? {
                      x: s.tx,
                      y: s.ty,
                      scale: s.scale * (s.mirror ? -1 : 1),
                      opacity: finalOpacity,
                      rotate: s.rotEnd,
                    }
                  : { x: 0, y: 0, scale: 0.1, opacity: 0, rotate: s.rotStart }
              }
              animate={{
                x: s.tx,
                y: s.ty,
                scale: s.scale * (s.mirror ? -1 : 1),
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
                style={{ width: '100%', height: '100%' }}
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
                  src="/media/logo-raster.png"
                  alt=""
                  fill
                  className="object-cover"
                  style={{
                    objectPosition: `${s.cropX}% ${s.cropY}%`,
                    mixBlendMode: 'multiply',
                  }}
                  sizes="160px"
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
