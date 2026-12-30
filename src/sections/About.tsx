import { useId } from 'react'
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Code2, ChartNoAxesCombined, Workflow, GraduationCap } from 'lucide-react'
import { aboutCopy, aboutDegree } from '../i18n/about'
import type { Language } from '../i18n'
import '../styles/about.css'

const icons = [Code2, ChartNoAxesCombined, Workflow]

function emphasize(text: string, phrases: string[]) {
  const parts: ReactNode[] = []
  let remaining = text
  while (remaining) {
    const next = phrases
      .map(word => ({ word, index: remaining.indexOf(word) }))
      .filter(match => match.index >= 0)
      .sort((a, b) => a.index - b.index)[0]
    if (!next) {
      parts.push(remaining)
      break
    }
    parts.push(remaining.slice(0, next.index),
      <strong key={parts.length}>{next.word}</strong>)
    remaining = remaining.slice(next.index + next.word.length)
  }
  return parts
}

export function About({ lang }: { lang: Language }) {
  const t = aboutCopy[lang]
  const uid = useId()
  const reduced = useReducedMotion()
  const reveal = {
    hidden: { opacity: 0, y: reduced ? 0 : 14 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : .48 } }
  }
  const sequence = {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : .09 } }
  }

  return <div className="wrap about-layout">
    <motion.div className="about-introduction" variants={sequence}
      initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: .15 }}>
      <motion.p variants={reveal} className="about-label">{t.label}</motion.p>
      <motion.h2 variants={reveal} className="about-headline">
        <span>{t.headline[0]}</span>{' '}
        <em>{t.headline[1]}</em>
      </motion.h2>
      <div className="about-description">
        {t.paragraphs.map(paragraph =>
          <motion.p variants={reveal} key={paragraph}>{emphasize(paragraph, t.highlights)}</motion.p>)}
      </div>
      <motion.aside variants={reveal} className="about-degree" aria-label={t.educationLabel}>
        <span className="degree-icon"><GraduationCap size={29} strokeWidth={1.5} aria-hidden/></span>
        <div>
          <p lang="fr">{aboutDegree}</p>
          <span>{t.recognition}</span>
        </div>
      </motion.aside>
    </motion.div>
    <motion.aside className="about-expertise" aria-labelledby={uid}
      variants={sequence} initial={reduced ? false : 'hidden'} whileInView="visible"
      viewport={{ once: true, amount: .15 }}>
      <motion.h3 id={uid} variants={reveal}>{t.expertiseTitle}</motion.h3>
      <ol>
        {t.areas.map((area, index) => {
          const Icon = icons[index]
          return <motion.li key={area.id} variants={reveal}>
            <motion.article className="about-area"
              initial="rest" whileHover={reduced ? undefined : 'hover'}
              variants={{ rest: { y: 0 }, hover: { y: -4 } }}
              transition={{ duration: .22 }}>
              <div className="about-area-top">
                <span className="about-number" aria-hidden>0{index + 1}</span>
                <motion.span className="about-area-icon"
                  variants={reduced ? undefined : { rest: { rotate: 0, y: 0 }, hover: { rotate: -7, y: -2 } }}
                  transition={{ duration: .25 }}>
                  <Icon size={29} strokeWidth={1.5} aria-hidden/>
                </motion.span>
              </div>
              <h4>{area.title}</h4>
              <p>{area.description}</p>
            </motion.article>
          </motion.li>
        })}
      </ol>
    </motion.aside>
  </div>
}
