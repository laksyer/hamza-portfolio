import { useId, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { skillDomains, skillsCopy, label } from '../data/skills'
import type { SkillDomainId } from '../data/skills'
import { Concept, SkillIcon } from '../components/ui/SkillIcon'
import { AutomationFlow } from './AutomationFlow'
import type { Language } from '../i18n'
import '../styles/skills.css'

const initialGroups = (id: SkillDomainId) =>
  skillDomains.find(domain => domain.id === id)!.sections.flatMap(section => section.groups).slice(0, 2).map(group => group.id)

export function Skills({ lang }: { lang: Language }) {
  const uid = useId()
  const [selected, setSelected] = useState<SkillDomainId>('web')
  const [expanded, setExpanded] = useState<string[]>(() => initialGroups('web'))
  const reduced = useReducedMotion()
  const t = skillsCopy[lang]
  const domain = skillDomains.find(item => item.id === selected)!
  const groups = domain.sections.flatMap(section => section.groups)
  const allOpen = groups.every(group => expanded.includes(group.id))

  function select(id: SkillDomainId) {
    if (id === selected) return
    setSelected(id)
    setExpanded(initialGroups(id))
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowRight') next = (index + 1) % 3
    else if (event.key === 'ArrowLeft') next = (index + 2) % 3
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = 2
    else return
    event.preventDefault()
    const id = skillDomains[next].id
    select(id)
    document.getElementById(uid + '-tab-' + id)?.focus()
  }

  return <div className="expertise-tabs">
    <div className="domain-tabs" role="tablist" aria-label={t.title}>
      {skillDomains.map((item, index) =>
        <motion.button key={item.id} type="button" role="tab"
          id={uid + '-tab-' + item.id} aria-controls={uid + '-panel'}
          aria-selected={selected === item.id} tabIndex={selected === item.id ? 0 : -1}
          onClick={() => select(item.id)} onKeyDown={event => navigate(event, index)}
          whileHover={reduced ? undefined : { y: -2 }} transition={{ duration: .18 }}>
          <span className="domain-index">0{index + 1}</span>
          <span>{item.title[lang]}</span>
          <ArrowUpRight size={18} aria-hidden/>
        </motion.button>)}
    </div>
    <motion.div key={selected} id={uid + '-panel'} role="tabpanel"
      tabIndex={0} aria-labelledby={uid + '-tab-' + selected}
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .24 }}>
      <div className="domain-intro">
        <p>{domain.intro[lang]}</p>
        {selected !== 'automation' && <button type="button"
          onClick={() => setExpanded(allOpen ? [] : groups.map(group => group.id))}>
          {allOpen ? t.collapseAll : t.showAll}
        </button>}
      </div>
      {domain.sections.map((section, index) => <div className="expertise-section" key={index}>
        {section.title && <h3 className="expertise-subheading">{section.title[lang]}</h3>}
        <div className="expertise-groups">
          {section.groups.map(group => {
            const open = expanded.includes(group.id)
            const Heading = section.title ? 'h4' : 'h3'
            return <div className="expertise-group" key={group.id}>
              <Heading>
                <button type="button" aria-expanded={open} aria-controls={uid + '-' + group.id}
                  onClick={() => setExpanded(current => open ? current.filter(id => id !== group.id) : [...current, group.id])}>
                  <Concept name={group.icon}/>
                  <span>{group.title[lang]}</span>
                  <small>{String(group.items.length).padStart(2, '0')}</small>
                  <ChevronDown size={17} className="group-chevron" aria-hidden/>
                </button>
              </Heading>
              <div id={uid + '-' + group.id} hidden={!open}>
                <ul className="expertise-items">
                  {group.items.map(item => <motion.li key={item.name.en}
                    whileHover={reduced ? undefined : { x: 3 }} transition={{ duration: .18 }}>
                    <SkillIcon skill={item}/><span>{label(item, lang)}</span>
                  </motion.li>)}
                </ul>
              </div>
            </div>
          })}
        </div>
      </div>)}
      {selected === 'automation' && <AutomationFlow lang={lang}/>}
    </motion.div>
  </div>
}
