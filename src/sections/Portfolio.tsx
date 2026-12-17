import { workshop, type Bay } from '../data/workshop'
import { motion } from 'motion/react'
import { ArrowUp, Plus } from 'lucide-react'
import { copy, month, type Language } from '../i18n'
import { experience, projects, education } from '../data/profile'
import { skills, label } from '../data/skills'
import { Socials, Cv } from '../components/ui/Links'

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -5% 0px' },
  transition: { duration: .45 }
}

export function Portfolio({ lang, only }: {lang: Language, only?: Bay}) {
  const t = copy[lang]
  const w = workshop[lang]
  const show = (id: Bay) => !only || only === id
  const anchor = (id: Bay) => only ? undefined : id
  return <>
    {show('about') && <section id={anchor('about')} className="block-section">
      <motion.div {...reveal} className="wrap split">
        <h2>{t.about}</h2>
        <div className="story"><p>{t.bio}</p><p>{t.more}</p></div>
      </motion.div>
    </section>}
    {show('skills') && <section id={anchor('skills')} className="block-section">
      <div className="wrap">
        <h2>{t.skills}</h2>
        {skills.map(group => <motion.details {...reveal} key={group.en} open className="group-row">
          <summary>{group[lang]}<Plus/></summary>
          <ul>{group.items.map(item => {
            const Icon = item[1]
            return <li key={item[0]}><Icon size={21} aria-hidden/>{label(item, lang)}</li>
          })}</ul>
        </motion.details>)}
      </div>
    </section>}
    {show('experience') && <section id={anchor('experience')} className="block-section">
      <div className="wrap split">
        <h2>{t.nav.experience}</h2>
        <div>{experience.map(job => <motion.article {...reveal} className="job" key={job.company}>
          <time dateTime={job.start}>{month(job.start, lang)}</time>
          <h3>{job.title[lang]}</h3>
          <p>{job.company}</p>
          <ul>{job.responsibilities[lang].map(text => <li key={text}>{text}</li>)}</ul>
        </motion.article>)}</div>
      </div>
    </section>}
    {show('projects') && <section id={anchor('projects')} className="block-section">
      <div className="wrap">
        <h2>{t.projects}</h2>
        <div className="projects">
          {projects.map(p => <motion.article {...reveal} key={p.name}>
            {p.image ? <img className="art" loading="lazy" src={p.image} alt={p.name+' — '+p.summary[lang]}/> :
              <div className="art"><strong>{p.name}</strong><small>{t.placeholder}</small></div>}
            <p className="stack">{p.stack.join(' / ')}</p>
            <h3>{p.name}</h3>
            <p>{p.summary[lang]}</p>
            <details>
              <summary>{t.details}<Plus/></summary>
              <p>{p.details[lang]}</p>
              {[[t.live,p.live],['GitHub',p.github]].map(([name,url]) => url ?
                <a className="block underline" key={name} href={url}>{name} ↗</a> :
                <small className="block" key={name}>{name} · {t.missing}</small>)}
            </details>
          </motion.article>)}
        </div>
      </div>
    </section>}
    {show('education') && <section id={anchor('education')} className="block-section">
      <motion.div {...reveal} className="wrap split">
        <h2>{t.education}</h2>
        <div>{education.map(e => <article key={e.degree.en}><h3>{e.degree[lang]}</h3><p>{e.school}</p></article>)}</div>
      </motion.div>
    </section>}
    {show('workflow') && <section id={anchor('workflow')} className="block-section">
      <motion.div {...reveal} className="wrap split">
        <h2>{w.workflow}</h2>
        <ol className="steps">{w.steps.map(step => <li key={step}>{step}</li>)}</ol>
      </motion.div>
    </section>}
    {show('contact') && <section id={anchor('contact')} className="block-section">
      <motion.div {...reveal} className="wrap">
        <h2>{t.nav.contact}</h2>
        <p>{t.invitation}</p>
        <Socials lang={lang} contact/>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Cv lang={lang}/>{!only && <a className="flex gap-2" href="#home">{t.top}<ArrowUp/></a>}
        </div>
      </motion.div>
    </section>}
  </>
}
