import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Stethoscope,
  User,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import patientCareDeskImg from '../../assets/patient-care-desk.webp'
import { DEPARTMENTS } from '../../data/departments'
import { SITE } from '../../data/site'
import { slideLeft, slideRight, VIEWPORT_CONFIG } from '../../lib/motion'
import { submitLead } from '../../lib/submitLead'
import { normalizeIndianPhone, validateAppointmentFields } from '../../lib/validators'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { SectionHeading } from '../ui/SectionHeading'

function getTodayIso() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Book Appointment section with two-column layout, department pre-selection
 * (always sends English department name to backend), validation, and privacy notice.
 */
export function Appointment({ selectedDepartment = '', onDepartmentChange }) {
  const { t } = useTranslation()
  const todayIso = useMemo(() => getTodayIso(), [])
  const shouldReduceMotion = useReducedMotion()

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    message: '',
    honeypot: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  const fullNameRef = useRef(null)
  const phoneRef = useRef(null)
  const emailRef = useRef(null)
  const dateRef = useRef(null)
  const messageRef = useRef(null)

  function handleChange(field) {
    return (e) => {
      const value = e.target.value
      if (field === 'department') {
        onDepartmentChange?.(value)
      } else {
        setFormData((prev) => ({ ...prev, [field]: value }))
      }
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
      if (submitError) setSubmitError('')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateAppointmentFields({
      ...formData,
      today: todayIso,
    })

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      if (validationErrors.fullName) fullNameRef.current?.focus()
      else if (validationErrors.phone) phoneRef.current?.focus()
      else if (validationErrors.email) emailRef.current?.focus()
      else if (validationErrors.preferredDate) dateRef.current?.focus()
      else if (validationErrors.message) messageRef.current?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      await submitLead(
        {
          fullName: formData.fullName.trim(),
          phone: normalizeIndianPhone(formData.phone),
          email: formData.email.trim(),
          preferredDate: formData.preferredDate,
          department: selectedDepartment || 'General Enquiry',
          message: formData.message.trim(),
          honeypot: formData.honeypot,
        },
        'appointment'
      )
      setIsSuccess(true)
      onDepartmentChange?.('')
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        preferredDate: '',
        message: '',
        honeypot: '',
      })
    } catch {
      setSubmitError('appointment.submitError')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="appointment" className="overflow-x-clip bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('appointment.eyebrow')}
          title={t('appointment.title')}
          subtitle={t('appointment.subtitle')}
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Form card */}
          <motion.div
            className="lg:col-span-7"
            variants={shouldReduceMotion ? undefined : slideRight}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? false : 'visible'}
            viewport={VIEWPORT_CONFIG}
          >
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lg sm:p-8">
              {isSuccess ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-brand-navy">
                    {t('appointment.successTitle')}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600">
                    {t('appointment.successMessage')}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    className="mt-6"
                    onClick={() => setIsSuccess(false)}
                  >
                    {t('appointment.bookAnother')}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="appt-company">Company</label>
                    <input
                      id="appt-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={handleChange('honeypot')}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      ref={fullNameRef}
                      id="appt-full-name"
                      name="fullName"
                      type="text"
                      label={t('appointment.fields.fullNameLabel')}
                      placeholder={t('appointment.fields.fullNamePlaceholder')}
                      icon={User}
                      value={formData.fullName}
                      onChange={handleChange('fullName')}
                      error={errors.fullName ? t(errors.fullName) : undefined}
                      autoComplete="name"
                      required
                    />

                    <Input
                      ref={phoneRef}
                      id="appt-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      label={t('appointment.fields.phoneLabel')}
                      placeholder={t('appointment.fields.phonePlaceholder')}
                      icon={Phone}
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      error={errors.phone ? t(errors.phone) : undefined}
                      autoComplete="tel"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      ref={emailRef}
                      id="appt-email"
                      name="email"
                      type="email"
                      label={t('appointment.fields.emailLabel')}
                      placeholder={t('appointment.fields.emailPlaceholder')}
                      icon={Mail}
                      value={formData.email}
                      onChange={handleChange('email')}
                      error={errors.email ? t(errors.email) : undefined}
                      autoComplete="email"
                      required={false}
                    />

                    <Input
                      ref={dateRef}
                      id="appt-date"
                      name="preferredDate"
                      type="date"
                      label={t('appointment.fields.preferredDateLabel')}
                      icon={Calendar}
                      min={todayIso}
                      value={formData.preferredDate}
                      onChange={handleChange('preferredDate')}
                      error={errors.preferredDate ? t(errors.preferredDate) : undefined}
                      required
                    />
                  </div>

                  <Input
                    as="select"
                    id="appt-department"
                    name="department"
                    label={t('appointment.fields.departmentLabel')}
                    icon={Stethoscope}
                    value={selectedDepartment}
                    onChange={handleChange('department')}
                  >
                    <option value="">{t('appointment.fields.departmentPlaceholder')}</option>
                    {DEPARTMENTS.map((dept) => {
                      const englishName = t(dept.nameKey, { lng: 'en' })
                      return (
                        <option key={dept.id} value={englishName}>
                          {t(dept.nameKey)}
                        </option>
                      )
                    })}
                  </Input>

                  <div>
                    <Input
                      ref={messageRef}
                      as="textarea"
                      id="appt-message"
                      name="message"
                      label={t('appointment.fields.messageLabel')}
                      placeholder={t('appointment.fields.messagePlaceholder')}
                      icon={MessageSquare}
                      maxLength={500}
                      value={formData.message}
                      onChange={handleChange('message')}
                      error={errors.message ? t(errors.message) : undefined}
                    />
                    <div className="mt-1 flex justify-end text-xs text-slate-500">
                      <span>{t('appointment.charCounter', { count: formData.message.length })}</span>
                    </div>
                  </div>

                  {submitError && (
                    <p role="alert" aria-live="polite" className="text-xs font-medium text-brand-red">
                      {t(submitError)}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={CalendarCheck}
                    isLoading={isSubmitting}
                    className="w-full"
                  >
                    {t('appointment.submit')}
                  </Button>

                  <p className="text-center text-xs text-slate-500">
                    {t('appointment.privacyNote')}
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right column: Care desk image with decorative gradient frame */}
          <motion.div
            className="lg:col-span-5"
            variants={shouldReduceMotion ? undefined : slideLeft}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? false : 'visible'}
            viewport={VIEWPORT_CONFIG}
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none space-y-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-brand opacity-15 blur-lg"
                />
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-white bg-slate-100 shadow-xl">
                  <img
                    src={patientCareDeskImg}
                    alt={t('appointment.careDeskImageAlt')}
                    loading="lazy"
                    decoding="async"
                    width={1536}
                    height={1024}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating badge */}
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-lg sm:absolute sm:-bottom-5 sm:-right-4 sm:mt-0">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange-dark">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-brand-navy">
                      {t('appointment.badgeTitle')}
                    </p>
                    <p className="text-xs text-slate-600">
                      {t('appointment.badgeSubtitle')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Care desk support info card */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:mt-7">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-brand-navy">
                    {t('appointment.careDeskTitle')}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {t('appointment.careDeskPrompt')}{' '}
                    <a
                      href={SITE.phones.mobileHref}
                      className="font-semibold text-brand-blue underline"
                    >
                      {SITE.phones.mobileFormatted}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
