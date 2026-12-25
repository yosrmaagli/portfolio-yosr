import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'
import { readLanguage, saveLanguage } from './utils/preferences'

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr } },
  lng: readLanguage(),
  supportedLngs: ['en', 'fr'],
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', saveLanguage)
export default i18n
