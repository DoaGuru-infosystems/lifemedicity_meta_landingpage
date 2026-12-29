import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import logo from '../assets/logo.png'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-soft px-4 py-16 text-center">
      <img src={logo} alt="Life Medicity Hospital" className="h-12 w-auto object-contain" />
      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-green-dark">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600 sm:text-base">
        The link you followed may be broken or the page may have moved.
      </p>
      <div className="mt-7">
        <Button as={Link} to="/" variant="primary" size="lg" icon={Home}>
          Back to Home
        </Button>
      </div>
    </main>
  )
}
