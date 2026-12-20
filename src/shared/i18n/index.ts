import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'
import ar from './locales/ar.json'
import authEn from '../../modules/auth/i18n/en.json'
import authFr from '../../modules/auth/i18n/fr.json'
import authAr from '../../modules/auth/i18n/ar.json'
import layoutEn from '../../core/app/layouts/i18n/en.json'
import layoutFr from '../../core/app/layouts/i18n/fr.json'
import layoutAr from '../../core/app/layouts/i18n/ar.json'

export const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
] as const

export const i18nReady = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en, auth: authEn, layout: layoutEn },
      fr: { translation: fr, auth: authFr, layout: layoutFr },
      ar: { translation: ar, auth: authAr, layout: layoutAr },
    },
    supportedLngs: languages.map(({ code }) => code),
    fallbackLng: 'en',
    load: 'languageOnly',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'oshe-pay-language',
    },
    interpolation: { escapeValue: false },
  })

export default i18n
