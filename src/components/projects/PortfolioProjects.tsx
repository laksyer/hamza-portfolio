import { useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { projects } from '../../data/projects'
import type { Filter, Language, Project } from '../../data/projects'
import { strings } from '../../i18n/projects'
import { projectMedia } from './images'
import { ProjectDetail, SiteLink } from './ProjectDetail'
import './projects.css'

type Props = {
  locale?: string
  theme?: 'dark' | 'light'
  id?: string | null
  className?: string
}

const filters: Filter[] = ['all', 'web', 'seo', 'automation']

export function PortfolioProjects({ locale = 'fr', theme, id = 'projects', className = '' }: Props) {
  const prefix = locale.toLowerCase().split(/[-_]/)[0]
  const lang: Language = prefix === 'en' || prefix === 'ar' ? prefix : 'fr'
  const t = strings[lang]
  const uid = useId()
  const reduced = useReducedMotion()
  const opener = useRef<HTMLButtonElement | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [selection, setSelection] = useState<Project | null>(null)
  const visible = projects.filter(p => filter === 'all' || p.categories.includes(filter))

  function dismiss() {
    setSelection(null)
    opener.current?.focus({ preventScroll: true })
  }

  return <section className={('hlp ' + className).trim()} id={id ?? undefined}
    lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-hlp-theme={theme} aria-labelledby={uid + '-heading'}>
    <div className="wrap hlp-inner">
      <div className="hlp-top">
        <h2 id={uid + '-heading'}>{t.heading}<span aria-hidden="true">.</span></h2>
        <div className="hlp-filters" role="group" aria-label={t.filters}>
          {filters.map(f => <button key={f} type="button" aria-pressed={filter === f}
            aria-controls={uid + '-grid'} onClick={() => setFilter(f)}>
            {t[f]}{f === 'all' && <sup aria-hidden="true">{projects.length}</sup>}
          </button>)}
        </div>
        <span className="hlp-sr" role="status">{t.count} {visible.length}</span>
      </div>
      <div className="hlp-grid" id={uid + '-grid'}>
        {visible.map(project => {
          const entry = project.text[lang]
          return <motion.article key={filter + '-' + project.id} className="hlp-card"
            data-id={project.id} data-featured={project.id === 'tiranstyle'}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }}
            transition={{ duration: reduced ? 0 : .4 }}>
            <div className="hlp-visual">
              <div className="hlp-browser">
                <div className="hlp-chrome" aria-hidden="true" dir="ltr">
                  <span/><span/><span/><small>{new URL(project.url).hostname}</small>
                </div>
                <img {...projectMedia[project.id].coverImage} alt={`${t.homepageAlt} ${project.name}`} loading="lazy" decoding="async"/>
              </div>
            </div>
            <div className="hlp-info">
              <span className="hlp-scope">{entry.discipline}</span>
              <h3><bdi>{project.name}</bdi></h3>
              <p>{entry.summary}</p>
              <div className="hlp-actions">
                <button className="hlp-open" type="button" onClick={event => {
                  opener.current = event.currentTarget
                  setSelection(project)
                }} aria-haspopup="dialog" aria-label={t.details + ' — ' + project.name}>
                  {t.details}<Plus size={18} aria-hidden/>
                </button>
                <SiteLink project={project} lang={lang}/>
              </div>
            </div>
          </motion.article>
        })}
      </div>
    </div>
    {selection && <ProjectDetail key={selection.id} project={selection} lang={lang} dismiss={dismiss}/>}
  </section>
}
