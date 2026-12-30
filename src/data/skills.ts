export type SkillLanguage = 'en' | 'fr'
export type SkillDomainId = 'web' | 'seo' | 'automation'
type Localized = Record<SkillLanguage, string>
export type ConceptIcon = 'code' | 'search' | 'link' | 'file' | 'map' | 'globe' | 'shop' | 'audit' | 'sparkles' | 'chart' | 'database' | 'cloud' | 'workflow' | 'gauge' | 'design' | 'coffee'
export type Skill = { name: Localized, logo?: string, icon?: ConceptIcon, mark?: string }
export type SkillGroup = { id: string, title: Localized, icon: ConceptIcon, items: Skill[] }
type SkillSection = { title?: Localized, groups: SkillGroup[] }
type SkillDomain = { id: SkillDomainId, title: Localized, intro: Localized, sections: SkillSection[] }

const local = (en: string, fr = en): Localized => ({ en, fr })
const brand = (name: string, logo: string): Skill => ({ name: local(name), logo })
const concept = (en: string, fr: string, icon: ConceptIcon): Skill => ({ name: local(en, fr), icon })
// Text marks keep tools identifiable when the installed icon collection has no brand asset.
const mark = (name: string, text: string): Skill => ({ name: local(name), mark: text })
const group = (id: string, en: string, fr: string, icon: ConceptIcon, items: Skill[]): SkillGroup =>
  ({ id, title: local(en, fr), icon, items })

