import { profile } from '../../data/profile'

// The recipient comes only from the site's configuration, never from form data.
const endpoint = 'https://formsubmit.co/ajax/' + profile.email

export type SubmitResult = 'sent' | 'error' | 'limited' | 'pending' | 'uncertain'

export async function submitContact(form: FormData, signal: AbortSignal): Promise<SubmitResult> {
  const field = (name: string) => String(form.get(name) ?? '').trim()
  if (field('_honey')) return 'error'
  const message = {
    prenom: field('prenom'), nom: field('nom'), email: field('email'),
    telephone: field('telephone'), objet: field('objet'), message: field('message'),
    _subject: `Portfolio ${profile.name} | Nouveau message`,
    _template: 'table',
    _honey: '',
  }
  if (!message.prenom || !message.nom || !message.message || !message.email ||
      /[\r\n]/.test(message.email)) return 'error'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      mode: 'cors', credentials: 'omit', redirect: 'error',
      referrerPolicy: 'strict-origin-when-cross-origin',
      body: JSON.stringify(message), signal,
    })
    if (response.status === 429) return 'limited'
    if (!response.ok) return 'error'
    const data: unknown = await response.json()
    if (!data || typeof data !== 'object') return 'uncertain'
    if ('message' in data && typeof data.message === 'string' &&
        /activat(?:ion|e)|confirm your (?:email|form)|confirmation email/i.test(data.message)) return 'pending'
    if ('success' in data && (data.success === true || data.success === 'true')) return 'sent'
    if ('success' in data && (data.success === false || data.success === 'false')) return 'error'
    return 'uncertain'
  } catch {
    return 'uncertain'
  }
}
