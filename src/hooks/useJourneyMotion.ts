import { useLayoutEffect, useSyncExternalStore, type RefObject } from 'react'
import { useMotionValue } from 'motion/react'

const query = typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (notify: () => void) => {
  query?.addEventListener('change', notify)
  return () => query?.removeEventListener('change', notify)
}

// Respond to preference changes immediately, including while a dialog is open.
export function useJourneyReducedMotion() {
  return useSyncExternalStore(subscribe, () => query?.matches ?? true, () => true)
}

// The same sections appear on the page and inside the Workshop's scrollable
// dialog. Track their actual scrolling surface without a global scroll handler.
export function useJourneyProgress(ref: RefObject<HTMLElement | null>) {
  const progress = useMotionValue(0)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const dialog = element.closest('dialog')
    const surface = dialog ?? window
    let frame = 0
    const update = () => {
      frame = 0
      const bounds = element.getBoundingClientRect()
      const viewport = dialog?.getBoundingClientRect()
      const top = viewport?.top ?? 0
      const height = dialog?.clientHeight ?? window.innerHeight
      progress.set(Math.max(0, Math.min(1, (top + height * .45 - bounds.top) / Math.max(1, bounds.height * .92))))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    observer.observe(element)
    if (dialog) observer.observe(dialog)
    surface.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      surface.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [progress, ref])
  return progress
}
