import { skillsCopy } from '../data/skills.ts'
import { profile } from '../data/profile.ts'

export type Language = 'en' | 'fr'
export const copy = {
  en: {
    nav: { home: 'Home', workshop: 'Workshop', about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
    role: 'Web Development • SEO • Automation',
    title: 'Web Development, SEO & Automation',
    badge: 'Build. Optimize. Automate.', swing: `Swing ${profile.name}’s badge`,
    services: ['Web Development', 'SEO', 'Automation'],
    description: `Explore ${profile.name}’s work in web development and technical SEO, from e-commerce to multilingual sites, and his interest in workflow automation.`,
    intro: 'I build modern websites, improve their visibility in search engines, and explore automation solutions that simplify everyday workflows.',
    work: 'View projects', talk: 'Get in touch', cv: 'Download CV', drag: 'Drag the badge',
    scroll: 'Scroll to explore', menu: 'Menu', theme: 'Switch theme', skip: 'Skip to content',
    about: 'About me', skills: skillsCopy.en.title, projects: 'Featured projects', education: 'Education',
    bio: 'I build full-stack applications with React and Laravel, from product catalogs to order management. I also work on WordPress sites where editors need to publish content in several languages.',
    more: 'When a page loads slowly or is hard to find in search, I look at page speed, indexing and the content itself. I’m also exploring how AI and workflow automation could simplify repetitive tasks like checking pages before publication.',
    all: 'All', web: 'Web Development', automation: 'Automation', tools: 'Tools & environment',
    exploring: 'Exploring', contribution: 'My contribution', challenge: 'Challenge', solution: 'Solution', results: 'Verified results',
    details: 'Project details', placeholder: 'Screenshot pending', live: 'Live Demo', source: 'Source Code',
    invitation: "Have a project in mind? Let's talk about web development, SEO or automation.",
    top: 'Back to top', copyEmail: 'Copy email address', copied: 'Email copied', copyFailed: 'Select the email address to copy it manually.', portrait: `Portrait of ${profile.name}`
  },
  fr: {
    nav: { home: 'Accueil', workshop: 'Atelier', about: 'À propos', skills: 'Compétences', experience: 'Expérience', projects: 'Projets', contact: 'Contact' },
    role: 'Développement Web • SEO • Automatisation',
    title: 'Développement Web, SEO & Automatisation',
    badge: 'Créer. Optimiser. Automatiser.', swing: `Faire bouger le badge de ${profile.name}`,
    services: ['Développement web', 'SEO', 'Automatisation'],
    description: `Découvrez les projets web et SEO de ${profile.name}, du e-commerce aux sites multilingues, et son exploration de l’automatisation des tâches.`,
    intro: "Je développe des sites web modernes, j'améliore leur visibilité sur les moteurs de recherche et j'explore des solutions d'automatisation pour simplifier les tâches quotidiennes.",
    work: 'Voir mes projets', talk: 'Me contacter', cv: 'Télécharger le CV', drag: 'Glissez le badge',
    scroll: 'Défiler pour explorer', menu: 'Menu', theme: 'Changer de thème', skip: 'Aller au contenu',
    about: 'À propos de moi', skills: skillsCopy.fr.title, projects: 'Projets à la une', education: 'Formation',
    bio: 'Je développe des applications full-stack avec React et Laravel, du catalogue de produits à la gestion des commandes. Je travaille aussi sur des sites WordPress où les équipes publient dans plusieurs langues.',
    more: 'Quand une page est lente ou difficile à trouver, j’examine son temps de chargement, son indexation et son contenu. J’explore aussi le potentiel de l’IA et de l’automatisation pour simplifier des tâches répétitives comme la vérification des pages avant publication.',
    all: 'Tous', web: 'Développement Web', automation: 'Automatisation', tools: 'Outils et environnement',
    exploring: 'En exploration', contribution: 'Ma contribution', challenge: 'Défi', solution: 'Solution', results: 'Résultats vérifiés',
    details: 'Détails du projet', placeholder: 'Capture à venir', live: 'Démo en ligne', source: 'Code source',
    invitation: 'Un projet en tête ? Parlons développement web, SEO ou automatisation.',
    top: 'Retour en haut', copyEmail: 'Copier l’adresse e-mail', copied: 'Adresse copiée', copyFailed: 'Sélectionnez l’adresse pour la copier manuellement.', portrait: `Portrait de ${profile.name}`
  }
}
export type SectionId = keyof typeof copy.en.nav

export function month(start: string, lang: Language) {
  return new Date(start + '-01').toLocaleDateString(lang, { month:'long', year:'numeric', timeZone:'UTC' })
}
