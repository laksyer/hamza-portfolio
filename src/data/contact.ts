// Web3Forms uses a public submission identifier, not a private inbox/API credential.
// Configure it in Cloudflare Pages and .env.local; never commit the actual value.
export const contactService = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? '',
} as const
