import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpLeft, ArrowUpRight, Building2, Code2, Languages } from 'lucide-react'
import { experienceEntries, experienceLabel, type ExperienceEntry } from '../data/experience'
import { experienceCopy, experienceLanguage, experienceLanguages, type ExperienceLanguage } from '../i18n/experience'
import '../styles/experience.css'

type ExperienceProps = {
  locale?: string
  theme?: 'dark' | 'light'
  id?: string | null
  className?: string
}

function CompanyMark({ entry, lang }: { entry: ExperienceEntry; lang: ExperienceLanguage }) {
  const [failed, setFailed] = useState(false)
  const logo = failed ? undefined : entry.logo
  const Icon = entry.id === 'freelance' ? Code2 : Building2
  return <span className={'hlx-brand' + (logo ? '' : ' hlx-brand-placeholder')} data-surface={logo?.surface}>
    {logo ? <img src={logo.src} width={logo.width} height={logo.height} loading="lazy" decoding="async"
      alt={`${experienceCopy[lang].logo} ${experienceLabel(entry.company, lang)}`} onError={() => setFailed(true)}/>
      : <Icon size={27} strokeWidth={1.5} aria-hidden/>}
  </span>
}

export function PortfolioExperience({ locale = 'fr', theme, id = 'experience', className = '' }: ExperienceProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<ExperienceLanguage | null>(null)
  const lang = selectedLanguage ?? experienceLanguage(locale)
  const t = experienceCopy[lang]
  const uid = useId()
  const reduced = useReducedMotion()
  const Arrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight
  const reveal = {
    initial: reduced ? false as const : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .12 },
    transition: { duration: reduced ? 0 : .45 },
  }

  return <section id={id ?? undefined} aria-labelledby={uid + '-title'} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}
    data-hlx-theme={theme} className={('block-section hlx-section ' + className).trim()}>
    <div className="wrap hlx-inner">
      <motion.div {...reveal} className="hlx-heading">
        <h2 id={uid + '-title'}>{t.title}</h2>
        <fieldset className="hlx-languages">
          <legend className="sr-only">{t.language}</legend>
          <Languages size={17} aria-hidden/>
          <div dir="ltr">
            {experienceLanguages.map(option => <button type="button" key={option.code}
              lang={option.code} aria-label={option.name} aria-pressed={lang === option.code}
              aria-controls={uid + '-list'} onClick={() => setSelectedLanguage(option.code)}>
              {option.label}
            </button>)}
          </div>
        </fieldset>
      </motion.div>
      <ol className="hlx-list" role="list" id={uid + '-list'} key={lang}>
        {experienceEntries.map(entry => {
          const { role, location, description } = entry.text[lang]
          const name = experienceLabel(entry.company, lang)
          const date = experienceLabel(entry.date, lang)
          return <motion.li {...reveal} className="hlx-row" key={entry.id} data-company={entry.id}>
            <div className="hlx-meta">
              <span className="hlx-date">{date}</span>
              <span className="hlx-location">{location}</span>
            </div>
            <div className="hlx-work">
              <CompanyMark entry={entry} lang={lang}/>
              <h3>{entry.url ? <a href={entry.url} target="_blank" rel="noopener noreferrer">
                <bdi>{name}</bdi><Arrow size={17} aria-hidden/>
              </a> : <bdi>{name}</bdi>}</h3>
              <p className="hlx-role">{role}</p>
            </div>
            <div className="hlx-details">
              {description.map(line => <p key={line}>{line}</p>)}
            </div>
          </motion.li>
        })}
      </ol>
    </div>
  </section>
}
