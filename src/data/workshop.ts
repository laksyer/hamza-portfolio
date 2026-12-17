export const bays = [
  { id: 'about', en: 'About me', fr: 'À propos', color: '#446fa1' },
  { id: 'skills', en: 'My skills', fr: 'Compétences', color: '#387e79' },
  { id: 'experience', en: 'Experience', fr: 'Expérience', color: '#ae633e' },
  { id: 'projects', en: 'My projects', fr: 'Mes projets', color: '#575d92' },
  { id: 'education', en: 'Education', fr: 'Formation', color: '#918052' },
  { id: 'workflow', en: 'My workflow', fr: 'Ma méthode', color: '#82516a' },
  { id: 'contact', en: 'Contact', fr: 'Contact', color: '#527384' }
] as const

export type Bay = typeof bays[number]['id']

export const workshop = {
  en: {
    title: 'Developer Workshop', choose: 'Select a container to open it with the crane.',
    list: 'Read HTML portfolio', close: 'Back to workshop', loading: 'Preparing the workshop…',
    moving: 'Crane in motion', fallback: 'Choose a section below. The 3D view is unavailable on this device.',
    workflow: 'My workflow', steps: [
      'Define the user journey and the data each screen needs.',
      'Build the interface and connect it to the API or CMS.',
      'Check responsive layouts, page speed and technical SEO.'
    ]
  },
  fr: {
    title: 'Atelier de développement', choose: 'Sélectionnez un conteneur pour l’ouvrir avec la grue.',
    list: 'Lire le portfolio HTML', close: 'Retour à l’atelier', loading: 'Préparation de l’atelier…',
    moving: 'Grue en mouvement', fallback: 'Choisissez une rubrique ci-dessous. La vue 3D est indisponible sur cet appareil.',
    workflow: 'Ma méthode', steps: [
      'Définir le parcours utilisateur et les données nécessaires à chaque écran.',
      'Créer l’interface et la connecter à l’API ou au CMS.',
      'Vérifier l’affichage sur mobile, la vitesse et le référencement technique.'
    ]
  }
}
