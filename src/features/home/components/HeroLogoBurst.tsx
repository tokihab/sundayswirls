'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { SPRITES } from '@/shared/constants/assets'

/**
 * HeroLogoBurst — Botanical Bloom
 * ─────────────────────────────────
 * 16 elongated petal sprites (6 unique shapes × 2–3 each) arranged in three
 * concentric rings, all originating from the center and expanding outward via
 * clockwise curved orbital trajectories.
 *
 * Animation design:
 *   • All petals start at center simultaneously (tiny stagger 0–0.17 s).
 *   • Each travels a clockwise arc: a mid-point offset perpendicular to the
 *     radial direction gives the curved path.
 *   • Every petal spins +90° clockwise as it unfurls.
 *   • Total entrance: 2.83 s. After that, gentle ambient drift loops.
 *
 * Layers:
 *   z-1 (pointer-events:none): all burst sprites, behind logo
 *   z-2: central logo (children prop)
 */

interface BurstSprite {
  id: number
  src: string
  tx: number       // final x offset from center (px)
  ty: number       // final y offset from center (px, +ve = down)
  rotStart: number // initial rotation (degrees)
  rotEnd: number   // final rotation (degrees)
  scale: number
  mirror: boolean
  delay: number    // entrance delay (seconds)
  driftY: number   // ambient oscillation amplitude (px)
  curveAmount: number  // clockwise perpendicular offset magnitude (px)
  finalOpacity: number
}

const { petal1: P1, petal2: P2, petal3: P3, petal4: P4, petal5: P5, petal6: P6 } = SPRITES

/**
 * Fixed table — no Math.random() to prevent SSR/client hydration mismatches.
 *
 * Angle convention: screen-space (0°=right, 90°=down, 180°=left, 270°=up).
 * Conversion: tx = R·cos(θ°), ty = R·sin(θ°)
 *
 * Ring layout:
 *   Inner  (R≈165, 60° intervals, scale 0.95): ids 0–5
 *   Middle (R≈215, 30° offset,    scale 0.70): ids 6–11
 *   Outer  (R≈265, wide spacing,  scale 0.47): ids 12–15
 */
const BURST_ITEMS: BurstSprite[] = [
  // ── Inner ring: 6 petals at 0°, 60°, 120°, 180°, 240°, 300° ────────────
  { id:  0, src: P1, tx:  165, ty:    0, rotStart:  -80, rotEnd:   10, scale: 0.95, mirror: false, delay: 0.00, driftY: 4, curveAmount: 65, finalOpacity: 0.90 },
  { id:  1, src: P2, tx:   83, ty:  143, rotStart:  -20, rotEnd:   70, scale: 0.93, mirror: false, delay: 0.03, driftY: 3, curveAmount: 62, finalOpacity: 0.88 },
  { id:  2, src: P3, tx:  -83, ty:  143, rotStart:   40, rotEnd:  130, scale: 0.95, mirror: false, delay: 0.06, driftY: 5, curveAmount: 62, finalOpacity: 0.90 },
  { id:  3, src: P4, tx: -165, ty:    0, rotStart:  100, rotEnd:  190, scale: 0.93, mirror: false, delay: 0.09, driftY: 3, curveAmount: 65, finalOpacity: 0.88 },
  { id:  4, src: P5, tx:  -83, ty: -143, rotStart:  160, rotEnd:  250, scale: 0.95, mirror: false, delay: 0.12, driftY: 4, curveAmount: 62, finalOpacity: 0.90 },
  { id:  5, src: P6, tx:   83, ty: -143, rotStart:  220, rotEnd:  310, scale: 0.93, mirror: false, delay: 0.09, driftY: 3, curveAmount: 62, finalOpacity: 0.88 },
  // ── Middle ring: 6 petals at 30°, 90°, 150°, 210°, 270°, 330° ──────────
  { id:  6, src: P2, tx:  186, ty:  107, rotStart:  -50, rotEnd:   40, scale: 0.70, mirror: true,  delay: 0.04, driftY: 5, curveAmount: 72, finalOpacity: 0.76 },
  { id:  7, src: P4, tx:    0, ty:  215, rotStart:   10, rotEnd:  100, scale: 0.68, mirror: false, delay: 0.07, driftY: 4, curveAmount: 75, finalOpacity: 0.72 },
  { id:  8, src: P6, tx: -186, ty:  107, rotStart:   70, rotEnd:  160, scale: 0.72, mirror: true,  delay: 0.10, driftY: 3, curveAmount: 72, finalOpacity: 0.76 },
  { id:  9, src: P1, tx: -186, ty: -107, rotStart:  130, rotEnd:  220, scale: 0.70, mirror: false, delay: 0.13, driftY: 5, curveAmount: 72, finalOpacity: 0.72 },
  { id: 10, src: P3, tx:    0, ty: -215, rotStart:  190, rotEnd:  280, scale: 0.68, mirror: true,  delay: 0.05, driftY: 4, curveAmount: 75, finalOpacity: 0.76 },
  { id: 11, src: P5, tx:  186, ty: -107, rotStart:  250, rotEnd:  340, scale: 0.72, mirror: false, delay: 0.08, driftY: 3, curveAmount: 72, finalOpacity: 0.72 },
  // ── Outer accents: 4 petals at 15°, 105°, 195°, 285° — R=200 to stay clear of navbar ──
  { id: 12, src: P3, tx:  193, ty:   52, rotStart:  -65, rotEnd:   25, scale: 0.47, mirror: false, delay: 0.15, driftY: 5, curveAmount: 75, finalOpacity: 0.50 },
  { id: 13, src: P6, tx:  -52, ty:  193, rotStart:   25, rotEnd:  115, scale: 0.46, mirror: true,  delay: 0.17, driftY: 4, curveAmount: 73, finalOpacity: 0.48 },
  { id: 14, src: P1, tx: -193, ty:  -52, rotStart:  115, rotEnd:  205, scale: 0.47, mirror: false, delay: 0.16, driftY: 3, curveAmount: 75, finalOpacity: 0.50 },
  { id: 15, src: P4, tx:   52, ty: -193, rotStart:  205, rotEnd:  295, scale: 0.46, mirror: true,  delay: 0.18, driftY: 5, curveAmount: 73, finalOpacity: 0.48 },
]

