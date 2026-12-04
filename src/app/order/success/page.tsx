import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

interface Props {
  searchParams: Promise<{ id?: string }>
}

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { id } = await searchParams
  const shortId = id ? id.slice(0, 8).toUpperCase() : '—'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-24 text-center">
      <div className="max-w-md">
        <CheckCircle className="mx-auto mb-6 h-16 w-16 text-teal" strokeWidth={1.5} />

        <h1 className="font-display text-display-lg font-bold text-cocoa">
          Order Received!
        </h1>
        <p className="mt-3 text-body-lg text-cocoa-soft">
          Your order <strong>#{shortId}</strong> has been placed.
          We&apos;ll send a confirmation to your email shortly.
        </p>

        <div className="mt-8 rounded-card bg-paper p-6 text-left space-y-2">
          <p className="text-body-sm text-cocoa-soft">
            <strong className="text-cocoa">What happens next?</strong>
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-body-sm text-cocoa-soft">
            <li>You&apos;ll receive an order summary email</li>
            <li>We&apos;ll confirm your slot and bake fresh for you</li>
            <li>Your rolls will be delivered at your chosen time</li>
          </ul>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block rounded-pill bg-coral px-8 py-3 font-body font-semibold text-white hover:bg-coral-dark transition-colors"
        >
          Back to Sunday Swirls
        </Link>
      </div>
    </main>
  )
}
