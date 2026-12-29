import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LenisProvider } from '../hooks/useLenis'
import { TopBar } from '../components/layout/TopBar'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { FloatingActions } from '../components/layout/FloatingActions'
import { LeadPopup } from '../components/sections/LeadPopup'
import { Hero } from '../components/sections/Hero'
import { Appointment } from '../components/sections/Appointment'
import { About } from '../components/sections/About'
import { Departments } from '../components/sections/Departments'
import { Facilities } from '../components/sections/Facilities'
import { Testimonials } from '../components/sections/Testimonials'
import { Faq } from '../components/sections/Faq'
import { FindUs } from '../components/sections/FindUs'

export default function LandingPage() {
  const { t } = useTranslation()
  const [selectedDepartment, setSelectedDepartment] = useState('')

  return (
    <LenisProvider>
      <div className="min-h-screen bg-white text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          {t('common.skipToContent')}
        </a>

        <TopBar />
        <Navbar />
        <LeadPopup />

        <main id="main-content">
          <Hero />
          <Appointment
            selectedDepartment={selectedDepartment}
            onDepartmentChange={setSelectedDepartment}
          />
          <About />
          <Departments onSelectDepartment={setSelectedDepartment} />
          <Facilities />
          <Testimonials />
          <Faq />
          <FindUs />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </LenisProvider>
  )
}
