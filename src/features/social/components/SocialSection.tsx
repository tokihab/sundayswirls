import Image from 'next/image'
import { Instagram } from 'lucide-react'

const STICKERS = [
  { src: '/media/sticker-0.png',  size: 100, className: 'top-0 left-[8%] -rotate-12' },
  { src: '/media/sticker-2.png',  size: 80,  className: 'top-[5%] right-[10%] rotate-[15deg]' },
  { src: '/media/sticker-4.png',  size: 70,  className: 'top-1/2 left-[2%] -translate-y-1/2 -rotate-[8deg]' },
  { src: '/media/sticker-7.png',  size: 90,  className: 'top-[40%] right-[3%] rotate-[10deg]' },
  { src: '/media/sticker-9.png',  size: 85,  className: 'bottom-0 left-[12%] rotate-[20deg]' },
  { src: '/media/sticker-11.png', size: 75,  className: 'bottom-[5%] right-[15%] -rotate-[15deg]' },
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

        {/* Sticker-scattered CTA area */}
        <div className="relative mx-auto mt-10 max-w-2xl py-20">
          {/* Decorative stickers */}
          {STICKERS.map((sticker) => (
            <Image
              key={sticker.src}
              src={sticker.src}
              alt=""
              width={sticker.size}
              height={sticker.size}
              className={`absolute pointer-events-none select-none ${sticker.className}`}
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
