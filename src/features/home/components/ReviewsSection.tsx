import { Star } from 'lucide-react'
import Image from 'next/image'
import { MEDIA } from '@/shared/constants/assets'

/**
 * ⚠️ PLACEHOLDER TESTIMONIALS
 * These are placeholder reviews for layout and design purposes.
 * Replace with real customer testimonials once collected.
 */
const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'The cinnamon rolls were absolutely divine! Soft, gooey, and the cream cheese frosting was perfect. Best I\u2019ve had in Enschede!',
    name: 'Student Name',
    stars: 5,
    rotation: '-rotate-2',
  },
  {
    id: 2,
    quote:
      'I ordered the Sweet Celebration Pack for my birthday and everyone loved picking their favourites. The Biscoff rolls are unreal!',
    name: 'Student Name',
    stars: 5,
    rotation: 'rotate-0',
  },
  {
    id: 3,
    quote:
      'Super convenient campus delivery and the rolls arrived still warm. Sunday Swirls has become our Sunday tradition!',
    name: 'Student Name',
    stars: 5,
    rotation: 'rotate-2',
  },
] as const

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center justify-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-coral text-coral"
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative bg-[#E8E0F0] py-section-md lg:py-section-lg overflow-hidden">
      {/* Decorative stickers */}
      <Image src={MEDIA.sticker8} alt="" width={138} height={138} className="pointer-events-none absolute -left-4 top-12 rotate-[-12deg] opacity-50" aria-hidden="true" />
      <Image src={MEDIA.sticker9} alt="" width={120} height={120} className="pointer-events-none absolute right-8 top-20 rotate-[8deg] opacity-50" aria-hidden="true" />
      <Image src={MEDIA.sticker10} alt="" width={104} height={104} className="pointer-events-none absolute bottom-16 left-12 rotate-[15deg] opacity-40" aria-hidden="true" />
      <div className="section-wrap">
        {/* Header */}
        <div className="mb-10 text-center lg:mb-14">
          <h2 className="font-display text-display-lg font-bold text-cocoa">
            Sweet Words from Happy Customers
          </h2>
        </div>

        {/* Testimonial cards — stacked on mobile, 3-col on md+ */}
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className={`${t.rotation} rounded-2xl bg-white/90 px-6 py-8 shadow-card backdrop-blur-sm transition-shadow duration-300 hover:shadow-card-hover`}
            >
              {/* Decorative opening quote */}
              <span
                className="block select-none font-brand text-6xl leading-none text-teal/20"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              {/* Testimonial text — placeholder */}
              <p className="mt-1 font-body text-body-md italic text-cocoa">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Reviewer name — placeholder */}
              <p className="mt-4 font-brand text-lg text-cocoa-soft">
                &mdash; {t.name}
              </p>

              {/* Star rating */}
              <div className="mt-2">
                <StarRating count={t.stars} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