/**
 * Returns the mid-point of a clockwise-curved arc.
 *
 * The clockwise perpendicular of direction (tx, ty) is (ty, -tx) normalised.
 * Offsetting the halfway point along that perpendicular makes all petals sweep
 * in the same orbital direction as they expand outward from center.
 *
 * Using 0.45 (not 0.5) places the arc peak before halfway — more dynamic bloom.
 */
function getCurvedMid(tx: number, ty: number, curveAmount: number) {
  const R = Math.sqrt(tx * tx + ty * ty)
  if (R === 0) return { midX: 0, midY: 0 }
  return {
    midX: tx * 0.45 + (ty / R) * curveAmount,
    midY: ty * 0.45 - (tx / R) * curveAmount,
  }
}

interface HeroLogoBurstProps {
  children: React.ReactNode
}

export function HeroLogoBurst({ children }: HeroLogoBurstProps) {
  const prefersReducedMotion = useReducedMotion()
  const SPRITE_SIZE = 160

  return (
    <div className="relative" style={{ width: 360, height: 360 }}>
      {/* Layer 1 — burst sprites, behind emblem */}
      <div
        className="pointer-events-none absolute inset-0 overflow-visible"
        aria-hidden="true"
        style={{ zIndex: 1 }}
      >
        {BURST_ITEMS.map((s) => {
          const mirrorX = s.mirror ? -1 : 1
          const { midX, midY } = getCurvedMid(s.tx, s.ty, s.curveAmount)

          const finalState = {
            x: s.tx,
            y: s.ty,
            scaleX: s.scale * mirrorX,
            scaleY: s.scale,
            opacity: s.finalOpacity,
            rotate: s.rotEnd,
          }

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
                  ? finalState
                  : {
                      x: 0,
                      y: 0,
                      scaleX: 0,
                      scaleY: 0,
                      opacity: 0,
                      rotate: s.rotStart,
                    }
              }
              animate={
                prefersReducedMotion
                  ? finalState
                  : {
                      // Three-keyframe clockwise arc:
                      //   origin → curved mid-point → final position
                      x: [0, midX, s.tx],
                      y: [0, midY, s.ty],
                      // Slight scale overshoot for organic "pop"
                      scaleX: [0, s.scale * mirrorX * 1.08, s.scale * mirrorX],
                      scaleY: [0, s.scale * 1.08, s.scale],
                      opacity: [0, s.finalOpacity, s.finalOpacity],
                      rotate: [s.rotStart, s.rotStart + (s.rotEnd - s.rotStart) * 0.6, s.rotEnd],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 2.83,
                      delay: s.delay,
                      ease: [0.16, 1, 0.3, 1],
                      times: [0, 0.5, 1],
                    }
              }
            >
              {/* Ambient drift — gentle vertical oscillation after entrance */}
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, s.driftY, 0, -s.driftY, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 6 + (s.id % 4),
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: s.delay + 2.83,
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
