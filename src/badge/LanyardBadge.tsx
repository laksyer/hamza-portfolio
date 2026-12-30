import { animate, motion, useMotionValue } from 'motion/react'
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import photo from '../assets/hamza-laksyer.webp'
import { Hardware } from './Hardware'
import './badge.css'

const preference = matchMedia('(prefers-reduced-motion: reduce)')
function watchPreference(notify: () => void) {
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}

type BadgeProps = { slogan: string, hint: string, label: string, alt: string }
type Drag = { id: number, start: number, angle: number, radius: number, min: number, max: number }

export function LanyardBadge({ slogan, hint, label, alt }: BadgeProps) {
  const reduced = useSyncExternalStore(watchPreference, () => preference.matches)
  const drag = useRef<Drag | null>(null)
  const moved = useRef(false)
  const swing = useRef<HTMLDivElement>(null)
  const [used, setUsed] = useState(false)
  const angle = useMotionValue(0)
  const mottoId = useId()

  useEffect(() => {
    if (reduced) angle.jump(0)
    return () => angle.stop()
  }, [angle, reduced])

  function settle(velocity: number) {
    if (reduced) angle.jump(0)
    else animate(angle, 0, { type: 'spring', stiffness: 76, damping: 9, velocity })
  }

  function release() {
    if (!drag.current) return
    drag.current = null
    settle(Math.max(-55, Math.min(55, angle.getVelocity())))
  }

  return <div className="badge-stage">
    <motion.div ref={swing} className="swing" style={{ rotate: angle }}
      initial={reduced ? false : { y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 110, damping: 17 }}>
      <Hardware/>
      <button className="holder" type="button" aria-label={label} aria-describedby={mottoId}
        onPointerDown={e => {
          const arm = swing.current
          if (!arm || !e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          moved.current = false
          angle.stop()
          // Measure clearance at the bottom corners of the pendulum.
          const stage = arm.parentElement!.getBoundingClientRect()
          const pivot = stage.left + arm.offsetLeft + arm.offsetWidth / 2
          const lean = parseFloat(getComputedStyle(arm).getPropertyValue('--lean'))
          const limit = (space: number) => Math.min(14, Math.max(lean,
            (space - arm.offsetWidth / 2 - 6) / arm.offsetHeight * 180 / Math.PI))
          drag.current = {
            id: e.pointerId, start: e.clientX, angle: angle.get(),
            radius: arm.offsetHeight - e.currentTarget.offsetHeight / 2,
            min: -limit(window.innerWidth - pivot) - lean, max: limit(pivot - stage.left) - lean
          }
        }}
        onPointerMove={e => {
          const grip = drag.current
          if (!grip || grip.id !== e.pointerId) return
          const dx = e.clientX - grip.start
          if (Math.abs(dx) > 4 && !moved.current) {
            moved.current = true
            setUsed(true)
          }
          const next = grip.angle - Math.atan2(dx, grip.radius) * 180 / Math.PI
          angle.set(Math.max(grip.min, Math.min(grip.max, next)))
        }}
        onLostPointerCapture={release}
        onClick={e => { if (!drag.current && (!moved.current || e.detail === 0)) settle(-52) }}
        onKeyDown={e => {
          if (drag.current) return
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            settle(e.key === 'ArrowLeft' ? 36 : -54)
          }
        }}>
        <span className="print">
          <img src={photo} alt={alt} fetchPriority="high" draggable={false} width="1122" height="1402"/>
          <span className="foot">
            <b id={mottoId}>{slogan}</b>
            <span className="bars" aria-hidden/>
          </span>
        </span>
      </button>
    </motion.div>
    {!used && <span className="cue" aria-hidden>
      <svg viewBox="0 0 66 40" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round">
        <path d="M63 35Q23 44 6 4M3 18 5 3 20 10"/>
      </svg>{hint}
    </span>}
  </div>
}
