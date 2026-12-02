import Image from 'next/image'
import { Instagram, MessageCircle, ExternalLink } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Combos', href: '#combos' },
  { label: 'How to Order', href: '#ordering' },
] as const

// Cinnabell-inspired star-badge shape via clip-path
function StarBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center justify-center px-3 py-1 text-label font-bold uppercase tracking-wide text-cocoa bg-paper"
      style={{
        clipPath:
          'polygon(50% 0%,61% 11%,75% 5%,79% 20%,95% 25%,89% 39%,100% 50%,89% 61%,95% 75%,79% 80%,75% 95%,61% 89%,50% 100%,39% 89%,25% 95%,20% 80%,5% 75%,11% 61%,0% 50%,11% 39%,5% 25%,20% 20%,25% 5%,39% 11%)',
        minWidth: '72px',
        minHeight: '72px',
      }}
    >
      {children}
    </span>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-cocoa text-cream/90">
      <div className="section-wrap py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {/* Col 1 — Brand */}
          <div>
            <Image
              src="/images/brand/logo.jpeg"
              alt="Sunday Swirls"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover brightness-90"
            />
            <p className="mt-4 font-brand text-2xl text-cream/80 leading-snug">
              Sunday Swirls
            </p>
            <p className="mt-1 font-accent text-lg text-cream/60">
              Handmade with love in Enschede
            </p>

            {/* Sticker badges */}
            <div className="mt-5 flex gap-3">
              <StarBadge>Fresh</StarBadge>
              <StarBadge>Handmade</StarBadge>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="mb-4 font-display text-display-sm text-cream">Quick Links</h3>
            <ul className="space-y-2.5" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative inline-block text-body-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-coral transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h3 className="mb-4 font-display text-display-sm text-cream">Find Us</h3>
            <address className="not-italic space-y-1 text-body-sm text-cream/70">
              <p>De Veldmaat 10</p>
              <p>7522NM Enschede, Netherlands</p>
            </address>

            <div className="mt-5 space-y-3">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/sundayswirls.enschede/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-body-sm text-cream/70 transition-colors hover:text-coral"
              >
                <Instagram className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                @sundayswirls.enschede
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/31613321357"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-body-sm text-cream/70 transition-colors hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                +31 6 1332 1357
              </a>

              {/* Homemade menu */}
              <a
                href="https://www.homemademeals.net/en/m/sunday-swirls-mwewx2q3/6af6f8de0fc12087dc00caf2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-body-sm text-cream/70 transition-colors hover:text-teal-light"
              >
                <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                Order on Homemade
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6 text-center">
          <p className="text-body-sm text-cream/50">
            © {currentYear} Sunday Swirls. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
