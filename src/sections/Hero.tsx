import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { copy, type Language } from '../i18n'
import { LanyardBadge } from '../badge/LanyardBadge'
import { Socials } from '../components/ui/Links'

function Curves() {
  return <svg className="hero-curves" aria-hidden viewBox="0 0 1440 820" preserveAspectRatio="none" fill="none">
    <defs>
      <linearGradient id="line-fade" gradientUnits="userSpaceOnUse" x1="0" x2="1380">
        <stop offset="0" stopColor="currentColor" stopOpacity="0"/>
        <stop offset=".31" stopColor="currentColor"/>
        <stop offset=".84" stopColor="currentColor"/>
        <stop offset="1" stopColor="currentColor" stopOpacity="0"/>
      </linearGradient>
    </defs>
    {Array.from({ length: 48 }, (_, i) => {
      const t = i / 47
      return <g key={i} stroke="url(#line-fade)" opacity={.28 + .62 * Math.sin(t * Math.PI)}>
        <path className="wide-curve" strokeWidth=".88" d={`M405 ${942-315*t}
          C860 ${825-140*t} 703 ${316-77*t} 1137 ${345-128*t}
          C1285 ${355-145*t} 1420 ${391-268*t} 1505 ${110-420*t}`}/>
        <path className="narrow-curve" strokeWidth="1.7" d={`M-100 ${755-180*t}
          C420 ${610-180*t} 800 ${806-180*t} 1560 ${640-280*t}`}/>
      </g>
    })}
  </svg>
}

export function Hero({ lang }: { lang: Language }) {
  const t = copy[lang]
  const [first, last] = profile.name.split(' ')
  return <section id="home">
    <Curves/>
    <div className="hero-layout">
      <div className="hero-copy">
        <h1>{first} <em>{last}.</em></h1>
        <ul className="services">
          {t.services.map(service => <li key={service}>{service}</li>)}
        </ul>
        <div className="hero-actions">
          <a className="project-cta" href="#projects">{t.work}<ArrowDownRight/></a>
          <a href="#contact">{t.talk}<ArrowUpRight/></a>
        </div>
      </div>
      <LanyardBadge slogan={t.badge} hint={t.drag} label={t.swing} alt={t.portrait}/>
      <Socials lang={lang}/>
    </div>
  </section>
}
