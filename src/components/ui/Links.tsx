import { Download, Mail } from 'lucide-react'
import Github from '@icons-pack/react-simple-icons/icons/SiGithub'
import { profile, education, experience, projects } from '../../data/profile'
import { label, skills } from '../../data/skills'
import { copy, month, type Language } from '../../i18n'

function Linkedin() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6M10 9v10h3v-5q0-2.5 2-2.5t1.8 2.5v5H20v-6q0-4.3-3.8-4.3-2 0-3.2 1.7V9z"/>
  </svg>
}

export function Socials({ lang, contact = false }: { lang: Language, contact?: boolean }) {
  const t = copy[lang]
  const links = [
    { name: 'GitHub', url: profile.github, icon: <Github size={20}/> },
    { name: 'LinkedIn', url: profile.linkedin, icon: <Linkedin/> },
    { name: profile.email || t.email, url: profile.email && 'mailto:' + profile.email, icon: <Mail size={20}/> }
  ]
  return <div className="socials">{links.slice(0, contact ? 3 : 2).map(({name,url,icon}) =>
    url ? <a key={name} href={url}>{icon}{name}</a> :
      <span key={name} title={t.missing}>{icon}{name}<small className={contact ? '' : 'sr-only'}>({t.missing})</small></span>
  )}</div>
}



// Generate a standalone, printable copy from the same content as the page.
function resume(lang: Language) {
  const t = copy[lang]
  const rows = [
    profile.name, t.role, profile.email, profile.linkedin, profile.github, t.intro,
    t.nav.experience,
    ...experience.flatMap(job => [job.title[lang] + ' · ' + job.company, month(job.start,lang), ...job.responsibilities[lang]]),
    t.skills, ...skills.map(group => group[lang] + ' — ' + group.items.map(i => label(i, lang)).join(', ')),
    t.projects, ...projects.map(p => p.name + ' — ' + p.summary[lang] + ' (' + p.stack.join(', ') + ')'),
    t.education, ...education.map(e => e.degree[lang] + ' · ' + e.school)
  ]
  const body = rows.filter(Boolean).map(line => {
    const tag = line === profile.name ? 'h1' : [t.nav.experience,t.skills,t.projects,t.education].includes(line) ? 'h2' : 'p'
    return '<'+tag+'>'+line.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</'+tag+'>'
  }).join('')
  return 'data:text/html;charset=utf-8,' + encodeURIComponent(
    '<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><title>CV</title><style>body{max-width:46rem;margin:2em auto;padding:0 1em;font:14px/1.45 Arial;color:#182032}h2{font-size:18px;color:#254eae;border-bottom:1px solid}p{margin:.35em 0}</style>'+body+'</html>')
}

export function Cv({ lang }: { lang: Language }) {
  return <a className="btn cv" download={profile.cv ? true : 'Hamza-Laksyer-'+lang+'.html'} href={profile.cv || resume(lang)}>
    <Download size={16}/>{copy[lang].cv}
  </a>
}
