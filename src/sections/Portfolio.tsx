import { type Bay } from '../data/workshop'
import { motion } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { copy, type Language } from '../i18n'
import { profile } from '../data/profile'
import { Skills } from './Skills'
import { PortfolioProjects } from '../components/projects/PortfolioProjects'
import { Cv } from '../components/ui/Links'
import { PortfolioContact } from '../components/contact/PortfolioContact'
import { About } from './About'
import { PortfolioExperience } from './PortfolioExperience'
import { Education } from './Education'
import { Method } from './Method'

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -5% 0px' },
  transition: { duration: .45 }
}

export function Portfolio({ lang, only }: {lang: Language, only?: Bay}) {
  const t = copy[lang]
  const show = (id: Bay) => !only || only === id
  const anchor = (id: Bay) => only ? undefined : id
  return <>
    {show('about') && <section id={anchor('about')} className="block-section about-section">
      <About lang={lang}/>
    </section>}
    {show('skills') && <section id={anchor('skills')} className="block-section">
      <div className="wrap">
        <h2>{t.skills}</h2>
        <Skills lang={lang}/>
      </div>
    </section>}
    {show('experience') && <PortfolioExperience key={`experience-${lang}`} locale={lang} id={only ? null : 'experience'}/>}
    {show('projects') && <PortfolioProjects key={`projects-${lang}`} locale={lang} id={only ? null : 'projects'}/>}
    {show('education') && <Education key={`education-${lang}`} locale={lang} id={only ? null : 'education'}/>}
    {show('workflow') && <Method key={`workflow-${lang}`} locale={lang} id={only ? null : 'workflow'}/>}
    {show('contact') && <section id={anchor('contact')} className="block-section contact-section">
      <motion.div {...reveal} className="wrap">
        <PortfolioContact locale={lang}>
          <Cv lang={lang}/>{!only && <a className="flex gap-2" href="#home">{t.top}<ArrowUp/></a>}
        </PortfolioContact>
      </motion.div>
    </section>}
    {!only && <footer className="wrap signature"><strong>{profile.name}</strong><span>{t.role}</span></footer>}
  </>
}
