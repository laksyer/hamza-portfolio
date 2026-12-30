import { useId, useRef } from 'react'
import { motion } from 'motion/react'
import { ChevronDown, GraduationCap } from 'lucide-react'
import { academicEntries } from '../data/education'
import { journeyCopy, type JourneyLocale } from '../i18n/journey'
import { useJourneyProgress, useJourneyReducedMotion } from '../hooks/useJourneyMotion'
import '../styles/education.css'

export function Education({ locale, id = 'education' }: { locale: JourneyLocale; id?: string | null }) {
  const t = journeyCopy[locale]
  const uid = useId()
  const timeline = useRef<HTMLOListElement>(null)
  const progress = useJourneyProgress(timeline)
  const reduced = useJourneyReducedMotion()
  return <section id={id ?? undefined} className="block-section academic-section" lang={locale}
    dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby={`${uid}-title`}>
    <div className="wrap academic-layout">
      <motion.div className="academic-intro" initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: reduced ? 0 : .45 }}>
        <p className="journey-eyebrow">{t.academic}</p>
        <h2 id={`${uid}-title`}>{t.education}</h2>
        <p className="academic-statement">{t.educationIntro}</p>
        <GraduationCap className="academic-mark" size={46} strokeWidth={1} aria-hidden/>
      </motion.div>
      <ol className="academic-timeline" ref={timeline}>
        <li className="academic-track" aria-hidden><motion.span style={{ scaleY: reduced ? 1 : progress }}/></li>
        {academicEntries.map((entry, index) => <motion.li key={entry.id}
          className={`academic-stop${entry.current ? ' is-current' : ''}`}
          initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .15 }} transition={{ duration: reduced ? 0 : .45, delay: reduced ? 0 : index * .04 }}>
          <span className="academic-point" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
          <details className="academic-card" open={entry.current || undefined}>
            <summary>
              <span className="academic-meta">
                {entry.current && <span className="academic-status"><i aria-hidden/>{t.current}</span>}
                {entry.years && <span className="academic-years" dir="ltr">{entry.years}</span>}
                {entry.level && <span>{entry.level[locale]}</span>}
              </span>
              <span className="academic-heading">
                <span className="academic-degree" lang={entry.id === 'licence' ? 'fr' : locale}>{entry.title[locale]}</span>
                <ChevronDown size={18} className="academic-chevron" aria-hidden/>
              </span>
              {entry.institution && <span className="academic-school">
                {entry.logo && <span className="academic-logo"><img src={entry.logo.src} width={entry.logo.width}
                  height={entry.logo.height} alt={entry.logo.name} loading="lazy" decoding="async"/></span>}
                <span>{entry.institution}</span>
              </span>}
            </summary>
            <div className="academic-details">
              <p className="academic-detail-label">{t.domains}</p>
              <p>{entry.description[locale]}</p>
              {entry.cvTitle && <p className="academic-cv-title">{t.cvTitle} : <span lang="fr">{entry.cvTitle}</span></p>}
            </div>
          </details>
        </motion.li>)}
      </ol>
    </div>
  </section>
}
