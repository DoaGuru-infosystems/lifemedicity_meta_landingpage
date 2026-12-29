export const HOSPITAL_MOBILE = '7771090999'
const COUNTRY_CODE = '91'

/**
 * Single source of truth for Life Medicity Hospital contact details,
 * navigation items, social profiles, and partner listings.
 */
export const SITE = {
  name: 'Life Medicity Hospital',
  tagline: 'Excellence In Healthcare',
  address: 'Aaga Chowk near Baldeobagh, Jabalpur, Madhya Pradesh 482002',
  shortAddress: 'Aaga Chowk, Jabalpur, MP',
  hours: 'Open 24x7',
  email: 'info.dhpl@lifemedicity.com',
  phones: {
    landline1: '0761-4925150',
    landline2: '0761-4925151',
    landlineDisplay: '0761 - 4925150 / 51',
    mobile: HOSPITAL_MOBILE,
    mobileFormatted: `+${COUNTRY_CODE} ${HOSPITAL_MOBILE}`,
    mobileHref: `tel:+${COUNTRY_CODE}${HOSPITAL_MOBILE}`,
    landlineHref: 'tel:+917614925150',
  },
  whatsapp: {
    number: `${COUNTRY_CODE}${HOSPITAL_MOBILE}`,
    defaultMessage:
      'Hello Life Medicity Hospital, I would like to enquire about an appointment.',
    getUrl(message = 'Hello Life Medicity Hospital, I would like to enquire about an appointment.') {
      return `https://wa.me/${COUNTRY_CODE}${HOSPITAL_MOBILE}?text=${encodeURIComponent(message)}`
    },
  },
  googleReviews: {
    rating: 4.2,
    count: 662,
    url: 'https://www.google.com/search?sxsrf=AKL5yDgfoGB8ErUUGQPDe7fb1kG6g_NYrA:1797679021593&uds=AE2AFgbf06ZzDvczg9XBG5Z3qflXYe2R4CUEq7x_sfFwrmmRSd0SYUbvOujn8Bs5u3rcwS9Z6PI9RTSHNHC9v_OBnl0epso4jITBNNoQ2tdMCP2vSfiXcgHLBs6lvuFdcCaMpw0BmCzL_DIQQ0Pw_Ixl_1H7dPzceklJ_R9uuI6RSdbgiZhklU91QLVYY367dqzyGN4Kfh_P&q=Life+Medicity+Multi+Speciality+Hospital+Jabalpur+Reviews&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c9DkPoUUIQfgzVlsCK8AIAvFYb3Nt4agLB0L63SWhKQO3S4ANauVcKNfJ82KmIcTjlDu56FKJ_7t9N8-bYAGKdmhvuEY7p5LIzzXOiWe-Klo3Q2DN9I8VTUr_3lRygH3DVjgRDWxvZn5K6JqSdY-EakSV5dl&hl=en-NL',
  },
  maps: {
    queryUrl:
      'https://www.google.com/maps/search/?api=1&query=Life+Medicity+Hospital+Aaga+Chowk+Jabalpur+Madhya+Pradesh+482002',
    embedUrl:
      'https://www.google.com/maps?q=Life+Medicity+Hospital,+Aaga+Chowk,+Jabalpur,+Madhya+Pradesh+482002&output=embed',
  },
  socials: {
    facebook: 'https://www.facebook.com/lifemedicityhospital/',
    instagram: 'https://www.instagram.com/lifemedicity_hospital_jabalpur/',
    linkedin: 'https://www.linkedin.com/company/life-medicity-hospital-jabalpur/home/',
    // TODO: client to confirm Twitter/X handle if active
    twitter: '#',
  },
  navLinks: [
    { labelKey: 'nav.home', href: '#home' },
    { labelKey: 'nav.about', href: '#about' },
    { labelKey: 'nav.departments', href: '#departments' },
    { labelKey: 'nav.facilities', href: '#facilities' },
    { labelKey: 'nav.reviews', href: '#reviews' },
    { labelKey: 'nav.faqs', href: '#faqs' },
    { labelKey: 'nav.contact', href: '#contact' },
  ],
  usefulLinks: [
    // TODO: client to provide target pages/PDFs for these links
    { label: 'Board Members', href: '#' },
    { label: 'Patient & Attendant Rights', href: '#' },
    { label: 'Guidelines For Visitors', href: '#' },
    { label: 'Service Excellence', href: '#' },
  ],
  insurancePartners: [
    { name: 'Bajaj Allianz', short: 'Bajaj Allianz General Insurance' },
    { name: 'Care Health Insurance', short: 'Care Health Insurance' },
    { name: 'Medi Assist', short: 'Medi Assist TPA' },
    { name: 'FHPL', short: 'Family Health Plan Insurance TPA' },
    { name: 'HDFC ERGO', short: 'HDFC ERGO General Insurance' },
  ],
}
