export function BrandStory() {
  return (
    <section id="story" className="bg-paper py-section-md lg:py-section-lg">
      <div className="section-narrow text-center">
        <span className="font-accent text-2xl text-teal">Our Story</span>

        <h2 className="mt-4 font-display text-display-lg font-bold text-cocoa">
          Every Swirl Tells a Story
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-body-lg leading-relaxed text-cocoa-soft">
          Sunday Swirls started from a simple love for the perfect cinnamon
          roll — warm, soft, generously frosted, and always made from scratch.
        </p>

        {/* Decorative swirl divider */}
        <svg
          className="mx-auto my-8 h-2 w-24"
          viewBox="0 0 120 8"
          fill="none"
          aria-hidden="true"
          role="presentation"
        >
          <path
            d="M0 4 Q 15 0 30 4 T 60 4 T 90 4 T 120 4"
            stroke="#E8724A"
            strokeWidth="2"
            opacity="0.5"
          />
        </svg>

        <p className="mx-auto max-w-2xl text-body-lg leading-relaxed text-cocoa-soft">
          Based in Enschede, we bake every batch fresh to order. No shortcuts,
          no preservatives, just honest handmade pastry delivered to your door.
        </p>
      </div>
    </section>
  )
}
