import { CodeXml } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useRef } from 'react'
import portrait from './portrait.svg'
import { Hardware } from './Hardware'
import './badge.css'

type BadgeProps = {
  name: string
  role: string
  technologies: readonly string[]
  alt: string
  image?: string
}

export function LanyardBadge({ name, role, technologies, alt, image = portrait }: BadgeProps) {
  const reduced = useReducedMotion()
  const holder = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  // Aim the strap back toward its suspension point above the viewport.
  const angle = useTransform(() => {
    const height = holder.current?.offsetHeight ?? 470
    const length = Math.max(90, window.innerHeight * .55 - height / 2 + y.get() + 90)
    return -Math.atan2(x.get(), length) * 180 / Math.PI
  })

  return (
    <motion.div className="lanyard"
      initial={reduced ? false : { y: '-110vh' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 78, damping: 13 }}
    >
      <motion.div ref={holder} drag dragSnapToOrigin
        dragMomentum={!reduced}
        dragTransition={{ bounceStiffness: 240, bounceDamping: reduced ? 34 : 16 }}
        style={{ x, y, touchAction: 'none' }}
        className="relative cursor-grab select-none active:cursor-grabbing"
      >
        <Hardware angle={angle} />
        <motion.article className="holder"
          animate={{ rotate: reduced ? 0 : [-2.3, 2.3, -2.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={reduced ? undefined : { scale: 1.025, transition: { duration: .2 } }}
          whileDrag={reduced ? undefined : { scale: 1.045, transition: { duration: .15 } }}
        >
          <div className="insert">
            <div className="mast">
              <svg viewBox="0 0 320 160" preserveAspectRatio="none" aria-hidden>
                {Array.from({ length: 34 }, (_, i) => (
                  <path key={i} d={`M-5 ${35+i*4} C95 ${175+i*2} 204 ${-60+i*6} 325 ${87+i*2}`} />
                ))}
              </svg>
              <CodeXml size="10cqw" strokeWidth={2.6} aria-hidden />
              <span>DEV PASS</span>
            </div>
            <img className="portrait" src={image} alt={alt} draggable={false} />
            <p className="badge-name">{name}</p>
            <p>{role}</p>
            <ul>
              {technologies.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
            <footer>
              <div className="barcode" aria-hidden />
              <span>{name.split(' ').map(word => word[0]).join('')}-001</span>
            </footer>
          </div>
        </motion.article>
      </motion.div>
    </motion.div>
  )
}
