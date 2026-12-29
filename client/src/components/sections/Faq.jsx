import { useMemo, useState } from 'react'
import { Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FAQ_CATEGORIES, FAQS } from '../../data/faqs'
import { SITE } from '../../data/site'
import { Accordion } from '../ui/Accordion'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * FAQs section organized by department with accessible accordion
 * and a side support card for phone/WhatsApp help.
 */
export function Faq() {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredFaqs = useMemo(() => {
    const matching =
      activeCategory === 'all'
        ? FAQS.filter((item) => item.category === 'general')
        : FAQS.filter((item) => item.category === activeCategory)

    return matching.map((item) => ({
      id: item.id,
      question: t(item.questionKey),
      answer: t(item.answerKey),
    }))
  }, [activeCategory, t])

  return (
    <section id="faqs" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('faqs.eyebrow')}
          title={t('faqs.title')}
          subtitle={t('faqs.subtitle')}
        />

        {/* Department filter tabs */}
        <div
          role="tablist"
          aria-label={t('faqs.filterAria')}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {FAQ_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm cursor-pointer ${
                  isActive
                    ? 'bg-brand-navy text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-blue/40 hover:text-brand-navy'
                }`}
              >
                {t(category.labelKey)}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Accordion */}
          <div className="lg:col-span-8">
            <Accordion
              key={activeCategory}
              items={filteredFaqs}
              idPrefix={`faq-${activeCategory}`}
            />
          </div>

          {/* Side support card */}
          <aside className="rounded-3xl bg-gradient-mint p-6 shadow-sm sm:p-8 lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-green-dark">
              {t('faqs.helpDesk.badge')}
            </span>
            <h3 className="mt-3 font-heading text-xl font-bold text-brand-navy">
              {t('faqs.helpDesk.title')}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t('faqs.helpDesk.description')}
            </p>

            <div className="mt-6 space-y-3">
              <Button
                as="a"
                href={SITE.phones.mobileHref}
                variant="primary"
                size="md"
                icon={Phone}
                className="w-full"
              >
                {t('faqs.helpDesk.callCta', { phone: SITE.phones.mobileFormatted })}
              </Button>
              <Button
                as="a"
                href={SITE.whatsapp.getUrl(t('faqs.helpDesk.whatsappMessage'))}
                target="_blank"
                rel="noopener noreferrer"
                variant="green"
                size="md"
                icon={WhatsAppIcon}
                className="w-full"
              >
                {t('faqs.helpDesk.whatsappCta')}
              </Button>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              {t('faqs.helpDesk.landline', { phone: SITE.phones.landlineDisplay })}
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
