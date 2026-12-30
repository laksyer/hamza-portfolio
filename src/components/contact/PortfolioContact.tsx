import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { contactCopy } from '../../i18n/contact'
import type { Language } from '../../i18n'
import { Socials } from '../ui/Links'
import { submitContact } from './submit'
import type { SubmitResult } from './submit'
import './contact.css'

const fields = [
  { name: 'prenom', type: 'text', autoComplete: 'given-name', max: 80 },
  { name: 'nom', type: 'text', autoComplete: 'family-name', max: 80 },
  { name: 'email', type: 'email', autoComplete: 'email', max: 254 },
  { name: 'telephone', type: 'tel', autoComplete: 'tel', max: 32 },
  { name: 'objet', type: 'text', autoComplete: 'off', max: 150 },
  { name: 'message', type: 'textarea', autoComplete: 'off', max: 4000 },
] as const

type Field = typeof fields[number]['name']
type Errors = Partial<Record<Field, 'invalid' | 'required'>>
type Status = 'idle' | 'sending' | SubmitResult
type Props = { locale: Language }

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 19 19 5M5 5h14v14" />
  </svg>
}

export function ContactForm({ locale }: Props) {
  const t = contactCopy[locale]
  const uid = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const controller = useRef<AbortController | null>(null)
  const busy = status === 'sending'

  useEffect(() => () => {
    controller.current?.abort()
    controller.current = null
  }, [])

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // A ref also blocks two submissions within the same React render.
    if (controller.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const found: Errors = {}
    let first: HTMLInputElement | HTMLTextAreaElement | null = null
    for (const { name } of fields) {
      const control = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
      if (control.required && !control.value.trim()) found[name] = 'required'
      else if (name === 'email' && control.validity.typeMismatch) found[name] = 'invalid'
      if (!first && found[name]) first = control
    }
    setErrors(found)
    if (first) {
      setStatus('idle')
      first.focus()
      return
    }
    const abort = new AbortController()
    controller.current = abort
    setStatus('sending')
    const timer = window.setTimeout(() => abort.abort(), 18000)
    try {
      const result = await submitContact(data, abort.signal)
      if (controller.current !== abort) return
      if (result === 'sent') form.reset()
      setStatus(result)
    } finally {
      window.clearTimeout(timer)
      if (controller.current === abort) controller.current = null
    }
  }

  return <form className="hlc-form" lang={locale} onSubmit={send} noValidate
    method="post" aria-label={t.formLabel} aria-describedby={uid + '-hint'} aria-busy={busy}>
    <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
    <p className="hlc-hint" id={uid + '-hint'}>{t.requiredHint}</p>
    <fieldset disabled={busy}>
      <legend className="sr-only">{t.formLabel}</legend>
      {fields.map(({ name, type, autoComplete, max }) => {
        const optional = name === 'telephone' || name === 'objet'
        const error = errors[name]
        const id = uid + '-' + name
        const common = {
          name, id, autoComplete, maxLength: max, required: !optional,
          dir: type === 'email' || type === 'tel' ? 'ltr' : 'auto',
          'aria-invalid': Boolean(error), 'aria-describedby': error ? id + '-error' : undefined,
          onChange() {
            if (status !== 'idle' && !busy) setStatus('idle')
            if (error) setErrors(prev => ({ ...prev, [name]: undefined }))
          },
        }
        return <div className={'hlc-field hlc-' + name} key={name}>
          <label htmlFor={id}>{t[name]}{optional
            ? <span> ({t.optional})</span>
            : <span className="hlc-required" aria-hidden="true"> *</span>}</label>
          {type === 'textarea'
            ? <textarea {...common} rows={4} placeholder={t.hint} />
            : <input {...common} type={type} />}
          {error && <span className="hlc-invalid" id={id + '-error'}>{t[error]}</span>}
        </div>
      })}
    </fieldset>
    <div className="hlc-actions">
      <button type="submit" disabled={busy}>{busy ? t.sending : t.send}<Arrow /></button>
      <small>{t.privacy}</small>
    </div>
    <p className="hlc-response" role="status" aria-live="polite" aria-atomic="true" data-result={status}>
      {status !== 'idle' ? <span key={status}>{t[status]}</span> : null}
    </p>
  </form>
}

// The parent owns #contact; the Workshop can reuse this without a second anchor.
// Theme colors inherit from the existing root data-theme attribute.
export function PortfolioContact({ locale, children }: Props & { children?: ReactNode }) {
  const t = contactCopy[locale]
  return <div className="hlc hlc-inner" lang={locale}>
    <div className="hlc-intro">
      <p className="hlc-kicker">{t.label}</p>
      <h2>{t.title}<em>{t.accent}</em></h2>
      <p className="hlc-description">{t.intro}</p>
      <Socials lang={locale} contact/>
      <div className="hlc-extra">{children}</div>
    </div>
    <ContactForm locale={locale}/>
  </div>
}
