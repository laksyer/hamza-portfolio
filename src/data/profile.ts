export const profile = {
  name: 'Hamza Laksyer',
  stack: ['React', 'JavaScript', 'PHP', 'Laravel'],
  github: '', linkedin: '', email: '', cv: '',
}

export const experience = [{
  company: 'S4U (Services For You)',
  title: { en: 'Web & Digital Developer', fr: 'Développeur web et digital' },
  start: '2026-09',
  responsibilities: {
    en: [
      'Develop and maintain S4U.MA and TEKAFRIKA.TV using WordPress and Elementor.',
      'Optimize website performance and implement SEO improvements.',
      'Manage digital content and event pages.'
    ],
    fr: [
      'Développement et maintenance de S4U.MA et TEKAFRIKA.TV avec WordPress et Elementor.',
      'Optimisation des performances et mise en œuvre du référencement naturel.',
      'Gestion des contenus numériques et des pages événementielles.'
    ]
  }
}]

export const education = [{
  school: 'OFPPT',
  degree: { en: 'Diploma in Digital Development', fr: 'Diplôme en développement digital' }
}]

export const projects = [
  {
    name: 'TiranStyle', stack: ['React', 'Laravel'],
    summary: { en: 'Full-stack e-commerce store', fr: 'Boutique en ligne full-stack' },
    details: {
      en: 'Customers can browse the catalog, sign in and place orders. A separate administration area supports store management.',
      fr: 'Les clients peuvent consulter le catalogue, se connecter et passer commande. Un espace d’administration permet de gérer la boutique.'
    },
    image: '', live: '', github: ''
  },
  {
    name: 'S4U.MA', stack: ['WordPress', 'SEO'],
    summary: { en: 'Corporate website', fr: 'Site institutionnel' },
    details: {
      en: 'WordPress development and maintenance with a focus on search visibility and page performance.',
      fr: 'Développement et maintenance sous WordPress avec un travail sur le référencement et la vitesse de chargement.'
    },
    image: '', live: '', github: ''
  },
  {
    name: 'TEKAFRIKA.TV', stack: ['WordPress', 'Elementor'],
    summary: { en: 'Multilingual media and events platform', fr: 'Plateforme multilingue de médias et d’événements' },
    details: {
      en: 'Build event pages in Elementor and manage multilingual editorial content in WordPress.',
      fr: 'Création de pages événementielles avec Elementor et gestion de contenus multilingues dans WordPress.'
    },
    image: '', live: '', github: ''
  }
]
