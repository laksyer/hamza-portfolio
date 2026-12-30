export type ExperienceLanguage = 'fr' | 'en' | 'ar'

export const experienceLanguages = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ar', label: 'العربية', name: 'العربية' },
] as const

export const experienceCopy = {
  fr: { title: 'Expérience', language: 'Langue de cette section', logo: 'Logo de' },
  en: { title: 'Experience', language: 'Language for this section', logo: 'Logo for' },
  ar: { title: 'الخبرة المهنية', language: 'لغة هذا القسم', logo: 'شعار' },
}

export function experienceLanguage(locale: string): ExperienceLanguage {
  const prefix = locale.toLowerCase().split(/[-_]/)[0]
  return prefix === 'en' || prefix === 'ar' ? prefix : 'fr'
}
