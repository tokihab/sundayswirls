import { ShoppingCart, Clock, Package, Leaf, Heart, Truck } from 'lucide-react'

const badges = [
  { icon: Leaf, label: 'Fresh Daily' },
  { icon: Heart, label: 'Handmade' },
  { icon: Truck, label: 'Campus Delivery' },
] as const

const steps = [
  {
    icon: ShoppingCart,
    title: 'Browse & Build',
    body: 'Explore our menu, pick your flavours, and build your perfect box.',
  },
  {
    icon: Clock,
    title: 'Pre-order 24h Ahead',
    body: 'Place your order at least 24 hours before your requested delivery.',
  },
  {
    icon: Package,
    title: 'Pickup or Delivery',
    body: 'Collect from our kitchen or get campus delivery around the University of Twente.',
  },
] as const

/**
 * Cinnabell-inspired wavy sticker badge shape via CSS clip-path.
 */
function StickerBadge({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  label: string
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="flex h-20 w-20 items-center justify-center bg-paper sm:h-24 sm:w-24"
        style={{
          clipPath:
            'polygon(50% 0%, 61% 11%, 75% 5%, 79% 20%, 95% 25%, 89% 39%, 100% 50%, 89% 61%, 95% 75%, 79% 80%, 75% 95%, 61% 89%, 50% 100%, 39% 89%, 25% 95%, 20% 80%, 5% 75%, 11% 61%, 0% 50%, 11% 39%, 5% 25%, 20% 20%, 25% 5%, 39% 11%)',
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

export function OrderInfoSection() {
  return (
    <section id="ordering" className="bg-cream py-[var(--section-pad-y)]">
      <div className="section-wrap text-center">
        <h2 className="font-display text-display-xl font-bold text-cocoa">
          How to Order
        </h2>

        {/* Cinnabell-style sticker badges */}
        <div className="mt-8 flex flex-wrap items-start justify-center gap-8 sm:gap-12">
          {badges.map(({ icon, label }) => (
            <StickerBadge key={label} icon={icon} label={label} />
          ))}
        </div>

        {/* Step cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-card border border-cocoa/10 bg-white p-6 text-center md:p-8"
            >
              <div className="mb-4 flex justify-center">
                <Icon className="h-12 w-12 text-teal" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-display-sm font-bold text-cocoa">
                {title}
              </h3>
              <p className="mt-2 text-body-md text-cocoa-soft">{body}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-body-sm text-cocoa-soft">
          De Veldmaat 10, 7522NM Enschede, Netherlands
        </p>
        <p className="mt-1 text-body-sm text-cocoa-soft">
          Delivery details and any associated charges are arranged directly with
          us.
        </p>
      </div>
    </section>
  )
}
