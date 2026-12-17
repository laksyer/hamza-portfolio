import SiHtml5 from '@icons-pack/react-simple-icons/icons/SiHtml5'
import SiCss from '@icons-pack/react-simple-icons/icons/SiCss'
import SiJavascript from '@icons-pack/react-simple-icons/icons/SiJavascript'
import SiReact from '@icons-pack/react-simple-icons/icons/SiReact'
import SiBootstrap from '@icons-pack/react-simple-icons/icons/SiBootstrap'
import SiTailwindcss from '@icons-pack/react-simple-icons/icons/SiTailwindcss'
import SiPhp from '@icons-pack/react-simple-icons/icons/SiPhp'
import SiLaravel from '@icons-pack/react-simple-icons/icons/SiLaravel'
import SiMysql from '@icons-pack/react-simple-icons/icons/SiMysql'
import SiWordpress from '@icons-pack/react-simple-icons/icons/SiWordpress'
import SiElementor from '@icons-pack/react-simple-icons/icons/SiElementor'
import SiGit from '@icons-pack/react-simple-icons/icons/SiGit'
import SiGithub from '@icons-pack/react-simple-icons/icons/SiGithub'
import SiComposer from '@icons-pack/react-simple-icons/icons/SiComposer'
import SiNpm from '@icons-pack/react-simple-icons/icons/SiNpm'
import SiHostinger from '@icons-pack/react-simple-icons/icons/SiHostinger'
import SiGooglesearchconsole from '@icons-pack/react-simple-icons/icons/SiGooglesearchconsole'
import SiGoogleanalytics from '@icons-pack/react-simple-icons/icons/SiGoogleanalytics'
import { Gauge, Search, Network } from 'lucide-react'
import type { ElementType } from 'react'
import type { Language } from '../i18n'

type Group = {
  en: string
  fr: string
  items: [string, ElementType, string?][]
}

export const skills: Group[] = [
  { en: 'Frontend', fr: 'Front-end', items: [
    ['HTML5', SiHtml5], ['CSS3', SiCss], ['JavaScript', SiJavascript], ['React', SiReact],
    ['Bootstrap', SiBootstrap], ['Tailwind CSS', SiTailwindcss]
  ] },
  { en: 'Backend', fr: 'Back-end', items: [
    ['PHP', SiPhp], ['Laravel', SiLaravel], ['REST APIs', Network, 'API REST']
  ] },
  { en: 'Databases', fr: 'Bases de données', items: [['MySQL', SiMysql]] },
  { en: 'CMS & E-commerce', fr: 'CMS et e-commerce', items: [['WordPress', SiWordpress], ['Elementor', SiElementor]] },
  { en: 'Tools & deployment', fr: 'Outils et déploiement', items: [
    ['Git', SiGit], ['GitHub', SiGithub], ['Composer', SiComposer], ['npm', SiNpm], ['Hostinger', SiHostinger]
  ] },
  { en: 'Digital skills', fr: 'Compétences numériques', items: [
    ['Technical SEO', Search, 'SEO technique'], ['Website performance optimization', Gauge, 'Optimisation des performances web'],
    ['Google Search Console', SiGooglesearchconsole], ['Google Analytics', SiGoogleanalytics]
  ] }
]

export function label([name,, french]: Group['items'][number], lang: Language) {
  return lang === 'fr' && french ? french : name
}
