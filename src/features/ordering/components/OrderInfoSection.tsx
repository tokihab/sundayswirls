import Image from 'next/image'
import {
  Leaf,
  Heart,
  Truck,
  MessageCircle,
  ExternalLink,
  CreditCard,
  Clock,
  MapPin,
  Info,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  LEAD_TIME_HOURS,
  HOMEMADE_URL,
  WHATSAPP_NUMBER,
  ADDRESS,
} from '@/shared/constants/business'
import { MEDIA } from '@/shared/constants/assets'
import { VideoBackground } from '@/shared/components/ui/VideoBackground'
import { OrderFaq } from './OrderFaq'

// ─── Sticker badge data ────────────────────────────────────────────────────

const BADGES: { icon: LucideIcon; label: string }[] = [
  { icon: Leaf,  label: 'Fresh Daily' },
  { icon: Heart, label: 'Handmade' },
  { icon: Truck, label: 'Campus Delivery' },
]

function StickerBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="flex h-20 w-20 items-center justify-center bg-paper sm:h-24 sm:w-24"
        style={{
          clipPath:
            'polygon(50% 0%,61% 11%,75% 5%,79% 20%,95% 25%,89% 39%,100% 50%,89% 61%,95% 75%,79% 80%,75% 95%,61% 89%,50% 100%,39% 89%,25% 95%,20% 80%,5% 75%,11% 61%,0% 50%,11% 39%,5% 25%,20% 20%,25% 5%,39% 11%)',
        }}
      >
        <Icon className="h-8 w-8 text-cocoa sm:h-9 sm:w-9" strokeWidth={1.5} />
      </div>
      <span className="font-display text-label font-bold uppercase tracking-wide text-cocoa">
        {label}
      </span>
    </div>
  )
}

// ─── Option A steps ────────────────────────────────────────────────────────

