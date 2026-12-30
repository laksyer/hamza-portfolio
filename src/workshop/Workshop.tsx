import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, List, X } from 'lucide-react'
import { bays, workshop } from '../data/workshop'
import type { Language } from '../i18n'
import { Portfolio } from '../sections/Portfolio'
import type { Crane } from './scene'

type Mode = 'loading' | 'ready' | 'fallback'

export function Workshop({ lang, light }: { lang: Language, light: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const crane = useRef<Crane | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const returnTo = useRef<number | null>(null)
  const locked = useRef(false)
  const [mode, setMode] = useState<Mode>('loading')
  const [moving, setMoving] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const t = workshop[lang]

  const select = useCallback(async (index: number) => {
    if (locked.current) return
    locked.current = true
    returnTo.current = index
    setMoving(true)
    const scene = crane.current
    if (scene) {
      host.current?.parentElement?.scrollIntoView({ block: 'nearest' })
      await scene.travel(index, false)
      // Don't steal focus if the visitor navigated away during the lift.
      if (!host.current) return
      const rect = host.current?.getBoundingClientRect()
      if (!rect || rect.bottom < 80 || rect.top >= innerHeight) {
        await scene.travel(index, true)
        locked.current = false
        returnTo.current = null
        setMoving(false)
        return
      }
    }
    setMoving(false)
    setActive(index)
  }, [])

  useEffect(() => {
    const container = host.current!
    let alive = true
    function fallback() {
      if (!alive) return
      crane.current?.dispose()
      crane.current = null
      setMode('fallback')
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (navigator.hardwareConcurrency <= 2) return fallback()
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('webgl2', { antialias: true, alpha: false })
      if (!context) return fallback()
      import('./scene').then(({ createScene }) => {
        if (!alive) return
        crane.current = createScene(container, canvas, context, lang, light, select, fallback)
        setMode('ready')
      }).catch(fallback)
    }, { rootMargin: '50px' })
    observer.observe(container)
    return () => {
      alive = false
      observer.disconnect()
      crane.current?.dispose()
      crane.current = null
      locked.current = false
    }
  }, [lang, light, select])

  useEffect(() => {
    if (active !== null) {
      dialog.current?.showModal()
      dialog.current?.scrollTo(0, 0)
    } else if (!moving && returnTo.current !== null) {
      document.getElementById("bay-" + returnTo.current)?.focus({ preventScroll: true })
      returnTo.current = null
    }
  }, [active, moving])


  async function close() {
    if (active === null) return
    setActive(null)
    setMoving(true)
    if (crane.current) await crane.current.travel(active, true)
    locked.current = false
    setMoving(false)

  }

  return <section id="workshop" aria-labelledby="workshop-title">
    <div className="wrap">
      <div className="shop-heading">
        <h2 id="workshop-title">{t.title}</h2>
        <a href="#about"><List size={18}/>{t.list}</a>
      </div>
      <p role="status">{moving ? t.moving : mode === 'fallback' ? t.fallback : mode === 'loading' ? t.loading : t.choose}</p>
      <div className="warehouse-scroll" hidden={mode === 'fallback'}>
        <div className="warehouse" ref={host} aria-hidden="true"/>
      </div>
      <div className="bay-controls">
        {bays.map((bay, i) => <button key={bay.id} id={'bay-'+i} disabled={moving}
          aria-haspopup="dialog" onClick={() => select(i)}>
          <i style={{ background: bay.color }}/>{bay[lang]}
        </button>)}
      </div>
      <dialog ref={dialog} onClose={close} aria-label={active === null ? t.title : bays[active][lang]}>
        <div className="dialog-bar">
          <button onClick={() => dialog.current?.close()}><ArrowLeft size={18}/>{t.close}</button>
          <button aria-label={t.close} onClick={() => dialog.current?.close()}><X/></button>
        </div>
        {active !== null && <Portfolio lang={lang} only={bays[active].id}/>}
      </dialog>
    </div>
  </section>
}
