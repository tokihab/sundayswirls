import type { Metadata } from 'next'
import { Fraunces, DM_Sans, Caveat, Pacifico } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pacifico',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sunday Swirls — Handmade Cinnamon Rolls in Enschede',
  description:
    'Freshly baked, handmade cinnamon rolls delivered to your door in Enschede. Original, Chocolate, Biscoff, Strawberry and more. Pre-order at least 24 hours in advance.',
  keywords: ['cinnamon rolls', 'bakery', 'Enschede', 'Sunday Swirls', 'handmade', 'delivery'],
  icons: {
    icon: [{ url: '/media/image.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/media/logo-raster.png', sizes: '180x180' }],
  },
  openGraph: {
    title: 'Sunday Swirls — Handmade Cinnamon Rolls',
    description: 'Freshly baked, handmade cinnamon rolls delivered in Enschede.',
    type: 'website',
    locale: 'en_NL',
    images: [{ url: '/media/logo-raster.png', width: 512, height: 512 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} ${pacifico.variable}`}
    >
      <body className="font-body bg-cream text-cocoa antialiased">
        {children}
      </body>
    </html>
  )
}
