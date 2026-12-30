import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ClipboardList, MailCheck, ScanLine, Printer, ZoomIn, X } from 'lucide-react'
import type { Language } from '../../data/projects'
import { caseStrings } from '../../i18n/projectCaseStudies'
import formImage from './images/passevent-gddays-formulaire.png'
import emailImage from './images/passevent-gddays-email.webp'
import scanImage from './images/passevent-gddays-scan.webp'
import badgeImage from './images/passevent-gddays-badge.webp'

const images = [formImage, emailImage, scanImage, badgeImage]
const icons = [ClipboardList, MailCheck, ScanLine, Printer]

export function PassEventCase({ lang }: { lang: Language }) {
  const t = caseStrings[lang]
  const id = useId()
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const enlarge = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const stepButtons = useRef<Array<HTMLButtonElement | null>>([])
  useEffect(() => {
    if (lightbox === null) return
    const restore = document.activeElement instanceof HTMLElement ? document.activeElement : enlarge.current
    close.current?.focus()
    return () => {
      restore?.focus({ preventScroll: true })
    }
  }, [lightbox])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % images.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + images.length - 1) % images.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = images.length - 1
    else return
    event.preventDefault()
    setActive(next)
    stepButtons.current[next]?.focus()
  }

  return <div className="passevent-case" aria-labelledby={`${id}-title`}>
    <div className="passevent-case-heading">
      <div><span className="case-eyebrow">{t.passCaseCapture}</span><h5 id={`${id}-title`}>{t.passTitle}</h5></div>
      <span className="passevent-event-context">{t.passCaseEvent}</span>
    </div>
    <ol className="passevent-steps" aria-label={t.passTitle}>
      {t.passCaseSteps.map((label, index) => {
        const Icon = icons[index]
        return <li key={label} data-active={active === index} data-complete={index < active}>
          <button ref={node => { stepButtons.current[index] = node }} type="button"
            aria-current={active === index ? 'step' : undefined} aria-controls={`${id}-panel`}
            aria-label={`${index + 1}. ${label}`} onClick={() => setActive(index)}
            onKeyDown={event => navigate(event, index)}>
            <span className="passevent-step-index">0{index + 1}</span>
            <Icon size={21} strokeWidth={1.5} aria-hidden/>
            <span className="passevent-step-label">{label}</span>
          </button>
        </li>
      })}
    </ol>
    <div className="passevent-flow" aria-label={t.passTitle}>
      {t.passCaseFlow.map((label, index) => <span key={label}>
        {index > 0 && <ArrowRight size={16} aria-hidden/>}{label}
      </span>)}
    </div>
    <div className="passevent-proof" id={`${id}-panel`} aria-live="polite" aria-atomic="true">
      <div className="passevent-proof-copy">
        <span className="case-eyebrow">{t.step} <bdi>{active + 1} / {images.length}</bdi></span>
        <h6>{t.passCaseSteps[active]}</h6>
        <p>{t.passCaseDescriptions[active]}</p>
        {active === 3 && <p className="passevent-privacy">{t.passCasePrivacy}</p>}
        <div className="passevent-proof-nav">
          <button type="button" onClick={() => setActive(Math.max(0, active - 1))} disabled={active === 0} aria-label={t.passCasePrevious}>
            <ArrowLeft size={17} aria-hidden/>{t.passCasePrevious}
          </button>
          <button type="button" onClick={() => setActive(Math.min(images.length - 1, active + 1))} disabled={active === images.length - 1} aria-label={t.passCaseNext}>
            {t.passCaseNext}<ArrowRight size={17} aria-hidden/>
          </button>
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure key={active} className="passevent-proof-image"
          initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : .2 }}>
          <button ref={enlarge} type="button" onClick={() => setLightbox(active)} aria-label={`${t.passCaseOpen} — ${t.passCaseSteps[active]}`}>
            <img src={images[active]} alt={`${t.passCaseSteps[active]} — ${t.passCaseCaptions[active]}`}
              loading={active === 0 ? 'eager' : 'lazy'} decoding="async"/>
            <span className="passevent-zoom"><ZoomIn size={17} aria-hidden/>{t.passCaseOpen}</span>
          </button>
          <figcaption><span>{t.passCaseCapture}</span><span>{t.passCaseCaptions[active]}</span></figcaption>
        </motion.figure>
      </AnimatePresence>
    </div>
    <AnimatePresence>
      {lightbox !== null && <motion.div className="passevent-lightbox" role="dialog" aria-modal="true"
        aria-label={`${t.passCaseSteps[lightbox]} — ${t.passCaseCapture}`} tabIndex={-1}
        initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : .16 }}
        onKeyDown={event => {
          if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setLightbox(null) }
          if (event.key === 'Tab') { event.preventDefault(); event.stopPropagation(); close.current?.focus() }
        }} onClick={event => { if (event.target === event.currentTarget) setLightbox(null) }}>
        <button ref={close} type="button" className="passevent-lightbox-close" aria-label={t.passCaseClose}
          onClick={() => setLightbox(null)}><X size={22} aria-hidden/></button>
        <figure>
          <img src={images[lightbox]} alt={`${t.passCaseSteps[lightbox]} — ${t.passCaseCaptions[lightbox]}`}/>
          <figcaption>{t.passCaseCaptions[lightbox]}{lightbox === 3 ? ` ${t.passCasePrivacy}` : ''}</figcaption>
        </figure>
      </motion.div>}
    </AnimatePresence>
  </div>
}
