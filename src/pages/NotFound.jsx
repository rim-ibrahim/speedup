import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-noir px-6 text-center text-cream">
      <span className="font-display text-7xl text-gold">404</span>
      <h1 className="mt-4 font-display text-3xl">This page has wandered off</h1>
      <p className="mt-3 max-w-md font-sans text-sm text-cream/55">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link to="/" className="mt-8 font-sans text-xs uppercase tracking-luxe text-gold hover:underline">
        Return home →
      </Link>
    </div>
  )
}
