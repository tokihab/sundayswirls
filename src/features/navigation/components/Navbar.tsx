'use client'

import { useState, useEffect, useCallback } from 'react'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/shared/lib/cn'

const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Combos', href: '#combos' },
  { label: 'Contact', href: '#ordering' },
] as const

/** Four organic blob SVG paths — irregular splat shapes, NOT circles or pills */
const BLOB_PATHS = [
  'M18,3 C28,0 42,4 48,10 C55,18 52,32 45,38 C38,44 22,46 14,40 C6,34 2,20 6,12 C10,4 14,3 18,3 Z',
  'M20,5 C33,1 46,5 51,13 C57,22 53,34 44,40 C34,46 18,44 10,37 C2,29 0,16 6,8 C12,1 15,5 20,5 Z',
  'M16,6 C25,0 42,2 50,10 C58,18 55,33 46,40 C36,47 20,46 12,40 C4,34 1,20 5,12 C9,4 12,6 16,6 Z',
  'M22,3 C35,0 44,6 50,14 C55,23 51,35 43,41 C34,46 19,44 11,37 C3,30 1,17 7,9 C13,1 17,3 22,3 Z',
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
      <nav className="section-wrap relative flex h-16 items-center justify-between lg:h-[72px]">
        {/* Brand name — text in Sacramento/Cinnabell style, NOT logo image */}
        <a
          href="#home"
          className="font-brand text-2xl text-cocoa transition-colors hover:text-teal lg:text-3xl"
        >
          Sunday Swirls
        </a>

        {/* Desktop nav links — absolutely centered, independent of logo & cart */}
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex">
          <div className="pointer-events-auto flex items-center gap-2">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative flex items-center justify-center"
                style={{ width: 120, height: 40 }}
              >
                {/* Organic blob background */}
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 60 48"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d={BLOB_PATHS[i % BLOB_PATHS.length]}
                    className="fill-[#FFF3D0] transition-colors duration-200 group-hover:fill-[#1B7A8C]"
                  />
                </svg>
                <span className="relative z-10 text-body-sm font-medium text-cocoa transition-colors duration-200 group-hover:text-white">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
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
