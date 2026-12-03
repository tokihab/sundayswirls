'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { SPRITES } from '@/shared/constants/assets'

/**
 * HeroLogoBurst — Botanical Bloom Animation
 * ───────────────────────────────────────────
 * 12 sprites arranged in two rings:
 *   Inner ring  — 6 new elongated petal sprites (sprites 1–6) at 60° intervals, R≈180px
 *   Outer ring  — 6 botanical sprites (old) at 30° offsets, R≈190–200px
 * + 4 far-out accent sprites.
 *
 * Animation:
 *   • All petals originate from the exact center behind the logo.
 *   • Simultaneous unfolding with tiny staggered delays (0–0.17s).
 *   • Curved orbital trajectories: each petal follows a clockwise arc via
 *     a mid-point computed as the clockwise perpendicular of the radial vector.
 *   • Consistent clockwise rotational direction across all layers.
 *   • Total entrance duration: 2.83 s.
 *   • After entrance: gentle ambient drift (infinite loop).
 *
 * Layers:
 *   z-1 (pointer-events:none): all burst sprites, behind logo
 *   z-2: central logo (children prop)
 */

interface BurstSprite {
  id: number
  src: string
  /** Final x offset from center in px (desktop). */
  tx: number
  /** Final y offset from center in px (positive = down). */
  ty: number
  /** Initial self-rotation in degrees. */
  rotStart: number
  /** Final self-rotation in degrees. */
  rotEnd: number
  scale: number
  mirror: boolean
  /** Small entrance delay in seconds for staggered feel. */
  delay: number
  /** Amplitude for ambient drift oscillation in px. */
  driftY: number
  /** Perpendicular curve offset magnitude in px (clockwise). */
  curveAmount: number
  /** Final opacity [0–1]. */
  finalOpacity: number
}

// New elongated petal sprites
const P1 = SPRITES.petal1
const P2 = SPRITES.petal2
const P3 = SPRITES.petal3
const P4 = SPRITES.petal4
const P5 = SPRITES.petal5
const P6 = SPRITES.petal6

