import Image from 'next/image'
import { Instagram } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Combos', href: '#combos' },
  { label: 'Contact', href: '#contact' },
] as const

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-cocoa text-cream/90">
      <div className="section-wrap py-16">
        {/* ── Three-column grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Col 1 — Logo + tagline */}
          <div>
            <Image
              src="/images/brand/logo.jpeg"
              alt="Sunday Swirls"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover brightness-90"
            />
            <p className="mt-4 font-accent text-2xl text-cream/80 leading-snug">
              Handmade with love in Enschede
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="font-display text-display-sm text-cream mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={[
                      'text-body-sm text-cream/70 transition-colors duration-200 hover:text-cream',
                      'relative inline-block',
                      'after:absolute after:bottom-0 after:left-0 after:h-px',
                      'after:w-0 after:bg-coral after:transition-all after:duration-300',
                      'hover:after:w-full',
                    ].join(' ')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Find Us */}
          <div>
            <h3 className="font-display text-display-sm text-cream mb-4">
              Find Us
            </h3>
            <address className="not-italic space-y-1 text-cream/70 text-body-sm">
              <p>De Veldmaat 10</p>
              <p>7522NM Enschede</p>
            </address>
            <a
              href="https://www.instagram.com/sundayswirls.enschede/"
              target="_blank"
              rel="noopener noreferrer"
              className={[
                'mt-4 inline-flex items-center gap-2',
                'text-cream/70 transition-colors duration-200',
                'hover:text-coral',
              ].join(' ')}
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-5 h-5" strokeWidth={1.8} />
              <span className="text-body-sm">@sundayswirls.enschede</span>
            </a>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-12 pt-6 border-t border-cream/10 text-center">
          <p className="text-cream/50 text-body-sm">
            © {currentYear} Sunday Swirls. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
