import { Link } from 'react-router-dom'
import { ArrowLeft, Database } from 'lucide-react'
import { Button } from '../ui/Button'

/**
 * Clean Phase A placeholder for lead pages until Phase B backend is ready.
 */
export default function LeadsPlaceholder({ title }) {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-xs sm:p-12">
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy/10 text-brand-navy">
        <Database className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-4 font-heading text-2xl font-bold text-brand-navy">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Backend not connected yet. This view will display live {title.toLowerCase()} once the leads API is complete.
      </p>
      <div className="mt-6">
        <Button as={Link} to="/admin" variant="outline" size="md" icon={ArrowLeft}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  )
}
