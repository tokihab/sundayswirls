import { VideoBackground } from '@/shared/components/ui/VideoBackground'
import Image from 'next/image'
import { MEDIA } from '@/shared/constants/assets'

/**
 * Brand story section.
 *
 * Layout:
 *  1. VideoBackground band (~40 vh) — heading only, keeps brand warmth.
 *  2. Solid paper (#FFF3D0) zone below — founder biography text, fully legible.
 *
 * BrandStory is a server component; VideoBackground handles its own client state.
 */
export function BrandStory() {
  return (
    <section id="story">
      {/* ── Video heading band ───────────────────────────────────────────── */}
      <VideoBackground
        src={MEDIA.videoOrder}
        className="h-[40vh] min-h-[260px]"
        overlayClassName="bg-gradient-to-b from-cocoa/70 to-cocoa/50"
      >
        <div className="px-4 text-center">
          <span className="font-accent text-2xl font-bold text-cream">
            Meet the Founder
          </span>
          <h2 className="mt-3 font-display text-display-lg font-bold text-cream">
            Behind Every Swirl, There&apos;s a Story
          </h2>
        </div>
      </VideoBackground>

      {/* ── Founder biography — solid background for readability ─────────── */}
      <div className="relative bg-paper pt-6 pb-section-md lg:pt-8 lg:pb-section-lg overflow-hidden">
        {/* Decorative stickers */}
        <Image src={MEDIA.sticker0} alt="" width={153} height={153} className="pointer-events-none absolute -right-4 top-16 rotate-[10deg] opacity-40 hidden lg:block" aria-hidden="true" />
        <Image src={MEDIA.sticker11} alt="" width={120} height={120} className="pointer-events-none absolute left-8 bottom-24 rotate-[-8deg] opacity-40 hidden lg:block" aria-hidden="true" />
        <div className="section-narrow">
          {/* Decorative swirl divider */}
          <svg
            viewBox="0 0 200 20"
            className="mx-auto mb-4 w-32 opacity-30"
            aria-hidden="true"
          >
            <path
              d="M10 10 Q 50 2 100 10 T 190 10"
              fill="none"
              stroke="#E8724A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="mx-auto max-w-2xl space-y-5 text-body-lg leading-relaxed text-cocoa-soft">
            <p>Hi! I&apos;m the founder and baker behind Sunday Swirls.</p>
            <p>
              Originally from a place that is across where I live, and currently studying
              in the Netherlands, I&apos;ve always been drawn to creativity and the idea of
              turning something simple into something meaningful.
            </p>
            <p>
              Living away from home has taught me to appreciate the little things in life —
              the warmth of comfort and familiar flavours, and the happiness that comes from
              sharing food with others.
            </p>
            <p>
              Sunday Swirls was born from a desire to recreate that feeling. What started in
              my own kitchen became a little dream of building something that reflects who I
              am, what I love, and what I want to share with the people around me.
            </p>
            <p>
              As a student and young entrepreneur, Sunday Swirls is more than a small
              business to me. It is a creative outlet, a journey of personal growth, and a
              reminder that beautiful things can grow from humble beginnings.
            </p>
            <p>
              From preparing the dough to designing the packaging, every little detail
              carries a piece of my personality, creativity and care.
            </p>
            <p className="font-semibold text-cocoa">
              My dream is to create a brand that feels like home, wherever you come from.
            </p>
          </div>

          <div className="mt-10 text-center">
            <p className="font-brand text-3xl text-teal">With love,</p>
            <p className="mt-2 font-display text-display-sm font-bold text-cocoa">
              Founder of Sunday Swirls
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
