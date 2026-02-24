import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import jaTranslations from './locales/ja.json'
import enTranslations from './locales/en.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ja: {
        translation: jaTranslations,
      },
      en: {
        translation: enTranslations,
      },
    },
    lng: 'ja', // Default language is Japanese
    fallbackLng: 'ja',
    defaultNS: 'translation',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      // Only check localStorage - don't auto-detect from browser
      // This ensures Japanese is always the default on first visit
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
  })

export default i18n

