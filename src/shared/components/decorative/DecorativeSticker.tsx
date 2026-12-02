'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

interface DecorativeStickerProps {
  src: string
  size?: number
  rotation?: number
  className?: string
}

export function DecorativeSticker({
  src,
  size = 80,
  rotation = 0,
  className,
}: DecorativeStickerProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{
        display: 'inline-block',
        pointerEvents: 'none',
        width: size,
        height: size,
      }}
      // Establishes the resting rotation so whileHover keyframes start/end here
      initial={{ rotate: rotation }}
      animate={{ rotate: rotation }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              rotate: [rotation, rotation + 5, rotation - 3, rotation],
              transition: { duration: 0.4 },
            }
      }
    >
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </motion.div>
  )
}
