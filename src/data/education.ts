import { text, type JourneyText } from '../i18n/journey.ts'

export interface AcademicEntry {
  id: string
  title: JourneyText
  level?: JourneyText
  institution?: string
  years?: string
  current?: boolean
  logo?: { src: string; width: number; height: number; name: string }
  description: JourneyText
  cvTitle?: string
}

const hightech = { src: '/education/hightech.png', width: 91, height: 74, name: 'High-Tech' }

// Dates and institutions: public/Hamza-Laksyer-CV.pdf. The ongoing engineering
// cycle was supplied separately by Hamza; no start or graduation date is inferred.
export const academicEntries: AcademicEntry[] = [
  {
    id: 'engineering', current: true,
    title: text('Cycle ingénieur — Big Data & Intelligence Artificielle', 'Engineering cycle — Big Data & Artificial Intelligence', 'سلك المهندسين — البيانات الضخمة والذكاء الاصطناعي'),
    level: text('Bac+5', 'Bac+5', 'بكالوريا +5'),
    institution: 'École High-Tech', logo: hightech,
    description: text('Big Data, intelligence artificielle et traitement des données.', 'Big Data, artificial intelligence and data processing.', 'البيانات الضخمة والذكاء الاصطناعي ومعالجة البيانات.'),
  },
  {
    id: 'licence', years: '2025–2026', institution: 'High-Tech', logo: hightech,
    // Preserve the official French qualification title in every language.
    title: text('Licence professionnelle en génie informatique', 'Licence professionnelle en génie informatique', 'Licence professionnelle en génie informatique'),
    level: text('Bac+3', 'Bac+3', 'بكالوريا +3'),
    description: text('Développement logiciel et génie informatique.', 'Software development and computer engineering.', 'تطوير البرمجيات وهندسة الحاسوب.'),
  },
  {
    id: 'digital', years: '2023–2025', institution: 'ISTA · OFPPT',
    logo: { src: '/education/ofppt.png', width: 300, height: 202, name: 'OFPPT' },
    title: text('Diplôme de technicien spécialisé en développement digital — Full-Stack', 'Specialised Technician Diploma in Digital Development — Full-Stack', 'دبلوم تقني متخصص في التطوير الرقمي — Full-Stack'),
    level: text('Bac+2', 'Bac+2', 'بكالوريا +2'),
    description: text('Développement Front-End, Back-End et bases de données.', 'Front-End and Back-End development, and databases.', 'تطوير الواجهات الأمامية والخلفية وقواعد البيانات.'),
    cvTitle: 'Diplôme de technicien spécialisé en développement full-stack',
  },
  {
    id: 'baccalaureate', years: '2022–2023',
    title: text('Baccalauréat en sciences physiques', 'Baccalaureate in Physical Sciences', 'بكالوريا في العلوم الفيزيائية'),
    description: text('Sciences physiques.', 'Physical sciences.', 'العلوم الفيزيائية.'),
  },
]
