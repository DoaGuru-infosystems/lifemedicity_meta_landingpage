import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import enTranslation from './locales/en/translation.json'
import hiTranslation from './locales/hi/translation.json'

function applyDocumentMeta(lng) {
  if (typeof document === 'undefined') return
  const normalized = lng && lng.startsWith('hi') ? 'hi' : 'en'
  document.documentElement.lang = normalized

  if (window.location.pathname.startsWith('/admin')) return

  const title = i18n.t('meta.title', { lng: normalized })
  if (title && title !== 'meta.title') {
    document.title = title
  }

  const description = i18n.t('meta.description', { lng: normalized })
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc && description && description !== 'meta.description') {
    metaDesc.setAttribute('content', description)
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      hi: { translation: hiTranslation },
    },
    fallbackLng: 'en',
    supportedLngs: ['en', 'hi'],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
    saveMissing: import.meta.env.DEV,
    missingKeyHandler: (lngs, _ns, key) => {
      if (import.meta.env.DEV) {
        console.warn(`[i18n] Missing translation key "${key}" for`, lngs)
      }
    },
  })

applyDocumentMeta(i18n.resolvedLanguage || i18n.language || 'en')
i18n.on('languageChanged', applyDocumentMeta)

export default i18n
