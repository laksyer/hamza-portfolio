import type { ExperienceLanguage } from '../i18n/experience.ts'

// Descriptions and dates supplied in PortfolioExperience.tsx.
type Mission = {
  role: string
  location: string
  description: readonly string[]
}

export type ExperienceEntry = {
  id: string
  logo?: { src: string; width: number; height: number; surface: 'light' | 'dark' }
  company: string | Record<ExperienceLanguage, string>
  url?: string
  date: string | Record<ExperienceLanguage, string>
  text: Record<ExperienceLanguage, Mission>
}

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: 'tekafrika',
    logo: { src: '/companies/tekafrika.png', width: 300, height: 113, surface: 'light' },
    company: 'TekAfrika.tv',
    url: 'https://tekafrika.tv/',
    date: '2026',
    text: {
      fr: {
        role: 'Développeur web · Automatisation & IA',
        location: 'Rabat · Sur site',
        description: [
          'Création d’un filtre PHP dans Elementor pour séparer automatiquement les événements à venir des événements passés selon leur date de début.',
          'Publication d’articles en français et en arabe sur WordPress, avec une mise en page adaptée au sens de lecture.',
        ],
      },
      en: {
        role: 'Web Developer · Automation & AI',
        location: 'Rabat · On-site',
        description: [
          'An Elementor filter written in PHP automatically sorts events into upcoming and past listings based on their start dates.',
          'French and Arabic articles on WordPress use layouts adapted for left-to-right and right-to-left reading.',
        ],
      },
      ar: {
        role: 'مطوّر ويب · الأتمتة والذكاء الاصطناعي',
        location: 'الرباط · حضوري',
        description: [
          'برمجة فلتر بلغة PHP في Elementor لتصنيف الفعاليات تلقائياً إلى قادمة وسابقة حسب تاريخ بدايتها.',
          'نشر مقالات بالعربية والفرنسية على ووردبريس، وتكييف تنسيق الصفحات مع اتجاه القراءة في كل لغة.',
        ],
      },
    },
  },
  {
    id: 's4u',
    logo: { src: '/companies/s4u.svg', width: 298, height: 176, surface: 'light' },
    company: 'S4U · Services For You',
    url: 'https://s4u.ma/',
    date: '2026',
    text: {
      fr: {
        role: 'Développeur web · SEO & performance',
        location: 'Rabat · Sur site',
        description: [
          'Optimisation des titres et des métadescriptions des pages de services de S4U.ma. Suivi des requêtes et de l’indexation dans Google Search Console.',
          'Diagnostic des lenteurs sur mobile et ordinateur, puis désactivation de l’extension WordPress en cause.',
        ],
      },
      en: {
        role: 'Web Developer · SEO & Performance',
        location: 'Rabat · On-site',
        description: [
          'Optimization of page titles and meta descriptions for S4U.ma services. Search query and indexing analysis in Google Search Console.',
          'Mobile and desktop load-time analysis to identify and disable the WordPress plugin responsible for slow pages.',
        ],
      },
      ar: {
        role: 'مطوّر ويب · تحسين الظهور في البحث وأداء الموقع',
        location: 'الرباط · حضوري',
        description: [
          'تحسين عناوين صفحات الخدمات وأوصافها على موقع S4U.ma، ومتابعة عبارات البحث وفهرسة الصفحات عبر Google Search Console.',
          'تحليل أوقات التحميل على الهاتف والحاسوب لتحديد إضافة ووردبريس التي تسببت في بطء الموقع وتعطيلها.',
        ],
      },
    },
  },
  {
    id: 'freelance',
    company: { fr: 'Freelance', en: 'Freelance', ar: 'عمل حر' },
    date: { fr: 'Depuis janvier 2026', en: 'Since January 2026', ar: 'منذ يناير 2026' },
    text: {
      fr: {
        role: 'Développeur full-stack · SEO, automatisation & IA',
        location: 'Maroc · À distance',
        description: [
          'Création de sites WordPress et développement de boutiques en ligne avec React et Laravel, du catalogue au suivi des commandes.',
          'Audits SEO, automatisation de tâches répétitives et exploration de l’IA pour repérer les erreurs avant publication.',
        ],
      },
      en: {
        role: 'Full-Stack Developer · SEO, Automation & AI',
        location: 'Morocco · Remote',
        description: [
          'I build WordPress sites and develop online stores with React and Laravel, from product catalogs to order tracking.',
          'I audit websites for SEO, automate repetitive tasks and explore how AI can catch errors before publication.',
        ],
      },
      ar: {
        role: 'مطوّر ويب متكامل · تحسين محركات البحث والأتمتة والذكاء الاصطناعي',
        location: 'المغرب · عن بُعد',
        description: [
          'إنشاء مواقع ووردبريس وتطوير متاجر إلكترونية باستخدام React وLaravel، من عرض المنتجات إلى تتبّع الطلبات.',
          'تدقيق المواقع لتحسين ظهورها في نتائج البحث، وأتمتة المهام المتكررة واستكشاف استخدام الذكاء الاصطناعي لرصد الأخطاء قبل النشر.',
        ],
      },
    },
  },
  {
    id: 'martech',
    logo: { src: '/companies/martech.png', width: 3973, height: 943, surface: 'dark' },
    company: 'MarTech Conseils',
    date: { fr: 'Août – octobre 2025', en: 'Aug – Oct 2025', ar: 'غشت – أكتوبر 2025' },
    text: {
      fr: {
        role: 'Développeur full-stack · Stage',
        location: 'Rabat · Hybride',
        description: [
          'Analyse des besoins et développement d’une application de gestion des étages et des espaces avec React, Laravel et MySQL.',
          'Création et maintenance d’une plateforme de prise de rendez-vous avec suivi des réservations et des demandes clients.',
        ],
      },
      en: {
        role: 'Full-Stack Developer · Internship',
        location: 'Rabat · Hybrid',
        description: [
          'Gathered requirements and built an application for managing floors and spaces using React, Laravel and MySQL.',
          'Developed and maintained an appointment platform for tracking bookings and customer requests.',
        ],
      },
      ar: {
        role: 'مطوّر ويب متكامل · تدريب',
        location: 'الرباط · هجين',
        description: [
          'تحليل المتطلبات وتطوير تطبيق لإدارة الطوابق والمساحات باستخدام React وLaravel وMySQL.',
          'تطوير منصة لحجز المواعيد وصيانتها، مع إمكانية تتبّع الحجوزات وطلبات العملاء.',
        ],
      },
    },
  },
  {
    id: 'datatrend',
    company: 'Datatrend Engineering',
    date: { fr: 'Avril – mai 2025', en: 'Apr – May 2025', ar: 'أبريل – ماي 2025' },
    text: {
      fr: {
        role: 'Développeur full-stack · Stage',
        location: 'Maroc · À distance',
        description: ['Conception et développement du site vitrine de l’entreprise.'],
      },
      en: {
        role: 'Full-Stack Developer · Internship',
        location: 'Morocco · Remote',
        description: ['Designed and developed the corporate website for Datatrend Engineering.'],
      },
      ar: {
        role: 'مطوّر ويب متكامل · تدريب',
        location: 'المغرب · عن بُعد',
        description: ['تصميم وتطوير الموقع التعريفي لشركة Datatrend Engineering.'],
      },
    },
  },
]

export function experienceLabel(value: string | Record<ExperienceLanguage, string>, lang: ExperienceLanguage) {
  return typeof value === 'string' ? value : value[lang]
}
