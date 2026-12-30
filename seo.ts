import { workshop } from './src/data/workshop.ts'
import type { Plugin } from 'vite'
import { profile, education } from './src/data/profile.ts'
import { projects } from './src/data/projects.ts'
import { experienceEntries, experienceLabel } from './src/data/experience.ts'
import { copy, type Language } from './src/i18n/index.ts'
import { languagePaths as paths } from './src/i18n/routes.ts'

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

// Give non-JavaScript readers the same professional details as the React page.
function summary(lang: Language) {
  const t = copy[lang]
  const other = lang === 'en' ? 'fr' : 'en'
  return `<noscript><main class="wrap">
    <a href="${paths[other]}" lang="${other}">${other === 'fr' ? 'Français' : 'English'}</a>
    <h1>${escapeHtml(profile.name)} — ${t.role}</h1>
    <p>${escapeHtml(t.bio)}</p><p>${escapeHtml(t.more)}</p>
    <h2>${escapeHtml(t.skills)}</h2><p>${t.web} · SEO · ${t.automation} (${t.exploring})</p>
    <p>${escapeHtml(profile.stack.join(', '))}, MySQL, WordPress, Elementor, Git, GitHub, Google Search Console, Google Analytics</p>
    <h2>${t.projects}</h2>
    ${projects.map(p => `<h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.text[lang].summary)}</p>
      <ul>${p.text[lang].contributions.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`).join('')}
    <h2>${t.nav.experience}</h2>
    ${experienceEntries.map(e => `<h3>${escapeHtml(experienceLabel(e.company, lang))}</h3>
      <p>${escapeHtml(experienceLabel(e.date, lang))} — ${escapeHtml(e.text[lang].role)}</p>
      ${e.text[lang].description.map(line => `<p>${escapeHtml(line)}</p>`).join('')}`).join('')}
    <h2>${t.education}</h2>
    ${education.map(e => `<p>${escapeHtml(e.degree[lang])} — ${escapeHtml(e.school)}</p>`).join('')}
    <h2>${workshop[lang].workflow}</h2>
    <ol>${workshop[lang].steps.map(([name, text]) => `<li>${escapeHtml(name)} — ${escapeHtml(text)}</li>`).join('')}</ol>
    <h2>${t.nav.contact}</h2><p>${escapeHtml(t.invitation)}</p>
    <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>
    <a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
  </main></noscript>`
}

export function portfolioSeo(site?: string): Plugin {
  const origin = site ? new URL(site).origin : ''
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      const lang = html.includes('lang="fr"') ? 'fr' : 'en'
      const t = copy[lang]
      const title = escapeHtml(profile.name + ' | ' + t.title)
      const description = escapeHtml(t.description)
      const url = origin + paths[lang]
      // Use the same Vite-resolved asset in the preload and social previews.
      const portrait = html.match(/<link rel="preload" as="image" href="([^"]+)"/)?.[1]
      const photo = origin + (portrait ?? '/hamza-laksyer.jpg')
      const schema = {
        '@context': 'https://schema.org', '@type': 'ProfilePage', inLanguage: lang, url,
        mainEntity: {
          '@type': 'Person', name: profile.name, description: t.description, image: photo,
          knowsAbout: [...profile.stack, 'MySQL', 'WordPress', 'Elementor', 'Technical SEO'],
          sameAs: [profile.github, profile.linkedin].filter(Boolean)
        }
      }
      const metadata = `<title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="author" content="${escapeHtml(profile.name)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    ${origin ? `<link rel="canonical" href="${url}">
    <meta property="og:url" content="${url}">` : ''}
    <link rel="alternate" hreflang="en" href="${origin}${paths.en}">
    <link rel="alternate" hreflang="fr" href="${origin}${paths.fr}">
    <link rel="alternate" hreflang="x-default" href="${origin}/">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'en_US'}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${photo}">
    <meta property="og:image:alt" content="${escapeHtml(t.portrait)}">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image:alt" content="${escapeHtml(t.portrait)}">
    <meta name="twitter:image" content="${photo}">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`
      return html.replace('<!-- metadata -->', () => metadata)
        .replace('<!-- portfolio -->', () => summary(lang))
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt',
        source: 'User-agent: *\nAllow: /\n' + (origin ? 'Sitemap: '+origin+'/sitemap.xml\n' : '') })
      if (!origin) return
      const urls = Object.values(paths).map(path => `<url><loc>${origin}${path}</loc></url>`)
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml',
        source: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>` })
    }
  }
}
