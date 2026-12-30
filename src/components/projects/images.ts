import tiranstyle from './images/tiranstyle.webp'
import s4u from './images/s4u.webp'
import tekafrika from './images/tekafrika.webp'
import passevent from './images/passevent.webp'
import une from './images/une.webp'
import tiranstyleHome from './images/tiranstyle-home.webp'
import s4uHome from './images/s4u-home.webp'
import tekafrikaHome from './images/tekafrika-home.webp'
import passeventHome from './images/passevent-home.webp'
import uneHome from './images/une-home.webp'
import type { Project } from '../../data/projects'

export type Screenshot = { src: string; width: number; height: number }
type ProjectMedia = { coverImage: Screenshot; gallery: Screenshot[] }

// Homepage captures share a native 16:9 ratio; no cropping is needed in the cards.
export const projectMedia: Record<Project['id'], ProjectMedia> = {
  tiranstyle: {
    coverImage: { src: tiranstyleHome, width: 1920, height: 1080 },
    gallery: [{ src: tiranstyle, width: 1440, height: 787 }],
  },
  s4u: {
    coverImage: { src: s4uHome, width: 1920, height: 1080 },
    gallery: [{ src: s4u, width: 1400, height: 742 }],
  },
  tekafrika: {
    coverImage: { src: tekafrikaHome, width: 1920, height: 1080 },
    gallery: [{ src: tekafrika, width: 1400, height: 824 }],
  },
  passevent: {
    coverImage: { src: passeventHome, width: 1920, height: 1080 },
    gallery: [{ src: passevent, width: 1440, height: 830 }],
  },
  une: {
    coverImage: { src: uneHome, width: 1920, height: 1080 },
    gallery: [{ src: une, width: 1425, height: 812 }],
  },
}
