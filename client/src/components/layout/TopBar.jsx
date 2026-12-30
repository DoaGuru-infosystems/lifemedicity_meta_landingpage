import { Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SITE } from '../../data/site'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { SocialLinks } from '../ui/SocialLinks'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Top utility bar with hospital address, phone/email/WhatsApp links,
 * 24x7 emergency badge, language switcher, and social icons.
 */
export function TopBar() {
  const { t } = useTranslation()

  return (
    <div className="bg-brand-navy text-white text-xs sm:text-[13px]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-2 gap-y-1.5 px-3 py-2 sm:px-6 lg:px-8">
        {/* Left: address + phone + email */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={SITE.maps.queryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-orange" aria-hidden="true" />
            <span>{t('topbar.shortAddress')}</span>
          </a>

          <a
            href={SITE.phones.landlineHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
            <span>{SITE.phones.landlineDisplay}</span>
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="hidden md:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-brand-orange" aria-hidden="true" />
            <span>{SITE.email}</span>
          </a>

          {/* Mobile compact emergency link */}
          <a
            href={SITE.phones.mobileHref}
            className="inline-flex sm:hidden items-center gap-1.5 font-semibold text-white"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
            <span>{t('topbar.emergencyPrefix')} {SITE.phones.mobile}</span>
          </a>
        </div>

        {/* Right: 24x7 Emergency highlight + WhatsApp + Socials + LanguageSwitcher */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={SITE.phones.mobileHref}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-red/20 px-2.5 py-0.5 font-semibold text-white ring-1 ring-brand-red/50 transition-colors hover:bg-brand-red/30"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
            <span>{t('topbar.emergencyPrefix')} {SITE.phones.mobile}</span>
          </a>

          <a
            href={SITE.whatsapp.getUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('topbar.whatsappAria')}
            className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-brand-green"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden xl:inline">{t('topbar.whatsapp')}</span>
          </a>

          <div className="hidden sm:block border-l border-white/15 pl-3">
            <SocialLinks
              itemClassName="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
              iconClassName="h-3.5 w-3.5"
            />
          </div>

          <div className="border-l border-white/15 pl-2.5">
            <LanguageSwitcher variant="dark" />
          </div>
        </div>
      </div>
    </div>
  )
}
