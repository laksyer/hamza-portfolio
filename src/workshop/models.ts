import * as T from 'three'
import { bays } from '../data/workshop'
import type { Language } from '../i18n'

// Shared unit geometry and finishes for each warehouse.
export function toolkit() {
  const cube = new T.BoxGeometry()
  const plane = new T.PlaneGeometry()
  const paints = new Map<string, T.MeshStandardMaterial>()
  function box(parent: T.Object3D, color: string, w: number, h: number, d: number,
    x = 0, y = 0, z = 0) {
    if (!paints.has(color)) paints.set(color, new T.MeshStandardMaterial({
      color, roughness: .46, metalness: .38
    }))
    const m = new T.Mesh(cube, paints.get(color)!)
    m.scale.set(w, h, d)
    m.position.set(x, y, z)
    parent.add(m)
    return m
  }
  function panel(parent: T.Object3D, map: T.CanvasTexture, width: number, height: number,
    x: number, y: number, z: number) {
    const m = new T.Mesh(plane, new T.MeshStandardMaterial({ map, side:T.DoubleSide, roughness:.63 }))
    m.scale.set(width, height, 1)
    m.position.set(x,y,z)
    parent.add(m)
    return m
  }
  return { box, panel }
}

export type Tools = ReturnType<typeof toolkit>

export function texture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function corrugation(c: CanvasRenderingContext2D, color: string, w: number, h: number) {
  c.fillStyle = color
  c.fillRect(0,0,w,h)
  for (let x = 12; x < w-24; x += 40) {
    const ridge = c.createLinearGradient(x,0,x+30,0)
    ridge.addColorStop(0,'#0008')
    ridge.addColorStop(.17,'#0003')
    ridge.addColorStop(.76,'#0002')
    ridge.addColorStop(1,'#fff5')
    c.fillStyle = ridge
    c.fillRect(x,12,30,h-24)
  }
  c.strokeStyle = '#10182077'
  c.lineWidth = 5
  c.strokeRect(3,3,w-6,h-6)
}

function door(color: string, title: string, right: boolean, number: number) {
  return texture(512,448,c => {
    c.translate(right ? -512 : 0,0)
    corrugation(c,color,1024,448)
    c.fillStyle = '#0d1c26f5'
    c.fillRect(91,143,842,163)
    c.fillStyle = '#f5fbff'
    c.font = 'bold 110px Arial'
    c.textAlign = 'center'
    c.fillText(title.toUpperCase(),512,262,800)
    c.font = 'bold 34px monospace'
    c.fillText('HL / 0'+number,207,93)
    for (const x of [40, 968]) {
      const chrome = c.createLinearGradient(x,0,x+16,0)
      chrome.addColorStop(0,'#27323a')
      chrome.addColorStop(.45,'#f6fbfd')
      chrome.addColorStop(1,'#485665')
      c.fillStyle = chrome
      c.fillRect(x,12,16,424)
      for (const y of [58,205,365]) c.fillRect(x-24,y,66,24)
    }
    for (const x of [452,556]) {
      c.fillStyle = '#14202a'
      c.fillRect(x,8,14,130)
      c.fillRect(x,312,14,123)
      c.fillStyle = '#b6bec3'
      c.fillRect(x+2,10,6,126)
      c.fillRect(x+2,312,6,120)
      c.fillRect(x-30,359,68,12)
    }
    c.fillStyle = '#f7bf60'
    for (let i=0;i<5;i++) c.fillRect(815+i*20,356,11,39)
    c.fillStyle = '#080b0e'
    c.fillRect(510,0,4,448)
  })
}

export function cargo({box,panel}: Tools, index: number, lang: Language) {
  const bay = bays[index]
  const root = new T.Group()
  const x = index < 4 ? (index-1.5)*3.94 : (index-5)*4.03
  const z = index < 4 ? -2.15 : 2.25
  root.position.set(x,0,z)
  const ribs = texture(800,400,c=>corrugation(c,bay.color,800,400))
  box(root, '#17212b', 3.54,1.55,.08, 0,.8,-.82)
  box(root, bay.color,3.6,.1,1.8,0,.07,0)
  panel(root,ribs,3.59,1.78,0,1.6,0).rotation.x = -Math.PI/2
  const doors = [-1,1].map(side => {
    panel(root,ribs,1.8,1.6,side*1.79,.8,0).rotation.y = side*Math.PI/2
    const pivot = new T.Group()
    pivot.position.set(1.8*side,0,.91)
    root.add(pivot)
    panel(pivot,door(bay.color,bay[lang],side>0,index+1),1.8,1.6,-side*.9,.8,0)
    for (const y of [.05,1.55]) box(root,'#657583',.14,.12,1.84,1.75*side,y,0)
    return pivot
  })
  return { root, doors, x, z }
}

export function hoist({box}: Tools) {
  const steel = '#667789'
  const rail = new T.Group()
  const trolley = new T.Group()
  const grab = new T.Group()
  rail.add(trolley)
  trolley.add(grab)
  box(rail,steel,17.8,.28,.32,0,5.12)
  box(rail,'#a6b2bc',17.8,.07,.52,0,5.3)
  box(trolley,'#263442',1.65,.62,.85,0,5.1)
  box(trolley,'#d79742',1.42,.38,.07,0,5.1,.45)
  box(grab,'#d59741',3.15,.18,.54)
  const cables = [-1,1].map(side=>{
    box(grab,steel,.22,.17,1.64,side*1.39)
    for(const end of [-1,1]) box(grab,'#303a42',.21,.21,.19,side*1.39,-.08,end*.72)
    for(let i=0;i<3;i++) box(trolley,'#293039',.09,.38,.02,side*(.19+i*.17),5.1,.5).rotation.z=-.36
    return box(trolley,'#b4bec6',.038,1,.038,side*.66)
  })
  return { rail,trolley,grab,cables }
}
