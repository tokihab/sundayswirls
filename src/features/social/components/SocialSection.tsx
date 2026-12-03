import Image from 'next/image'
import { Instagram } from 'lucide-react'

// 3 stickers on each side, spread apart vertically so none overlap.
// top-/bottom-negative percentages push stickers outside the container's
// padding zone, giving them more room to breathe.
const STICKERS = [
  // Left column — widely spaced top / middle / bottom
  { src: '/media/sticker-0.png',  size: 165, className: 'top-[-22%] left-[1%]  -rotate-[14deg]' },
  { src: '/media/sticker-4.png',  size: 115, className: 'top-1/2 left-[-4%] -translate-y-1/2 -rotate-[8deg]' },
  { src: '/media/sticker-9.png',  size: 143, className: 'bottom-[-22%] left-[16%] rotate-[18deg]' },
  // Right column — widely spaced top / middle / bottom
  { src: '/media/sticker-2.png',  size: 138, className: 'top-[-20%] right-[3%]  rotate-[13deg]' },
  { src: '/media/sticker-7.png',  size: 150, className: 'top-1/2 right-[-3%] -translate-y-1/2 rotate-[8deg]' },
  { src: '/media/sticker-11.png', size: 128, className: 'bottom-[-20%] right-[18%] -rotate-[14deg]' },
]

export function SocialSection() {
  return (
    <section id="social" className="overflow-hidden bg-paper py-[var(--section-pad-y)]">
      <div className="section-wrap text-center">
        <h2 className="font-display text-display-lg font-bold text-cocoa">
          Follow the Swirl
        </h2>
        <p className="mt-2 font-accent text-2xl text-teal">
          @sundayswirls.enschede
        </p>

        {/* Sticker-scattered CTA area — py-32 gives enough vertical room */}
        <div className="relative mx-auto mt-10 max-w-2xl py-32">
            {/* Sticker images — hidden on mobile to avoid covering the handle text */}
          {STICKERS.map((sticker) => (
            <Image
              key={sticker.src}
              src={sticker.src}
              alt=""
              width={sticker.size}
              height={sticker.size}
              className={`absolute pointer-events-none select-none hidden sm:block ${sticker.className}`}
              aria-hidden="true"
            />
          ))}

          {/* Instagram CTA — centred and prominent */}
          <a
            href="https://www.instagram.com/sundayswirls.enschede/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-2 rounded-pill bg-teal px-7 py-3.5 font-display text-body-md font-semibold text-white shadow-float transition-colors hover:bg-teal-light"
          >
            <Instagram className="h-5 w-5" />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
