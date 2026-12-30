import { useEffect, useId, useRef } from 'react'
import { ArrowUpRight, Layers, X } from 'lucide-react'
import type { Language, Project } from '../../data/projects'
import { strings } from '../../i18n/projects'
import { projectMedia } from './images'
import { caseStudies } from '../../data/projectCaseStudies'
import { caseStrings } from '../../i18n/projectCaseStudies'
import { PassEventCase } from './PassEventCase'
import { EventJourney } from './EventJourney'
import { ProjectGallery } from './ProjectGallery'
import './case-study.css'

export function SiteLink({ project, lang, detail = false }: { project: Project; lang: Language; detail?: boolean }) {
  const example = detail ? project.example : undefined
  const label = example?.label[lang] ?? strings[lang].site
  return <a className="hlp-visit" href={example?.url ?? project.url} target="_blank" rel="noopener noreferrer"
    aria-label={label + ' — ' + project.name}>
    {label}<ArrowUpRight size={17} aria-hidden/>
  </a>
}

function SourceLink({ url, lang }: { url?: string; lang: Language }) {
  if (!url || !URL.canParse(url)) return null
  const parsed = new URL(url)
  if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) return null
  return <a className="hlp-visit hlp-source" href={url} target="_blank" rel="noopener noreferrer">
    {strings[lang].source}<ArrowUpRight size={17} aria-hidden/>
  </a>
}

export function ProjectDetail({ project, lang, dismiss }: { project: Project; lang: Language; dismiss: () => void }) {
  const t = strings[lang]
  const c = caseStrings[lang]
  const study = caseStudies[project.id]
  const entry = project.text[lang]
  const titleId = useId()
  const modal = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const node = modal.current
    if (!node) return
    const previousOverflow = document.documentElement.style.overflow
    if (!node.open) node.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previousOverflow
      if (node.open) node.close()
    }
  }, [])

  function close() {
    modal.current?.close()
    dismiss()
  }

  return <dialog className="hlp-dialog hlp-case-study" aria-labelledby={titleId} ref={modal} lang={lang}
    data-project={project.id}
    dir={lang === 'ar' ? 'rtl' : 'ltr'}
    onKeyDown={event => {
      if (event.key !== 'Tab') return
      const controls = [...event.currentTarget.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), summary, [tabindex="0"]')]
        .filter(control => control.getClientRects().length > 0)
      const first = controls[0]
      const last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first && last) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last && first) {
        event.preventDefault()
        first.focus()
      }
    }}
    onClose={event => event.stopPropagation()}
    onCancel={event => { event.preventDefault(); event.stopPropagation(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="hlp-detail-inner">
      <div className="hlp-detail-head">
        <div><span className="case-eyebrow">{c.study}</span><h3 id={titleId}><bdi>{project.name}</bdi></h3></div>
        <button type="button" className="hlp-close" onClick={close} aria-label={t.close} autoFocus>
          <X size={20} aria-hidden/>
        </button>
      </div>
      <div className="hlp-detail-body">
        <figure className="case-cover">
          <img {...projectMedia[project.id].coverImage} alt={`${t.homepageAlt} ${project.name}`} decoding="async"/>
          <figcaption><span>{entry.discipline}</span><bdi>{new URL(project.url).hostname}</bdi></figcaption>
        </figure>
        <p className="case-lead">{entry.summary}</p>
        <section className="case-section" aria-labelledby={titleId + '-context'}>
          <h4 id={titleId + '-context'}><span aria-hidden="true">01</span>{c.context}</h4>
          <div className="case-introduction">
            <div className="case-copy"><p>{study.context[lang]}</p>
              <h5>{c.approach}</h5><p>{study.approach[lang]}</p></div>
            <aside className="case-contribution"><h5>{t.work}</h5>
              <ul className="hlp-list">{entry.contributions.map(line => <li key={line}>{line}</li>)}</ul>
            </aside>
          </div>
        </section>
        <section className="case-section" aria-labelledby={titleId + '-tech'}>
          <h4 id={titleId + '-tech'}><span aria-hidden="true">02</span>{c.technologies}</h4>
          <div className="case-technologies">
            {study.technologies.map(technology => <article className="case-technology" key={technology.name}>
              <h5><Layers size={17} aria-hidden/><bdi>{technology.name}</bdi></h5>
              <dl>{(['where', 'how', 'why'] as const).map(key => <div key={key}>
                <dt>{c[key]}</dt><dd>{technology[key][lang]}</dd>
              </div>)}</dl>
            </article>)}
          </div>
        </section>
        {(project.id === 'passevent' || project.id === 'tekafrika') &&
          <section className="case-section" aria-labelledby={titleId + '-demo'}>
          <h4 id={titleId + '-demo'}><span aria-hidden="true">03</span>{project.id === 'passevent' ? c.passCaseSection : c.demo}</h4>
          {project.id === 'passevent' ? <PassEventCase lang={lang}/> : <EventJourney lang={lang}/>}
          </section>}
        {project.id !== 'passevent' && <section className="case-section" aria-labelledby={titleId + '-gallery'}>
          <h4 id={titleId + '-gallery'}><span aria-hidden="true">{['passevent', 'tekafrika'].includes(project.id) ? '04' : '03'}</span>{c.gallery}</h4>
          <p className="case-gallery-note">{c.galleryNote}</p>
          <ProjectGallery project={project} lang={lang}/>
        </section>}
        <section className="case-delivery" aria-labelledby={titleId + '-delivery'}>
          <h4 id={titleId + '-delivery'}>{c.delivery}</h4><p>{study.delivery[lang]}</p>
        </section>
        <div className="case-links">
          <SiteLink project={project} lang={lang}/>
          {project.example && <SiteLink project={project} lang={lang} detail/>}
          <SourceLink url={project.source} lang={lang}/>
        </div>
      </div>
    </div>
  </dialog>
}
