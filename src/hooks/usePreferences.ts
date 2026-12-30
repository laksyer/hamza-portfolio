import { useEffect, useState } from 'react'
import type { Language } from '../i18n'
import { defaultLanguage, languagePaths } from '../i18n/routes'

export function usePreferences() {
  const lang: Language = document.documentElement.lang === 'en' ? 'en' : defaultLanguage
  const [light, setLight] = useState(() => localStorage.theme === 'light')
  useEffect(() => {
    localStorage.language = lang
    document.documentElement.dataset.theme = localStorage.theme = light ? 'light' : 'dark'
  }, [lang, light])

  function setLang(next: Language) {
    localStorage.language = next
    location.assign(languagePaths[next] + location.search + location.hash)
  }
  return { lang, light, setLang, setLight }
}
