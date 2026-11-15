import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const LanguageContext = createContext({ lang: 'en', setLang: () => {}, t: (k) => k })

function getSaved() {
  try {
    const saved = localStorage.getItem('lang')
    return saved && translations[saved] ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getSaved)

  useEffect(() => {
    document.documentElement.lang = lang // helps screen readers and browsers
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // ignore
    }
  }, [lang])

  // Falls back to English, then to the key itself, so a missing word never breaks a page.
  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}