import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, type LucideIcon } from 'lucide-react'
import type { Language } from '../../data/projects'
import { caseStrings } from '../../i18n/projectCaseStudies'

type DemoControls = { step: number; advance: () => void; pause: () => void }
type Props = {
  lang: Language
  title: string
  labels: string[]
  descriptions: string[]
  icons: LucideIcon[]
  actionLabels?: string[]
  children: (controls: DemoControls) => ReactNode
}

const preference = typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)')
const readPreference = () => preference?.matches ?? true
function watchPreference(notify: () => void) {
  preference?.addEventListener('change', notify)
  return () => preference?.removeEventListener('change', notify)
}

// Local UI state only. Playback is opt-in and stops under reduced motion.
export function DemoShell({ lang, title, labels, descriptions, icons, actionLabels, children }: Props) {
  const t = caseStrings[lang]
  const reduced = useSyncExternalStore(watchPreference, readPreference, () => true)
  const id = useId()
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)
  const last = step === labels.length - 1
  const playing = running && !reduced && !last
  const ControlIcon = last ? RotateCcw : playing ? Pause : Play

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => setStep(value => Math.min(value + 1, labels.length - 1)), 4200)
    return () => window.clearTimeout(timer)
  }, [playing, step, labels.length])

  function choose(value: number) {
    setRunning(false)
    setStep(value)
  }

  return <div className="case-demo" role="group" aria-labelledby={id} data-playing={playing}>
    <div className="case-demo-heading">
      <div><span className="case-eyebrow">{t.simulation}</span><h5 id={id}>{title}</h5></div>
      <div className="case-demo-controls">
        <button type="button" onClick={() => choose(Math.max(0, step - 1))} disabled={step === 0}
          aria-label={t.previous}><ArrowLeft size={17} aria-hidden/></button>
        {!reduced && <button type="button" onClick={() => {
          if (last) setStep(0)
          setRunning(!playing)
        }}><ControlIcon size={16} aria-hidden/>{last ? t.replay : playing ? t.pause : t.play}</button>}
        <button type="button" onClick={() => choose(last ? 0 : step + 1)} aria-label={last ? t.replay : t.next}>
          {last ? <RotateCcw size={17} aria-hidden/> : <ArrowRight size={17} aria-hidden/>}
        </button>
      </div>
    </div>
    <p className="case-demo-note">{t.simulationNote}</p>
    <ol className="case-demo-steps" style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}>
      {labels.map((label, i) => {
        const Icon = icons[i]
        return <li key={label} data-passed={i <= step}>
          {i > 0 && <svg className="case-connector" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 12H94M87 7L94 12L87 17" fill="none" vectorEffect="non-scaling-stroke"/>
          </svg>}
          <button type="button" onClick={() => choose(i)} aria-current={i === step ? 'step' : undefined} aria-controls={id + '-panel'}
            aria-label={`${t.step} ${i + 1} — ${label}`}>
            <span className="case-step-symbol"><Icon size={20} aria-hidden/></span><span>{label}</span>
          </button>
        </li>
      })}
    </ol>
    <div className="case-demo-workspace" id={id + '-panel'}>
      <div className="case-demo-stage">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} className="case-demo-interface"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }} exit={{ opacity: reduced ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : .18 }}>
          {children({ step, advance: () => choose(last ? 0 : step + 1), pause: () => setRunning(false) })}
        </motion.div>
      </AnimatePresence>
      {actionLabels && <button type="button" className="case-demo-action" onClick={() => choose(last ? 0 : step + 1)}>
        {actionLabels[step]}<ArrowRight size={17} aria-hidden/>
      </button>}
      </div>
      <div className="case-demo-explanation" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <span className="case-eyebrow">{t.step} <bdi>{step + 1} / {labels.length}</bdi></span>
        <h5>{labels[step]}</h5><p>{descriptions[step]}</p>
      </div>
    </div>
  </div>
}