export const skillDomains: SkillDomain[] = [
  {
    id: 'web', title: local('Web Development', 'Développement Web'),
    intro: local('Languages, frameworks and tools for building and delivering web experiences.',
      'Langages, frameworks et outils pour concevoir et mettre en ligne des expériences web.'),
    sections: [{ groups: [
      group('frontend', 'Front-end', 'Front-end', 'code', [
        brand('HTML5', 'SiHtml5'), brand('CSS3', 'SiCss'), brand('JavaScript', 'SiJavascript'), brand('TypeScript', 'SiTypescript')
      ]),
      group('frameworks', 'Frameworks & libraries', 'Frameworks et bibliothèques', 'code', [
        brand('React', 'SiReact'), brand('Vue.js', 'SiVuedotjs'), brand('Angular', 'SiAngular'),
        brand('Next.js', 'SiNextdotjs'), brand('Nuxt.js', 'SiNuxt'), brand('Svelte', 'SiSvelte'), brand('jQuery', 'SiJquery')
      ]),
      group('js-tools', 'JavaScript libraries & tools', 'Bibliothèques et outils JavaScript', 'code', [
        brand('Axios', 'SiAxios'), brand('Redux', 'SiRedux'), brand('GSAP', 'SiGsap'),
        brand('Three.js', 'SiThreedotjs'), brand('Framer Motion', 'SiFramer'), brand('Lodash', 'SiLodash')
      ]),
      group('css-ui', 'CSS & UI frameworks', 'Frameworks CSS et UI', 'design', [
        brand('Bootstrap', 'SiBootstrap'), brand('Tailwind CSS', 'SiTailwindcss'), brand('Bulma', 'SiBulma'), brand('Material UI', 'SiMui')
      ]),
      group('backend', 'Back-end languages & runtimes', 'Langages et environnements back-end', 'code', [
        brand('PHP', 'SiPhp'), brand('Node.js', 'SiNodedotjs'), brand('Python', 'SiPython'), mark('Java', 'Java'),
        mark('C#', 'C#'), brand('Ruby', 'SiRuby'), brand('Go', 'SiGo')
      ]),
      group('backend-frameworks', 'Back-end frameworks', 'Frameworks back-end', 'code', [
        brand('Laravel', 'SiLaravel'), brand('Symfony', 'SiSymfony'), brand('Spring Boot', 'SiSpringboot'),
        brand('Express.js', 'SiExpress'), brand('NestJS', 'SiNestjs'), brand('Django', 'SiDjango'),
        brand('Flask', 'SiFlask'), brand('FastAPI', 'SiFastapi'), brand('ASP.NET Core', 'SiDotnet'),
        concept('REST APIs', 'API REST', 'link')
      ]),
      group('databases', 'Databases', 'Bases de données', 'database', [
        concept('SQL', 'SQL', 'database'), brand('MySQL', 'SiMysql'), brand('PostgreSQL', 'SiPostgresql'),
        brand('SQLite', 'SiSqlite'), mark('Oracle Database', 'ORCL'), mark('SQL Server', 'SQL'),
        brand('MariaDB', 'SiMariadb')
      ]),
      group('cms', 'CMS & e-commerce', 'CMS et e-commerce', 'shop', [
        brand('WordPress', 'SiWordpress'), brand('Shopify', 'SiShopify'), brand('Elementor', 'SiElementor')
      ]),
      group('devops', 'DevOps & operating systems', 'DevOps et systèmes d’exploitation', 'code', [
        brand('Docker', 'SiDocker'), brand('Linux', 'SiLinux'), brand('npm', 'SiNpm'), brand('Composer', 'SiComposer')
      ]),
      group('version-control', 'Version control', 'Gestion de versions', 'code', [
        brand('Git', 'SiGit'), brand('GitHub', 'SiGithub'), brand('GitLab', 'SiGitlab'), brand('Bitbucket', 'SiBitbucket')
      ]),
      group('cloud', 'Cloud & hosting', 'Cloud et hébergement', 'cloud', [
        mark('AWS', 'AWS'), mark('Microsoft Azure', 'AZ'), brand('Google Cloud', 'SiGooglecloud'),
        brand('Hostinger', 'SiHostinger'), brand('Vercel', 'SiVercel'), brand('Netlify', 'SiNetlify')
      ]),
      group('design', 'Design tools', 'Outils de design', 'design', [
        brand('Figma', 'SiFigma'), mark('Adobe Photoshop', 'Ps'), mark('Adobe Illustrator', 'Ai'), mark('Canva', 'Canva')
      ])
    ] }]
  },
  {
    id: 'seo', title: local('SEO & Digital Performance', 'SEO et performance digitale'),
    intro: local('Search visibility, technical foundations and the tools used to measure website performance.',
      'Visibilité sur les moteurs de recherche, bases techniques et outils de mesure des performances web.'),
    sections: [
      { title: local('SEO expertise', 'Expertise SEO'), groups: [
        group('on-page', 'On-Page SEO', 'SEO on-page', 'file', [
          concept('Keyword Optimization', 'Optimisation des mots-clés', 'search'),
          concept('Meta Titles', 'Balises title', 'file'), concept('Meta Descriptions', 'Méta-descriptions', 'file'),
          concept('Heading Structure H1–H6', 'Structure des titres H1–H6', 'file'),
          concept('Internal Linking', 'Maillage interne', 'link')
        ]),
        group('off-page', 'Off-Page SEO', 'SEO off-page', 'link', [
          concept('Backlinks', 'Liens entrants', 'link'), concept('Netlinking', 'Netlinking', 'link'),
          concept('Link Building', 'Acquisition de liens', 'link')
        ]),
        group('technical', 'Technical SEO', 'SEO technique', 'code', [
          concept('XML Sitemaps', 'Sitemaps XML', 'file'), concept('Robots.txt', 'Robots.txt', 'file'),
          concept('Canonical URLs', 'URL canoniques', 'link'), concept('Indexing', 'Indexation', 'search'),
          concept('301 Redirects', 'Redirections 301', 'link')
        ]),
        group('local', 'Local SEO', 'SEO local', 'map', [
          brand('Google Business Profile', 'SiGoogle'), brand('Google Maps', 'SiGooglemaps'),
          concept('Local Keywords', 'Mots-clés locaux', 'map')
        ]),
        group('international', 'International SEO', 'SEO international', 'globe', [
          concept('Multilingual SEO', 'SEO multilingue', 'globe'), concept('Hreflang', 'Hreflang', 'code')
        ]),
        group('ecommerce', 'E-commerce SEO', 'SEO e-commerce', 'shop', [
          concept('Product SEO', 'SEO des produits', 'shop'), concept('Category SEO', 'SEO des catégories', 'shop'),
          concept('Product Schema', 'Balisage Product', 'code')
        ]),
        group('content', 'Content SEO', 'SEO de contenu', 'file', [
          concept('Copywriting', 'Rédaction web', 'file'), concept('Content Strategy', 'Stratégie de contenu', 'file'),
          concept('Keyword Research', 'Recherche de mots-clés', 'search')
        ]),
        group('auditing', 'SEO auditing', 'Audit SEO', 'audit', [
          concept('Technical Audits', 'Audits techniques', 'audit'), concept('Competitor Analysis', 'Analyse concurrentielle', 'chart'),
          concept('Keyword Analysis', 'Analyse des mots-clés', 'search')
        ]),
        group('search-optimization', 'Search optimization', 'Optimisation pour la recherche', 'sparkles', [
          concept('AEO (Answer Engine Optimization)', 'AEO (optimisation pour les moteurs de réponses)', 'sparkles'),
          concept('GEO (Generative Engine Optimization)', 'GEO (optimisation pour les moteurs génératifs)', 'sparkles')
        ])
      ] },
      { title: local('SEO tools & analytics', 'Outils SEO et analytique'), groups: [
        group('monitoring', 'Search monitoring', 'Suivi de la visibilité', 'search', [
          brand('Google Search Console', 'SiGooglesearchconsole'), mark('Bing Webmaster Tools', 'Bing')
        ]),
        group('analytics', 'Analytics', 'Analytique', 'chart', [
          brand('Google Analytics 4', 'SiGoogleanalytics'), brand('Google Tag Manager', 'SiGoogletagmanager'),
          brand('Looker Studio', 'SiLooker')
        ]),
        group('seo-tools', 'SEO tools', 'Outils SEO', 'audit', [
          brand('Semrush', 'SiSemrush'), mark('Ahrefs', 'Ah'), mark('Ubersuggest', 'UB'),
          mark('Screaming Frog', 'SF'), mark('Moz', 'Moz')
        ]),
        group('keywords', 'Keyword research', 'Recherche de mots-clés', 'search', [
          brand('Google Trends', 'SiGoogle'), brand('Google Keyword Planner', 'SiGoogleads'), mark('AnswerThePublic', 'ATP')
        ]),
        group('wordpress-seo', 'WordPress SEO', 'SEO WordPress', 'file', [
          brand('Yoast SEO', 'SiYoast'), mark('Rank Math', 'RM'), mark('AIOSEO', 'AIO')
        ]),
        group('structured', 'Structured data', 'Données structurées', 'code', [
          concept('Schema.org', 'Schema.org', 'code'), concept('JSON-LD', 'JSON-LD', 'code'), brand('Rich Results Test', 'SiGoogle')
        ]),
        group('performance', 'Performance analysis', 'Analyse des performances', 'gauge', [
          brand('Google PageSpeed Insights', 'SiPagespeedinsights'), brand('Lighthouse', 'SiLighthouse'), mark('GTmetrix', 'GT')
        ]),
        group('optimization', 'Web optimization', 'Optimisation web', 'gauge', [
          concept('Core Web Vitals', 'Core Web Vitals', 'gauge'), concept('WebP', 'WebP', 'file'),
          concept('Lazy Loading', 'Chargement différé', 'file'), concept('Caching', 'Mise en cache', 'database'), concept('CDN', 'CDN', 'cloud')
        ]),
        group('delivery', 'Caching & delivery', 'Cache et diffusion', 'cloud', [
          brand('WP Rocket', 'SiWprocket'), mark('LiteSpeed Cache', 'LS'), brand('Cloudflare', 'SiCloudflare')
        ])
      ] }
    ]
  },
  {
    id: 'automation', title: local('Automation', 'Automatisation'),
    intro: local('Platforms for connecting steps and simplifying repeatable tasks.',
      'Des plateformes pour relier des étapes et simplifier les tâches répétitives.'),
    sections: [{ groups: [
      group('platforms', 'Automation platforms', 'Plateformes d’automatisation', 'workflow', [
        brand('n8n', 'SiN8n'), brand('Make', 'SiMake'), mark('Microsoft Power Automate', 'PA')
      ])
    ] }]
  }
]

export const skillsCopy = {
  en: {
    title: 'Expertise & Skills', groups: 'groups', showAll: 'Expand all', collapseAll: 'Collapse all',
    illustration: 'Illustrative workflow', workflow: 'From an event to an outcome',
    workflowNote: 'A process illustration. Each step represents a role within a workflow.',
    stages: [
      ['Trigger', 'An event starts the flow.'], ['Processing', 'Information is prepared.'],
      ['Action', 'A task is carried out.'], ['Result', 'The output is available.']
    ]
  },
  fr: {
    title: 'Expertise & Compétences', groups: 'groupes', showAll: 'Tout développer', collapseAll: 'Tout réduire',
    illustration: 'Exemple de fonctionnement', workflow: 'D’un événement à un résultat',
    workflowNote: 'Une illustration de processus. Chaque étape représente un rôle dans un flux de travail.',
    stages: [
      ['Déclencheur', 'Un événement lance le flux.'], ['Traitement', 'Les données sont préparées.'],
      ['Action', 'Une tâche est exécutée.'], ['Résultat', 'La sortie est disponible.']
    ]
  }
}

export function label(skill: Skill, lang: SkillLanguage) {
  return skill.name[lang]
}
