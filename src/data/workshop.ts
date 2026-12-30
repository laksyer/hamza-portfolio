import { methodSteps } from './workflow.ts'

export const bays = [
  { id: 'about', en: 'About me', fr: 'À propos', color: '#446fa1' },
  { id: 'skills', en: 'My skills', fr: 'Compétences', color: '#387e79' },
  { id: 'experience', en: 'Experience', fr: 'Expérience', color: '#ae633e' },
  { id: 'projects', en: 'My projects', fr: 'Mes projets', color: '#2b5168' },
  { id: 'education', en: 'Education', fr: 'Formation', color: '#918052' },
  { id: 'workflow', en: 'My workflow', fr: 'Ma méthode', color: '#864d40' },
  { id: 'contact', en: 'Contact', fr: 'Contact', color: '#527384' }
] as const

export type Bay = typeof bays[number]['id']

export const workshop = {
  en: {
    title: 'Digital Workshop', choose: 'Select a container to open it with the crane.',
    list: 'Read HTML portfolio', close: 'Back to workshop', loading: 'Preparing the workshop…',
    moving: 'Crane in motion', fallback: 'Choose a section below. The 3D view is unavailable on this device.',
    workflow: 'My workflow', steps: methodSteps.map(step => [step.title.en, step.description.en])
  },
  fr: {
    title: 'Atelier Digital', choose: 'Sélectionnez un conteneur pour l’ouvrir avec la grue.',
    list: 'Lire le portfolio HTML', close: 'Retour à l’atelier', loading: 'Préparation de l’atelier…',
    moving: 'Grue en mouvement', fallback: 'Choisissez une rubrique ci-dessous. La vue 3D est indisponible sur cet appareil.',
    workflow: 'Ma méthode', steps: methodSteps.map(step => [step.title.fr, step.description.fr])
  }
}
