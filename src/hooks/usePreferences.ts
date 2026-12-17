import { useEffect, useState } from 'react'
import { copy, type Language } from '../i18n'

export function usePreferences() {
  const [lang, setLang] = useState<Language>(() => localStorage.language === 'fr' ? 'fr' : 'en')
  const [light, setLight] = useState(() => localStorage.theme === 'light')
  useEffect(() => {
    document.documentElement.lang = localStorage.language = lang
    document.documentElement.dataset.theme = localStorage.theme = light ? 'light' : 'dark'
    document.title = 'Hamza Laksyer | ' + copy[lang].role
  }, [lang, light])
  return { lang, light, setLang, setLight }
}
