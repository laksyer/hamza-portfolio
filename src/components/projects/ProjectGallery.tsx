import { ChevronDown, Images } from 'lucide-react'
import type { Language, Project } from '../../data/projects'
import { caseStudies } from '../../data/projectCaseStudies'
import { caseStrings } from '../../i18n/projectCaseStudies'
import { projectMedia } from './images'

export function ProjectGallery({ project, lang }: { project: Project; lang: Language }) {
  const t = caseStrings[lang]
  return <details className="case-gallery">
    <summary><Images size={20} aria-hidden/><span>{t.openGallery}</span>
      <span className="case-gallery-count">{projectMedia[project.id].gallery.length}</span><ChevronDown size={18} aria-hidden/></summary>
    <div className="case-gallery-items">
      {projectMedia[project.id].gallery.map(image => <figure key={image.src}>
        <img {...image} alt={project.text[lang].alt} loading="lazy" decoding="async"/>
        <figcaption>{caseStudies[project.id].galleryCaption[lang]}</figcaption>
      </figure>)}
    </div>
  </details>
}
