import { academicEntries } from './education.ts'
import { journeyCopy, type JourneyLocale } from '../i18n/journey.ts'

export const profile = {
  name: 'Hamza Laksyer',
  stack: ['React', 'JavaScript', 'PHP', 'Laravel'],
  email: 'laksyerhamza@gmail.com', cv: '/Hamza-Laksyer-CV-public.pdf',
  github: 'https://github.com/laksyer',
  linkedin: 'https://www.linkedin.com/in/hamza-laksyer-641925344/',
}

// Keep the printable/no-JavaScript summaries aligned with the visible timeline.
export const education = academicEntries.map(entry => {
  const degree = (lang: JourneyLocale) => [entry.title[lang], entry.level?.[lang],
    entry.current ? journeyCopy[lang].current : entry.years].filter(Boolean).join(' · ')
  return { school: entry.institution ?? '', degree: { fr: degree('fr'), en: degree('en'), ar: degree('ar') } }
})
