'use client'

import { useEffect, useRef } from 'react'

export interface VideoBackgroundProps {
  /** Path to the .mp4 source file. A .webm sibling is inferred automatically. */
  src: string
  /** Poster image shown before the video loads (and always if reduced-motion is active). */
  poster?: string
  /** Tailwind gradient classes for the text-legibility overlay. */
  overlayClassName?: string
  /** Content rendered above the overlay, centred inside the band. */
  children?: React.ReactNode
  /** Height + any other wrapper classes — e.g. "h-[40vh] min-h-[260px]". */
  className?: string
}

/**
 * Looping, muted video band with:
 *  - IntersectionObserver play/pause (conserves resources off-screen)
 *  - prefers-reduced-motion + navigator.connection.saveData guard (shows poster only)
 *  - Gradient overlay + children slot for heading text
 *  - WebM source inferred from the mp4 path (will 404 gracefully until transcoded)
 */
export function VideoBackground({
  src,
  poster,
  overlayClassName = 'bg-gradient-to-b from-cocoa/60 to-cocoa/40',
  children,
  className = '',
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Derive WebM sibling path — same filename, different extension.
  const webmSrc = src.replace(/\.mp4$/i, '.webm')

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Guard 1: user has opted for reduced motion.
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Guard 2: data-saver mode (Network Information API — not in TS stdlib).
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData === true

    if (prefersReduced || saveData) {
      // Keep video paused at first frame; poster is already visible.
      return
    }

    // Play only while the band is in the viewport to avoid background drain.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Autoplay blocked by browser policy — silent failure is fine here
              // because the poster is still displayed.
            })
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.1 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Decorative background — intentionally hidden from assistive tech. */}
      <video
        ref={videoRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
      >
        {/* WebM first (smaller); MP4 as universal fallback. */}
        <source src={webmSrc} type="video/webm" />
        <source src={src} type="video/mp4" />
      </video>

      {/* Gradient overlay — improves text contrast over busy footage. */}
      <div className={`absolute inset-0 ${overlayClassName}`} aria-hidden="true" />

      {/* Text / content slot — rendered above the overlay. */}
      {children != null && (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          {children}
        </div>
      )}
    </div>
  )
}
