import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <h1 className="font-accent text-8xl text-teal">Oops!</h1>
      <h2 className="mt-4 font-display text-display-lg font-bold text-cocoa">
        Page Not Found
      </h2>
      <p className="mt-3 max-w-md text-body-lg text-cocoa-soft">
        Looks like this page took a wrong turn. Let&apos;s get you back to the
        fresh rolls.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-pill bg-coral px-8 py-3 font-body text-body-md font-semibold text-white transition-colors hover:bg-coral-dark"
      >
        Back to Sunday Swirls
      </Link>
    </div>
  )
}
