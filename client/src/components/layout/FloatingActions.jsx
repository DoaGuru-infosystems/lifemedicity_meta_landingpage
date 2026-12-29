import { Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SITE } from '../../data/site'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Fixed right-side floating WhatsApp and Call buttons with gentle pulse ring,
 * 48x48px+ tap targets, and desktop hover tooltips.
 */
export function FloatingActions() {
  const { t } = useTranslation()

  return (
    <div
      aria-label={t('floating.groupAria')}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3"
    >
      {/* WhatsApp */}
      <a
        href={SITE.whatsapp.getUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('floating.whatsappAria')}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-brand-green-dark"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-brand-green/40 animate-ping motion-reduce:animate-none"
        />
        <WhatsAppIcon className="relative h-6 w-6" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 md:block md:group-hover:opacity-100"
        >
          {t('floating.whatsappTooltip')}
        </span>
      </a>

      {/* Call */}
      <a
        href={SITE.phones.mobileHref}
        aria-label={t('floating.callAria', { phone: SITE.phones.mobileFormatted })}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-brand-navy shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-brand-orange-dark"
      >
        <Phone className="relative h-5 w-5" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 md:block md:group-hover:opacity-100"
        >
          {t('floating.callTooltip', { phone: SITE.phones.mobile })}
        </span>
      </a>
    </div>
  )
}