const OPTION_A_STEPS = [
  'Browse the menu and combos',
  'Add your items to the cart',
  'Review your cart',
  'Send your order via WhatsApp',
  'Pick a delivery date with the baker',
  'Receive your confirmation',
] as const

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`

// ─── Main component ────────────────────────────────────────────────────────

/**
 * "How to Order" section.
 *
 * Layout:
 *  1. VideoBackground heading band (~35 vh)
 *  2. Sticker badges row
 *  3. Two-track ordering cards (Option A: WhatsApp, Option B: Homemade)
 *  4. Shared delivery details (pre-order window, area, allergen note)
 *  5. Card-payment teaser note
 *  6. FAQ accordion (client component)
 *  7. Business address
 *
 * This is a server component; OrderFaq handles its own client state.
 */
export function OrderInfoSection() {
  return (
    <section id="ordering">
      {/* ── Video heading band ─────────────────────────────────────────── */}
      <VideoBackground
        src={MEDIA.videoStory}
        className="h-[35vh] min-h-[220px]"
      >
        <div className="px-4 text-center">
          <h2 className="font-display text-display-xl font-bold text-cream">
            How to Order
          </h2>
        </div>
      </VideoBackground>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <div className="bg-cream py-[var(--section-pad-y)]">
        <div className="section-wrap">

          {/* Sticker badges */}
          <div className="flex flex-wrap items-start justify-center gap-8 sm:gap-12">
            {BADGES.map(({ icon, label }) => (
              <StickerBadge key={label} icon={icon} label={label} />
            ))}
          </div>

          {/* Two-track ordering cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* ── Option A: WhatsApp ──────────────────────────────────── */}
            <div className="rounded-card border border-cocoa/10 bg-white p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <MessageCircle
                  className="h-6 w-6 shrink-0 text-teal"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-display text-display-sm font-bold text-cocoa">
                  Option A — Order via WhatsApp
                </h3>
              </div>

              <ol className="space-y-2.5">
                {OPTION_A_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper font-display text-label font-bold text-cocoa">
                      {i + 1}
                    </span>
                    <span className="text-body-md text-cocoa-soft">{step}</span>
                  </li>
                ))}
              </ol>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-pill bg-teal px-6 py-3 font-display text-label font-bold uppercase tracking-wide text-cream transition-colors hover:bg-teal-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order via WhatsApp
              </a>
            </div>

            {/* ── Option B: Homemade ──────────────────────────────────── */}
            <div className="rounded-card border border-cocoa/10 bg-white p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <ExternalLink
                  className="h-6 w-6 shrink-0 text-coral"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-display text-display-sm font-bold text-cocoa">
                  Option B — Order on Homemade
                </h3>
              </div>

              <p className="text-body-md text-cocoa-soft">
                Homemade is a third-party food ordering platform. Payment and
                delivery are handled entirely by Homemade — you do not need to
                contact us separately.
              </p>

              <a
                href={HOMEMADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-pill bg-coral px-6 py-3 font-display text-label font-bold uppercase tracking-wide text-cream transition-colors hover:bg-coral-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
              >
                Order on Homemade
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-4 text-body-sm text-cocoa/60">
                Note: items in your Sunday Swirls cart do not carry over to
                Homemade — please add your items again on their platform.
              </p>

              {/* TODO: add delivery fee details once confirmed. */}
              <p className="mt-2 text-body-sm text-cocoa/40 italic">
                Delivery fees: details coming soon.
              </p>
            </div>

            {/* ── Option C: Pay with Link ──────────────────────────── */}
            <div className="rounded-card border border-cocoa/10 bg-white p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <CreditCard
                  className="h-6 w-6 shrink-0 text-[#00CC66]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-display text-display-sm font-bold text-cocoa">
                  Option C — Pay with Link
                </h3>
              </div>

              <p className="text-body-md text-cocoa-soft">
                Pay securely via Stripe Link — a fast, one-click checkout
                experience.
              </p>

              <a
                href="#"
                className="mt-6 flex w-full items-center justify-center rounded-pill bg-[#00CC66] px-6 py-3.5 font-display text-label font-bold text-white transition-colors hover:bg-[#00B359] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CC66] focus-visible:ring-offset-2"
              >
                Pay with ▶ Link
              </a>

              <p className="mt-3 text-center text-body-sm text-cocoa/50">
                Secure checkout powered by Stripe
              </p>

              <Image
                src={MEDIA.card}
                alt="Sunday Swirls thank-you card included with every order"
                width={160}
                height={120}
                className="mx-auto mt-6 rounded-badge object-cover"
              />
            </div>
          </div>

          {/* ── Shared delivery details ───────────────────────────────── */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-badge bg-paper/60 p-4">
              <Clock
                className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-label font-bold uppercase tracking-wide text-cocoa">
                  Pre-order
                </p>
                <p className="text-body-sm text-cocoa-soft">
                  At least {LEAD_TIME_HOURS} hours before your requested delivery
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-badge bg-paper/60 p-4">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-label font-bold uppercase tracking-wide text-cocoa">
                  Delivery area
                </p>
                <p className="text-body-sm text-cocoa-soft">
                  Enschede — University of Twente campus and local
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-badge bg-paper/60 p-4">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-warning"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-label font-bold uppercase tracking-wide text-cocoa">
                  Allergens
                </p>
                {/* TODO: add full allergen list once confirmed with baker. */}
                <p className="text-body-sm italic text-cocoa-soft">
                  Allergen information coming soon. Please contact us directly
                  if you have any dietary concerns.
                </p>
              </div>
            </div>
          </div>

          {/* ── Card payment teaser ───────────────────────────────────── */}
          {/* TODO: remove once Stripe integration is live. */}
          <p className="mt-6 text-center text-body-sm italic text-cocoa/50">
            Online card payment coming soon.
          </p>

          {/* ── FAQ ──────────────────────────────────────────────────── */}
          <div className="mx-auto mt-12 max-w-2xl">
            <h3 className="mb-2 font-display text-display-sm font-bold text-cocoa">
              Frequently Asked Questions
            </h3>
            <OrderFaq />
          </div>

          {/* ── Address ──────────────────────────────────────────────── */}
          <p className="mt-10 text-center text-body-sm text-cocoa-soft">
            {ADDRESS.street}, {ADDRESS.city}, {ADDRESS.country}
          </p>

        </div>
      </div>
    </section>
  )
}
