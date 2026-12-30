import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Zap, SlidersHorizontal, Play, CircleCheck } from 'lucide-react'
import { skillsCopy } from '../data/skills'
import type { Language } from '../i18n'

const icons = [Zap, SlidersHorizontal, Play, CircleCheck]

export function AutomationFlow({ lang }: { lang: Language }) {
  const t = skillsCopy[lang]
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { amount: .25 })
  const reduced = useReducedMotion()

  return <div ref={ref} className={'automation-flow' + (visible && !reduced ? ' running' : '')}>
    <p className="flow-caption">{t.illustration}</p>
    <h3>{t.workflow}</h3>
    <ol>
      {t.stages.map(([title, text], i) => {
        const Icon = icons[i]
        return <motion.li key={title}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .3, delay: reduced ? 0 : i * .07 }}>
          <div className="flow-node"><Icon size={24} aria-hidden/></div>
          <h4>{title}</h4><p>{text}</p>
          {i !== 3 && <span className="flow-connection" aria-hidden><i/></span>}
        </motion.li>
      })}
    </ol>
    <p className="flow-note">{t.workflowNote}</p>
  </div>
}
