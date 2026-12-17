import { motion } from 'motion/react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Mouse } from 'lucide-react'
import { profile } from '../data/profile'
import { copy, type Language } from '../i18n'
import { LanyardBadge } from '../badge/LanyardBadge'
import { Socials } from '../components/ui/Links'

export function Hero({ lang }: { lang: Language }) {
  const t = copy[lang]
  const [first, last] = profile.name.split(' ')
  return <section id="home">
    <div className="wrap hero">
      <motion.div className="pitch" initial={{opacity:0, y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
        <p className="eyebrow">{t.role}</p>
        <h1>{first}<br/>{last}<motion.span initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>.</motion.span></h1>
        <p className="intro">{t.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#workshop">{t.work}<ArrowDownRight/></a>
          <a className="btn" href="#contact">{t.talk}<ArrowUpRight/></a>
        </div>
        <Socials lang={lang}/>
      </motion.div>
      <div className="stage">
        <LanyardBadge name={profile.name} technologies={profile.stack} role={t.role} alt={t.portrait}/>
        <div className="annotation" aria-hidden>
          <svg width="74" height="46" viewBox="0 0 74 46" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M70 40Q30 45 7 5M6 17L6 4L19 8"/>
          </svg>{t.drag}
        </div>
      </div>
      <a href="#workshop" className="scroll"><Mouse size={17}/>{t.scroll}<ArrowDown size={14}/></a>
    </div>
  </section>
}
