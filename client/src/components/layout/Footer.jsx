import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import logo from '../../assets/logo.png'
import { DEPARTMENTS } from '../../data/departments'
import { SITE } from '../../data/site'
import { useLenis } from '../../hooks/useLenis'
import { SocialLinks } from '../ui/SocialLinks'

const TOP_DEPARTMENTS = DEPARTMENTS.slice(0, 6)

/**
 * Site footer with hospital summary, quick/useful links, top departments,
 * 24x7 contact details, social links, and Lenis back-to-top button.
 */
export function Footer() {
  const { t } = useTranslation()
  const { scrollTo } = useLenis()
  const currentYear = new Date().getFullYear()

  function handleAnchor(e, href) {
    e.preventDefault()
    scrollTo(href, { offset: -76 })
  }

  return (
    <footer className="relative bg-brand-navy text-slate-200">
      {/* Top brand gradient accent line */}
      <div aria-hidden="true" className="h-1.5 w-full bg-gradient-brand" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollTo(0)
              }}
              className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-sm"
              aria-label={t('footer.backToTopAria', { name: SITE.name })}
            >
              <img
                src={logo}
                alt={SITE.name}
                width={170}
                height={40}
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t('footer.summary')}
            </p>

            <div className="mt-5">
              <SocialLinks
                itemClassName="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-orange hover:text-brand-navy"
                iconClassName="h-4 w-4"
              />
            </div>
          </div>

          {/* Quick Links + Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.quickLinks')}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {SITE.navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className="inline-block py-0.5 text-slate-300 transition-colors hover:text-white"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments + Useful Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.departments')}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {TOP_DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <a
                    href="#departments"
                    onClick={(e) => handleAnchor(e, '#departments')}
                    className="inline-block py-0.5 text-slate-300 transition-colors hover:text-white"
                  >
                    {t(dept.nameKey)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleAnchor(e, '#departments')}
                  className="inline-block py-0.5 font-semibold text-brand-orange hover:underline"
                >
                  {t('footer.viewAllDepartments')}
                </a>
              </li>
            </ul>

            {/* <h4 className="mt-6 font-heading text-xs font-bold uppercase tracking-wider text-slate-400">
              Useful Links
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              {SITE.usefulLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul> */}
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.contactInfo')}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span>{t('findUs.addressValue')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a href={SITE.phones.landlineHref} className="hover:text-white">
                    {SITE.phones.landlineDisplay}
                  </a>
                  <a href={SITE.phones.mobileHref} className="font-semibold text-white hover:underline">
                    {SITE.phones.mobileFormatted}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                <span className="font-medium text-white">{t('common.open24x7')}</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 pr-16 text-xs text-slate-300 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center sm:text-left">
            {t('footer.copyright', { year: currentYear, name: SITE.name })}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {/* TODO: client to provide Terms and Privacy Policy pages */}
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, '#contact')}
              className="transition-colors hover:text-white"
            >
              {t('footer.terms')}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, '#contact')}
              className="transition-colors hover:text-white"
            >
              {t('footer.privacy')}
            </a>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">|</span>
            <p className="text-slate-300">
              {t('footer.developedBy')}{' '}
              <a
                href="https://doaguru.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white transition-colors hover:text-brand-orange"
              >
                DOAGuru InfoSystems.
              </a>
            </p>
            {/* <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-orange hover:text-brand-navy cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button> */}
          </div>
        </div>
      </div>
    </footer>
  )
}
