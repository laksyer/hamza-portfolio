import { useEffect, useState } from 'react'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { copy, type SectionId } from '../../i18n'
import type { usePreferences } from '../../hooks/usePreferences'
import { Cv } from '../ui/Links'

export function Header({ lang, light, setLang, setLight }: ReturnType<typeof usePreferences>) {
  const t = copy[lang]
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section:not(#education):not(#workflow)')]
    function track() {
      const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive(last ? 'contact' : sections.filter(s => s.getBoundingClientRect().top < innerHeight * .35).pop()?.id ?? 'home')
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])
  return <header className="site-head" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }} onKeyDown={e => {
    if (e.key === 'Escape') {
      setOpen(false)
      document.getElementById('menu-toggle')?.focus()
    }
  }}>
    <a className="skip" href="#main">{t.skip}</a>
    <div className="wrap bar">
      <a className="logo" href="#home" aria-label={t.nav.home} onClick={() => setOpen(false)}>HL<span>.</span></a>
      <nav id="navigation" aria-label={t.menu} className={open ? 'opened' : ''}>
        {(Object.keys(t.nav) as SectionId[]).map(id =>
          <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}
            onClick={() => setOpen(false)}>{t.nav[id]}</a>)}
        <Cv lang={lang}/>
      </nav>
      <div className="controls">
        <button aria-label={lang === 'en' ? 'Français' : 'English'} onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}>
          {lang.toUpperCase()}<ChevronDown size={14}/>
        </button>
        <button aria-label={t.theme} onClick={() => setLight(!light)}>{light ? <Moon/> : <Sun/>}</button>
        <Cv lang={lang}/>
        <button id="menu-toggle" aria-expanded={open} aria-controls="navigation" aria-label={t.menu} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu size={23}/>}
        </button>
      </div>
    </div>
  </header>
}
