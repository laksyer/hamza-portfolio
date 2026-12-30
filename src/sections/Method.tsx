import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { motion, useInView, useMotionValueEvent } from 'motion/react'
import { Search, Network, PenTool, Code2, ChartNoAxesCombined, Workflow, ShieldCheck, Rocket, RotateCcw, ArrowUpRight, Check } from 'lucide-react'
import { methodSteps, methodPillars, type MethodPillar } from '../data/workflow'
import { journeyCopy, type JourneyLocale } from '../i18n/journey'
import { useJourneyProgress, useJourneyReducedMotion } from '../hooks/useJourneyMotion'
import { WorkflowConnectors } from '../components/ui/WorkflowConnectors'
import '../styles/method.css'

const icons = { search: Search, network: Network, design: PenTool, code: Code2, chart: ChartNoAxesCombined, workflow: Workflow, shield: ShieldCheck, rocket: Rocket }
const pillarIcons = { web: Code2, seo: ChartNoAxesCombined, automation: Workflow }

export function Method({ locale, id = 'workflow' }: { locale: JourneyLocale; id?: string | null }) {
  const t = journeyCopy[locale]
  const uid = useId()
  const grid = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const reduced = useJourneyReducedMotion()
  const progress = useJourneyProgress(grid)
  const inView = useInView(grid, { amount: .05 })
  const [scrollStep, setScrollStep] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const active = selected ?? (reduced ? 0 : scrollStep)
  const step = methodSteps[active]
  const Icon = icons[step.icon]
  useMotionValueEvent(progress, 'change', value => {
    setScrollStep(previous => {
      const next = Math.min(7, Math.floor(value * 8))
      return next === previous ? previous : next
    })
  })
  function select(index: number, focus = false) {
    setSelected(index)
    if (focus) grid.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus({ preventScroll: true })
  }
  function openStep(index: number) {
    select(index)
    // Bring the detail into view on narrow screens instead of leaving it below
    // eight nodes. Keyboard users retain uninterrupted arrow-key navigation.
    if (window.matchMedia('(max-width: 540px)').matches) {
      panel.current?.focus({ preventScroll: true })
      panel.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
    }
  }
  function backToSteps() {
    const node = grid.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[active]
    node?.focus({ preventScroll: true })
    node?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'center' })
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    const forward = locale === 'ar' ? 'ArrowLeft' : 'ArrowRight'
    const backward = locale === 'ar' ? 'ArrowRight' : 'ArrowLeft'
    if (event.key === forward || event.key === 'ArrowDown') next = (index + 1) % 8
    else if (event.key === backward || event.key === 'ArrowUp') next = (index + 7) % 8
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = 7
    else return
    event.preventDefault()
    select(next, true)
  }
  return <section id={id ?? undefined} className="block-section method-section" lang={locale}
    dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby={`${uid}-title`} data-moving={inView && !reduced}>
    <div className="wrap">
      <motion.div className="method-heading" initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduced ? 0 : .45 }}>
        <div><p className="journey-eyebrow">{t.methodLabel}</p><h2 id={`${uid}-title`}>{t.method}</h2><p className="method-subtitle">{t.subtitle}</p></div>
        <p className="method-intro">{t.intro}</p>
      </motion.div>
      <ul className="method-pillars" aria-label={t.pillars}>
        {(Object.keys(methodPillars) as MethodPillar[]).map(pillar => {
          const PillarIcon = pillarIcons[pillar]
          return <li key={pillar} data-pillar={pillar}><PillarIcon size={18} strokeWidth={1.5} aria-hidden/>{methodPillars[pillar][locale]}</li>
        })}
      </ul>
      <p className="method-instruction" id={`${uid}-instructions`}>{t.select}</p>
      <div className="method-grid" ref={grid} role="tablist" aria-label={t.steps} aria-describedby={`${uid}-instructions`}>
        <WorkflowConnectors host={grid} progress={progress} reduced={reduced} rtl={locale === 'ar'}/>
        {methodSteps.map((item, index) => {
          const StepIcon = icons[item.icon]
          return <motion.button key={item.id} type="button" role="tab" id={`${uid}-step-${index}`} aria-selected={active === index}
            aria-controls={`${uid}-panel`} tabIndex={active === index ? 0 : -1} className="method-node"
            onClick={() => openStep(index)} onKeyDown={event => navigate(event, index)}
            initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .1 }} transition={{ duration: reduced ? 0 : .4, delay: reduced ? 0 : index % 4 * .05 }}
            whileHover={reduced ? undefined : { y: -3 }}>
            <span className="method-node-top"><span className="method-number">{String(index + 1).padStart(2, '0')}</span><StepIcon size={25} strokeWidth={1.4} aria-hidden/></span>
            <span className="method-node-title">{item.title[locale]}</span>
            <span className="method-node-bottom"><span className="method-pillar-dots" aria-hidden>{item.pillars.map(p => <i key={p} data-pillar={p}/>)}</span><ArrowUpRight size={17} aria-hidden/></span>
          </motion.button>
        })}
      </div>
      <div className="method-cycle"><span>{t.continuous}</span><button type="button" onClick={() => select(0, true)}><RotateCcw size={14} aria-hidden/>{t.loop}</button></div>
      <div ref={panel} id={`${uid}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${uid}-step-${active}`} className="method-panel">
        <motion.div key={step.id} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .24 }}>
          <div className="method-panel-heading">
            <span className="method-panel-icon"><Icon size={28} strokeWidth={1.5} aria-hidden/></span>
            <div><p className="method-panel-counter">{t.step} {String(active + 1).padStart(2, '0')} {t.of} 08</p><h3>{step.title[locale]}</h3></div>
          </div>
          <p className="method-description">{step.description[locale]}</p>
          <div className="method-detail-grid">
            <div><h4>{t.goals}</h4><p>{step.goal[locale]}</p><h4>{t.tools}</h4><ul className="method-tools">{step.tools.map(tool => <li key={tool} dir="auto">{tool}</li>)}</ul><p className="method-tools-note">{t.toolsNote}</p></div>
            <div><h4>{t.actions}</h4><ul className="method-actions">{step.actions.map(action => <li key={action.fr}><Check size={14} aria-hidden/><span>{action[locale]}</span></li>)}</ul><h4>{t.deliverables}</h4><ul className="method-deliverables">{step.deliverables.map(item => <li key={item.fr}>{item[locale]}</li>)}</ul></div>
          </div>
          <button type="button" className="method-back" onClick={backToSteps}><RotateCcw size={14} aria-hidden/>{t.back}</button>
        </motion.div>
      </div>
    </div>
  </section>
}
