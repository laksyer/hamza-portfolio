import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

type Props = { src: string; alt: string; caption: string; closeLabel: string; onDismiss: () => void }

export function ScreenshotLightbox({ src, alt, caption, closeLabel, onDismiss }: Props) {
  const modal = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = modal.current
    if (!node) return
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    // Use the native top layer so the parent project's scroll area cannot clip the image.
    node.showModal()
    return () => {
      if (node.open) node.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={modal} className="passevent-lightbox" aria-label={alt}
    onClose={event => event.stopPropagation()}
    onCancel={event => { event.preventDefault(); event.stopPropagation(); onDismiss() }}
    onKeyDown={event => {
      event.stopPropagation()
      if (event.key === 'Tab') {
        event.preventDefault()
        modal.current?.querySelector('button')?.focus()
      }
    }}
    onClick={event => { if (event.target === event.currentTarget) onDismiss() }}>
    <button type="button" className="passevent-lightbox-close" aria-label={closeLabel}
      onClick={onDismiss} autoFocus><X size={22} aria-hidden/></button>
    <figure><img src={src} alt={alt}/><figcaption>{caption}</figcaption></figure>
  </dialog>
}
