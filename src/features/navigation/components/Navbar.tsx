'use client'

import { useState, useEffect, useCallback } from 'react'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/shared/lib/cn'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Combos', href: '#combos' },
  { label: 'Contact', href: '#ordering' },
] as const

interface NavbarProps {
  cartItemCount?: number
  onCartClick?: () => void
}

export function Navbar({ cartItemCount = 0, onCartClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) closeMobile()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen, closeMobile])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-cream/95 backdrop-blur-md border-b border-cocoa/10 shadow-sm'
          : 'bg-transparent',
      )}
    >
      <nav className="section-wrap flex h-16 items-center justify-between lg:h-[72px]">
        {/* Brand name — text in Sacramento/Cinnabell style, NOT logo image */}
        <a
          href="#home"
          className="font-brand text-2xl text-cocoa transition-colors hover:text-teal lg:text-3xl"
        >
          Sunday Swirls
        </a>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-body-sm font-medium text-cocoa transition-colors hover:text-teal"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side: cart + mobile hamburger */}
        <div className="flex items-center gap-3">
          {/* Cart button */}
          <button
            type="button"
            onClick={onCartClick}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-cocoa/5"
            aria-label={`Shopping bag${cartItemCount > 0 ? `, ${cartItemCount} items` : ''}`}
          >
            <ShoppingBag className="h-5 w-5 text-cocoa" strokeWidth={1.8} />
            {cartItemCount > 0 && (
              <span
                key={cartItemCount}
                className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-teal text-[11px] font-bold text-white animate-scale-in"
              >
                {cartItemCount > 9 ? '9+' : cartItemCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-cocoa/5 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5 text-cocoa" strokeWidth={1.8} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-cream"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            aria-modal="true"
            role="dialog"
          >
            {/* Mobile header */}
            <div className="flex h-16 items-center justify-between px-4">
              <span className="font-brand text-2xl text-cocoa">Sunday Swirls</span>
              <button
                type="button"
                onClick={closeMobile}
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-cocoa/5"
                aria-label="Close menu"
                autoFocus
              >
                <X className="h-5 w-5 text-cocoa" />
              </button>
            </div>

            {/* Mobile links */}
            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="font-display text-display-md font-bold text-cocoa transition-colors hover:text-teal"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  {link.label}
                </motion.a>
              ))}

              {/* Cart in mobile menu */}
              <motion.button
                type="button"
                onClick={() => { closeMobile(); onCartClick?.() }}
                className="mt-4 flex items-center gap-2 rounded-pill bg-coral px-6 py-3 font-body font-semibold text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <ShoppingBag className="h-5 w-5" />
                Cart {cartItemCount > 0 && `(${cartItemCount})`}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
