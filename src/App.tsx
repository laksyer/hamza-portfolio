import { Workshop } from './workshop/Workshop'
import { MotionConfig } from 'motion/react'
import { Header } from './components/layout/Header'
import { usePreferences } from './hooks/usePreferences'
import { Hero } from './sections/Hero'
import { Portfolio } from './sections/Portfolio'
import './App.css'
import './styles/workshop.css'
import './styles/identity.css'
import './styles/hero.css'

export default function App() {
  const preferences = usePreferences()
  return <MotionConfig reducedMotion="user">
    <Header {...preferences}/>
    <main id="main">
      <Hero lang={preferences.lang}/>
      <Workshop key={preferences.lang + preferences.light} lang={preferences.lang} light={preferences.light}/>
      <Portfolio lang={preferences.lang}/>
    </main>
  </MotionConfig>
}
