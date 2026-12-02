import Image from 'next/image'
import { Instagram } from 'lucide-react'

const images = [
  { src: '/images/products/original-rolls.jpeg', alt: 'Classic cinnamon rolls fresh from the oven' },
  { src: '/images/products/chocolate-rolls.jpeg', alt: 'Chocolate cinnamon rolls drizzled with ganache' },
  { src: '/images/products/original-plate.jpeg', alt: 'Cinnamon roll served on a plate' },
  { src: '/images/products/original-pan.jpeg', alt: 'Pan of freshly baked cinnamon rolls' },
] as const

const hoverRotations = [
  'hover:-rotate-2',
  'hover:rotate-2',
  'hover:rotate-3',
  'hover:-rotate-3',
] as const

export function SocialSection() {
  return (
    <section id="social" className="bg-paper py-[var(--section-pad-y)]">
      <div className="section-wrap text-center">
        <h2 className="font-display text-display-lg font-bold text-cocoa">
          Follow the Swirl
        </h2>
        <p className="mt-2 font-accent text-2xl text-teal">
          @sundayswirls.enschede
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`group relative aspect-square overflow-hidden rounded-card shadow-card transition-all duration-300 ease-spring hover:shadow-card-hover ${hoverRotations[i]}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 ease-spring group-hover:scale-105"
                sizes="(max-width: 768px) 45vw, 22vw"
              />
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="https://www.instagram.com/sundayswirls.enschede/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-pill bg-teal px-7 py-3.5 font-display text-body-md font-semibold text-white transition-colors hover:bg-teal-light"
          >
            <Instagram className="h-5 w-5" />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
