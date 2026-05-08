import { createI18n } from 'vue-i18n'
import enUS from '@/locales/en.json'
import alKS from '@/locales/al.json'
import deDE from '@/locales/de.json'

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: 'en', // set locale
  fallbackLocale: 'en', // set fallback locale
  warnHtmlMessage: false,
  messages: {
    en: enUS,
    al: alKS,
    de: deDE
  }
})
