import * as T from 'three'
import { bays } from '../data/workshop'
import type { Language } from '../i18n'
import { cargo, hoist, toolkit } from './models'
import { warehouse } from './warehouse'

export type Crane = {
  travel: (index: number, reverse: boolean) => Promise<void>
  dispose: () => void
}

// The same timeline runs backwards on close, including the trolley's return.
function phase(time: number, start: number, end: number) {
  const u = T.MathUtils.clamp((time-start)/(end-start),0,1)
  return u*u*(3-2*u)
}

export function createScene(host: HTMLElement, canvas: HTMLCanvasElement, context: WebGL2RenderingContext,
  lang: Language, light: boolean,
  select: (index: number) => void, fallback: () => void): Crane {
  const renderer = new T.WebGLRenderer({ canvas, context })
  renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth < 768 ? 1.25 : 1.5))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene()
  scene.background = new T.Color(light ? '#becad2' : '#263445')
  const camera = new T.OrthographicCamera(-9.3,9.3,5.4,-5.4,.1,100)
  const tools = toolkit()
  const sun = warehouse(scene,tools,light)
  const loads = bays.map((_,i)=>cargo(tools,i,lang))
  const { rail, trolley, grab, cables } = hoist(tools)
  scene.add(rail,...loads.map(l=>l.root))
  const targets = new Map<T.Object3D,number>()
  loads.forEach(({root},i)=>root.traverse(m=>{
    targets.set(m,i)
    m.castShadow = true
  }))
  grab.traverse(m=>{ m.castShadow = true })
  host.append(canvas)
  const viewport = host.parentElement!
  viewport.scrollLeft = (host.clientWidth - viewport.clientWidth) / 2
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const ray = new T.Raycaster()
  let frame = 0
  let finish: (()=>void) | undefined
  let disposed = false
  let busy = false

  function pose(i: number, t: number) {
    const {root, doors, x, z} = loads[i]
    const travel = phase(t,0,.23)
    const descend = phase(t,.23,.43)
    const lift = phase(t,.45,.66)
    const turn = phase(t,.66,.85)
    const open = phase(t,.84,1)
    const focus = phase(t,.42,1)
    const yaw = -.14 + turn*.43
    const depth = T.MathUtils.lerp(z,1.65,turn)
    root.position.set(x,2.15*lift,depth)
    root.rotation.y = yaw
    doors[0].rotation.y = -open*1.76
    doors[1].rotation.y = open*1.76
    rail.position.z = depth*travel
    trolley.position.x = x*travel
    grab.position.y = 4.42-2.64*descend+root.position.y
    grab.rotation.y = yaw*travel
    for(const cable of cables) {
      cable.scale.y = 4.85-grab.position.y
      cable.position.y = grab.position.y+cable.scale.y/2
    }
    const center = new T.Vector3(x*focus,2.05+focus*.87,depth*focus)
    camera.position.copy(center).add(new T.Vector3(2.6+3.35*focus,12.8-8.9*focus,20))
    camera.lookAt(center)
    camera.zoom = 1+focus*1.62
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
  }

  loads.forEach(l=>{ l.root.rotation.y = -.14 })
  renderer.setSize(host.clientWidth,host.clientHeight,false)
  pose(0,0)
  function resize() {
    if (canvas.width === Math.floor(host.clientWidth * renderer.getPixelRatio()) && canvas.height === Math.floor(host.clientHeight * renderer.getPixelRatio())) return
    renderer.setSize(host.clientWidth,host.clientHeight,false)
    renderer.render(scene,camera)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)

  function pick(e: MouseEvent) {
    if(busy) return
    const bounds = canvas.getBoundingClientRect()
    ray.setFromCamera(new T.Vector2((e.clientX-bounds.left)/bounds.width*2-1,
      1-(e.clientY-bounds.top)/bounds.height*2),camera)
    const hit = ray.intersectObjects(loads.map(l=>l.root))[0]
    const index = hit && targets.get(hit.object)
    canvas.style.cursor = index === undefined ? 'auto' : 'pointer'
    if(e.type === 'click' && index !== undefined) select(index)
  }
  canvas.addEventListener('click',pick)
  canvas.addEventListener('pointermove',pick)
  canvas.addEventListener('webglcontextlost',fallback)

  function travel(i: number, reverse: boolean) {
    if (disposed || !busy && reverse) return Promise.resolve()
    busy = true
    canvas.style.cursor = 'wait'
    const duration = motion.matches ? 0 : reverse ? 1850 : 3250
    const start = performance.now()
    const initialScroll = viewport.scrollLeft
    const overflow = host.clientWidth-viewport.clientWidth
    const targetScroll = T.MathUtils.clamp(host.clientWidth*(.5+loads[i].x/18.6)-viewport.clientWidth/2,0,overflow)
    return new Promise<void>(resolve=>{
      finish = resolve
      function tick(now: number) {
        if(disposed) return
        const progress = duration && !motion.matches ? Math.min(1,(now-start)/duration) : 1
        const t = reverse ? 1-progress : progress
        if(overflow>0) {
          const center = phase(t,.4,.95)
          const follow = reverse ? 1 : phase(t,0,.23)
          viewport.scrollLeft = T.MathUtils.lerp(initialScroll,T.MathUtils.lerp(targetScroll,overflow/2,center),follow)
        }
        pose(i,t)
        if(progress<1) frame = requestAnimationFrame(tick)
        else {
          busy = !reverse
          canvas.style.cursor = 'auto'
          finish = undefined
          resolve()
        }
      }
      frame = requestAnimationFrame(tick)
    })
  }

  function dispose() {
    disposed = true
    cancelAnimationFrame(frame)
    finish?.()
    observer.disconnect()
    canvas.removeEventListener('webglcontextlost',fallback)
    canvas.removeEventListener('click',pick)
    canvas.removeEventListener('pointermove',pick)
    canvas.remove()
    const resources = new Set<{dispose:()=>void}>()
    scene.traverse(m=>{
      if(m instanceof T.Mesh) {
        resources.add(m.geometry)
        resources.add(m.material)
        if(m.material.map) resources.add(m.material.map)
      }
    })
    resources.forEach(r=>r.dispose())
    sun.shadow.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  return { travel, dispose }
}
