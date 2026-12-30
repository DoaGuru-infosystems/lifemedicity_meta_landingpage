import { useCallback, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Clock, Mail, Phone, ShieldCheck, Stethoscope, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import logo from '../../assets/logo.png'
import { SITE } from '../../data/site'
import { submitLead } from '../../lib/submitLead'
import { normalizeIndianPhone, validateLeadFields } from '../../lib/validators'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'

const SESSION_KEY = 'lm_popup_seen'

const TRUST_POINTS = [
  { icon: Clock, labelKey: 'popup.trustPoints.emergency' },
  { icon: Stethoscope, labelKey: 'popup.trustPoints.specialists' },
  { icon: ShieldCheck, labelKey: 'popup.trustPoints.insurance' },
]

/**
 * Entry popup lead form shown ~1.5s after landing until submitted.
 */
export function LeadPopup() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    honeypot: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  const fullNameRef = useRef(null)
  const emailRef = useRef(null)
  const phoneRef = useRef(null)

  const markSeenAndClose = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        return undefined
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isSuccess) return undefined
    const closeTimer = setTimeout(() => {
      markSeenAndClose()
    }, 3000)
    return () => clearTimeout(closeTimer)
  }, [isSuccess, markSeenAndClose])

  function handleChange(field) {
    return (e) => {
      const value = e.target.value
      setFormData((prev) => ({ ...prev, [field]: value }))
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
      if (submitError) setSubmitError('')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateLeadFields(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      if (validationErrors.fullName) fullNameRef.current?.focus()
      else if (validationErrors.email) emailRef.current?.focus()
      else if (validationErrors.phone) phoneRef.current?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      await submitLead(
        {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: normalizeIndianPhone(formData.phone),
          honeypot: formData.honeypot,
        },
        'popup'
      )
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage errors
      }
      setIsSuccess(true)
    } catch {
      setSubmitError('popup.submitError')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={markSeenAndClose}
      titleId="lead-popup-title"
      maxWidthClass="max-w-3xl"
      closeLabel={t('popup.closeAria')}
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left brand panel (hidden on mobile) */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-between bg-gradient-brand p-7 text-white">
          <div>
            <div className="inline-flex rounded-xl bg-white px-3 py-2 shadow-sm">
              <img
                src={logo}
                alt={SITE.name}
                className="h-9 w-auto object-contain"
              />
            </div>
            <h2
              id="lead-popup-title"
              className="mt-6 font-heading text-2xl font-bold leading-snug text-white"
            >
              {t('popup.title')}
            </h2>
            <p className="mt-2 text-sm text-slate-100">
              {t('popup.subtitle')}
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {TRUST_POINTS.map(({ icon: Icon, labelKey }) => (
              <li key={labelKey} className="flex items-center gap-3 text-sm font-medium text-white">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{t(labelKey)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right form panel */}
        <div className="min-w-0 p-4 sm:p-8 md:col-span-7">
          <div className="md:hidden mb-3 pr-11">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-green-dark">
              {t('popup.eyebrow')}
            </p>
            <h2 className="mt-0.5 font-heading text-lg font-bold leading-snug text-brand-navy">
              {t('popup.title')}
            </h2>
          </div>

          {isSuccess ? (
            <div
              role="status"
              aria-live="polite"
              className="flex min-h-[280px] flex-col items-center justify-center text-center"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-brand-navy">
                {t('popup.successTitle')}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {t('popup.successMessage')}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="hidden md:block pr-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-green-dark">
                  {t('popup.eyebrow')}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {t('popup.description')}
                </p>
              </div>

              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="popup-company">Company</label>
                <input
                  id="popup-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={handleChange('honeypot')}
                />
              </div>

              <Input
                ref={fullNameRef}
                id="popup-full-name"
                name="fullName"
                type="text"
                label={t('popup.fields.fullNameLabel')}
                placeholder={t('popup.fields.fullNamePlaceholder')}
                icon={User}
                value={formData.fullName}
                onChange={handleChange('fullName')}
                error={errors.fullName ? t(errors.fullName) : undefined}
                autoComplete="name"
                required
              />

              <Input
                ref={emailRef}
                id="popup-email"
                name="email"
                type="email"
                label={t('popup.fields.emailLabel')}
                placeholder={t('popup.fields.emailPlaceholder')}
                icon={Mail}
                value={formData.email}
                onChange={handleChange('email')}
                error={errors.email ? t(errors.email) : undefined}
                autoComplete="email"
                required={false}
              />

              <Input
                ref={phoneRef}
                id="popup-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                label={t('popup.fields.phoneLabel')}
                placeholder={t('popup.fields.phonePlaceholder')}
                icon={Phone}
                value={formData.phone}
                onChange={handleChange('phone')}
                error={errors.phone ? t(errors.phone) : undefined}
                autoComplete="tel"
                required
              />

              {submitError && (
                <p role="alert" aria-live="polite" className="text-xs font-medium text-brand-red">
                  {t(submitError)}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isSubmitting}
                className="w-full"
              >
                {t('popup.submit')}
              </Button>
            </form>
          )}
        </div>
      </div>
    </Modal>
  )
}
