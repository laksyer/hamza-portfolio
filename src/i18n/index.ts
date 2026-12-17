export type Language = 'en' | 'fr'
export const copy = {
  en: {
    nav: { home: 'Home', workshop: 'Workshop', about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
    role: 'Full-Stack Developer',
    intro: 'I build fast, accessible websites and full-stack applications, from the first interface to the final API.',
    work: 'Explore My Work', talk: 'Contact Me', cv: 'Download CV', drag: 'Drag me',
    scroll: 'Scroll to explore', menu: 'Menu', theme: 'Switch theme', skip: 'Skip to content',
    about: 'About me', skills: 'Technical skills', projects: 'Featured projects', education: 'Education',
    bio: 'I work across the stack, building interfaces in React and connecting them to Laravel APIs and MySQL databases. For online stores, I think through the whole journey, from browsing a catalog to managing orders.',
    more: 'I also build and maintain WordPress sites. I enjoy tracing slow pages back to their source, improving technical SEO and learning new tools by solving real problems.',
    details: 'Project details', placeholder: 'Screenshot pending', live: 'Live site', missing: 'Not provided',
    invitation: 'Have a project in mind or a role to discuss? I’d love to hear about it.',
    top: 'Back to top', email: 'Email', social: 'Contact links pending', portrait: 'Pixel art avatar of a developer'
  },
  fr: {
    nav: { home: 'Accueil', workshop: 'Atelier', about: 'À propos', skills: 'Compétences', experience: 'Expérience', projects: 'Projets', contact: 'Contact' },
    role: 'Développeur Full-Stack',
    intro: 'Je crée des sites rapides et accessibles et des applications web, de l’interface utilisateur à l’API.',
    work: 'Explorer mon travail', talk: 'Me contacter', cv: 'Télécharger le CV', drag: 'Glissez-moi',
    scroll: 'Défiler pour explorer', menu: 'Menu', theme: 'Changer de thème', skip: 'Aller au contenu',
    about: 'À propos de moi', skills: 'Compétences techniques', projects: 'Projets à la une', education: 'Formation',
    bio: 'Je développe des interfaces React connectées à des API Laravel et à des bases de données MySQL. Pour les boutiques en ligne, je travaille sur tout le parcours, de la consultation du catalogue à la gestion des commandes.',
    more: 'Je crée et maintiens également des sites WordPress. J’aime identifier les causes des lenteurs, améliorer le référencement technique et découvrir de nouveaux outils en résolvant des problèmes concrets.',
    details: 'Détails du projet', placeholder: 'Capture à venir', live: 'Site web', missing: 'Non renseigné',
    invitation: 'Un projet en tête ou un poste à pourvoir ? Parlons-en.',
    top: 'Retour en haut', email: 'E-mail', social: 'Coordonnées à venir', portrait: 'Avatar pixel art d’un développeur'
  }
}
export type SectionId = keyof typeof copy.en.nav

export function month(start: string, lang: Language) {
  return new Date(start + '-01').toLocaleDateString(lang, { month:'long', year:'numeric', timeZone:'UTC' })
}
