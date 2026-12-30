import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { portfolioSeo } from './seo.ts'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), portfolioSeo(
    loadEnv(mode, '.').VITE_SITE_URL || 'https://laksyerhamza.pages.dev'
  )],
  build: { rolldownOptions: { input: ['index.html', 'en/index.html', 'fr/index.html'] } },
}))
