import {
  Braces, Search, Link, FileText, MapPin, Globe, ShoppingBag, ScanSearch,
  Sparkles, ChartNoAxesCombined, Database, Cloud, Workflow, Gauge, PenTool, Coffee
} from 'lucide-react'
import type { ConceptIcon, Skill } from '../../data/skills'

const concepts = {
  code: Braces, search: Search, link: Link, file: FileText, map: MapPin, globe: Globe,
  shop: ShoppingBag, audit: ScanSearch, sparkles: Sparkles, chart: ChartNoAxesCombined,
  database: Database, cloud: Cloud, workflow: Workflow, gauge: Gauge, design: PenTool, coffee: Coffee
}

export function Concept({ name }: { name: ConceptIcon }) {
  const Icon = concepts[name]
  return <Icon size={22} aria-hidden/>
}

export function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.logo) {
    return <span className="skill-logo" aria-hidden>
      <svg width="25" height="25" viewBox="0 0 24 24">
        <use href={'/skills-logos.svg#' + skill.logo}/>
      </svg>
    </span>
  }
  if (skill.mark) return <span className="skill-mark" aria-hidden>{skill.mark}</span>
  return <span className="skill-concept"><Concept name={skill.icon ?? 'code'}/></span>
}
