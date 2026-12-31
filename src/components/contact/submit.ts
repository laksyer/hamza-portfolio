import { profile } from '../../data/profile'
import { contactService } from '../../data/contact'

export type SubmitResult = 'sent' | 'error' | 'limited' | 'pending' | 'uncertain'

export async function submitContact(form: FormData, signal: AbortSignal): Promise<SubmitResult> {
  const field = (name: string) => String(form.get(name) ?? '').trim()
  if (field('_honey')) return 'error'
  if (!contactService.accessKey) return 'pending'
  const message = {
    access_key: contactService.accessKey,
    name: [field('prenom'), field('nom')].filter(Boolean).join(' '),
    prenom: field('prenom'), nom: field('nom'), email: field('email'),
    telephone: field('telephone'), objet: field('objet'), message: field('message'),
    subject: `Portfolio ${profile.name} | Nouveau message`,
    from_name: `Portfolio ${profile.name}`,
    botcheck: false,
  }
  if (!message.prenom || !message.nom || !message.message || !message.email ||
      /[\r\n]/.test(message.email)) return 'error'
  try {
    const response = await fetch(contactService.endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      mode: 'cors', credentials: 'omit', redirect: 'error',
      referrerPolicy: 'strict-origin-when-cross-origin',
      body: JSON.stringify(message), signal,
    })
    if (response.status === 429) return 'limited'
    if (response.status === 401 || response.status === 403) return 'pending'
    if (!response.ok) return 'error'
    const data: unknown = await response.json()
    if (!data || typeof data !== 'object') return 'uncertain'
    if ('success' in data && data.success === true) return 'sent'
    if ('success' in data && data.success === false) return 'error'
    return 'uncertain'
  } catch {
    return 'uncertain'
  }
}
