import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Copy, Download, Mail } from 'lucide-react'
import Github from '@icons-pack/react-simple-icons/icons/SiGithub'
import { profile, education } from '../../data/profile'
import { projects } from '../../data/projects'
import { experienceEntries, experienceLabel } from '../../data/experience'
import { label, skillDomains } from '../../data/skills'
import { copy, type Language } from '../../i18n'

function Linkedin() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6M10 9v10h3v-5q0-2.5 2-2.5t1.8 2.5v5H20v-6q0-4.3-3.8-4.3-2 0-3.2 1.7V9z"/>
  </svg>
}

function EmailContact({ lang }: { lang: Language }) {
  const t = copy[lang]
  const [status, setStatus] = useState<'copied' | 'copyFailed' | null>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('copyFailed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(null), 3200)
  }

  return <span className="email-contact">
    <a href={'mailto:' + profile.email}><Mail size={20} aria-hidden/>{profile.email}</a>
    <button type="button" onClick={copyEmail} title={t.copyEmail} aria-label={t.copyEmail}>
      {status === 'copied' ? <Check size={17} aria-hidden/> : <Copy size={16} aria-hidden/>}
    </button>
    <span role="status">{status && t[status]}</span>
  </span>
}

export function Socials({ lang, contact = false }: { lang: Language, contact?: boolean }) {
  return <div className="socials">
    <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={20} aria-hidden/>GitHub</a>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin/>LinkedIn</a>
    {contact && <EmailContact lang={lang}/>}
  </div>
}

// Generate a standalone, printable copy from the same content as the page.
function resume(lang: Language) {
  const t = copy[lang]
  const rows = [
    profile.name, t.role, profile.email, profile.linkedin, profile.github, t.intro,
    t.nav.experience,
    ...experienceEntries.flatMap(job => [job.text[lang].role + ' · ' + experienceLabel(job.company, lang),
      experienceLabel(job.date, lang), ...job.text[lang].description]),
    t.skills, ...skillDomains.flatMap(domain => [domain.title[lang], ...domain.sections.flatMap(section => section.groups.map(group => group.title[lang] + ' — ' + group.items.map(i => label(i, lang)).join(', ')))]),
    t.projects, ...projects.map(p => p.name + ' — ' + p.text[lang].summary + ' (' + p.tools.join(', ') + ')'),
    t.education, ...education.map(e => e.degree[lang] + ' · ' + e.school)
  ]
  const body = rows.filter(Boolean).map(line => {
    const tag = line === profile.name ? 'h1' : [t.nav.experience,t.skills,t.projects,t.education].includes(line) ? 'h2' : 'p'
    const text = line.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
    if (line === profile.email) return '<p><a href="mailto:'+text+'">'+text+'</a></p>'
    if (line === profile.github || line === profile.linkedin) {
      return '<p><a href="'+text+'" target="_blank" rel="noopener noreferrer">'+text+'</a></p>'
    }
    return '<'+tag+'>'+text+'</'+tag+'>'
  }).join('')
  return 'data:text/html;charset=utf-8,' + encodeURIComponent(
    '<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><title>CV</title><style>body{max-width:46rem;margin:2em auto;padding:0 1em;font:14px/1.45 Arial;color:#182032}h2{font-size:18px;color:#254eae;border-bottom:1px solid}p{margin:.35em 0}</style>'+body+'</html>')
}

export function Cv({ lang }: { lang: Language }) {
  const href = useMemo(() => profile.cv || resume(lang), [lang])
  return <a className="btn cv" download={profile.cv ? true : profile.name.replaceAll(' ', '-')+'-'+lang+'.html'} href={href}>
    <Download size={16}/>{copy[lang].cv}
  </a>
}