// Fixed table — 16 sprites (no Math.random() to prevent SSR mismatches)
// Angles are screen-space: 0°=right, 90°=down, 180°=left, 270°=up
const BURST_ITEMS: BurstSprite[] = [
  // ── Primary petal bloom (new sprites, 6 at 60° clockwise intervals, R≈180) ─
  { id:  0, src: P1,                    tx:  180, ty:    0, rotStart:  -80, rotEnd:    0, scale: 0.90, mirror: false, delay: 0.00, driftY: 4, curveAmount: 65, finalOpacity: 0.88 },
  { id:  1, src: P2,                    tx:   90, ty:  156, rotStart:  -20, rotEnd:   60, scale: 0.86, mirror: false, delay: 0.03, driftY: 3, curveAmount: 60, finalOpacity: 0.86 },
  { id:  2, src: P3,                    tx:  -90, ty:  156, rotStart:   40, rotEnd:  120, scale: 0.88, mirror: false, delay: 0.06, driftY: 5, curveAmount: 60, finalOpacity: 0.88 },
  { id:  3, src: P4,                    tx: -180, ty:    0, rotStart:  100, rotEnd:  180, scale: 0.90, mirror: false, delay: 0.09, driftY: 3, curveAmount: 65, finalOpacity: 0.86 },
  { id:  4, src: P5,                    tx:  -90, ty: -156, rotStart:  160, rotEnd:  240, scale: 0.86, mirror: false, delay: 0.12, driftY: 4, curveAmount: 60, finalOpacity: 0.88 },
  { id:  5, src: P6,                    tx:   90, ty: -156, rotStart:  220, rotEnd:  300, scale: 0.88, mirror: false, delay: 0.09, driftY: 3, curveAmount: 60, finalOpacity: 0.86 },
  // ── Secondary botanical ring (old sprites at 30° offsets, R≈190–200) ────────
  { id:  6, src: SPRITES.hibiscus,      tx:  169, ty:   97, rotStart:  -15, rotEnd:   30, scale: 0.60, mirror: false, delay: 0.02, driftY: 5, curveAmount: 55, finalOpacity: 0.72 },
  { id:  7, src: SPRITES.passionflower, tx:    0, ty:  195, rotStart:   45, rotEnd:   90, scale: 0.56, mirror: true,  delay: 0.05, driftY: 4, curveAmount: 60, finalOpacity: 0.68 },
  { id:  8, src: SPRITES.cinnamon,      tx: -169, ty:   97, rotStart:  105, rotEnd:  150, scale: 0.62, mirror: false, delay: 0.08, driftY: 3, curveAmount: 55, finalOpacity: 0.72 },
  { id:  9, src: SPRITES.coconut,       tx: -165, ty:  -95, rotStart:  165, rotEnd:  210, scale: 0.58, mirror: true,  delay: 0.11, driftY: 5, curveAmount: 55, finalOpacity: 0.68 },
  { id: 10, src: SPRITES.nutmeg,        tx:    0, ty: -200, rotStart:  225, rotEnd:  270, scale: 0.60, mirror: false, delay: 0.04, driftY: 4, curveAmount: 60, finalOpacity: 0.72 },
  { id: 11, src: SPRITES.leaves,        tx:  165, ty:  -95, rotStart:  285, rotEnd:  330, scale: 0.62, mirror: true,  delay: 0.07, driftY: 3, curveAmount: 55, finalOpacity: 0.68 },
  // ── Far accent layer ─────────────────────────────────────────────────────────
  { id: 12, src: SPRITES.hibiscus,      tx:  260, ty:  -70, rotStart:   20, rotEnd:  -20, scale: 0.44, mirror: false, delay: 0.14, driftY: 5, curveAmount: 70, finalOpacity: 0.42 },
  { id: 13, src: SPRITES.passionflower, tx: -255, ty:  -75, rotStart:  -35, rotEnd:   25, scale: 0.42, mirror: true,  delay: 0.16, driftY: 4, curveAmount: 65, finalOpacity: 0.38 },
  { id: 14, src: P1,                    tx:  235, ty:  125, rotStart:   65, rotEnd:   25, scale: 0.46, mirror: true,  delay: 0.15, driftY: 3, curveAmount: 65, finalOpacity: 0.44 },
  { id: 15, src: P4,                    tx: -215, ty:  135, rotStart:  115, rotEnd:  155, scale: 0.43, mirror: false, delay: 0.17, driftY: 5, curveAmount: 60, finalOpacity: 0.40 },
]

/**
 * Returns the mid-point for a clockwise-curved arc.
 *
 * The clockwise perpendicular of a direction vector (tx, ty) is (ty, -tx) normalised.
 * We offset the halfway point along that perpendicular by `curveAmount` pixels,
 * so all petals sweep in the same orbital direction as they expand outward.
 */
function getCurvedMid(tx: number, ty: number, curveAmount: number) {
  const R = Math.sqrt(tx * tx + ty * ty)
  if (R === 0) return { midX: 0, midY: 0 }
  return {
    // 0.45 (not 0.5) makes the arc peak before the halfway mark — more dynamic bloom
    midX: tx * 0.45 + (ty / R) * curveAmount,
    midY: ty * 0.45 - (tx / R) * curveAmount,
  }
}

interface HeroLogoBurstProps {
  children: React.ReactNode
}

export function HeroLogoBurst({ children }: HeroLogoBurstProps) {
  const prefersReducedMotion = useReducedMotion()
  const SPRITE_SIZE = 160 // px — base render size for each sprite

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

          // Final state (also used for reduced-motion direct placement)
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
                  ? finalState // already there — no movement
                  : {
                      // Three-keyframe curved arc:
                      //   [origin] → [clockwise mid] → [final position]
                      x: [0, midX, s.tx],
                      y: [0, midY, s.ty],
                      // Slight overshoot on scale for organic "pop" feel
                      scaleX: [0, s.scale * mirrorX * 1.08, s.scale * mirrorX],
                      scaleY: [0, s.scale * 1.08, s.scale],
                      // Fade in quickly, hold opacity
                      opacity: [0, s.finalOpacity, s.finalOpacity],
                      // Rotation follows clockwise arc (rotStart → midRot → rotEnd)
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
              {/* Ambient drift after entrance — gentle vertical oscillation */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? {}
                    : { y: [0, s.driftY, 0, -s.driftY, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 6 + (s.id % 4),
                        repeat: Infinity,
                        ease: 'easeInOut',
                        // Start drift only after the entrance animation completes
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
