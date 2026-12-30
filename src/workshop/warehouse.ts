import * as T from 'three'
import { texture, type Tools } from './models'

export function warehouse(scene: T.Scene, { box, panel }: Tools, light: boolean) {
  const concrete = light ? '#c5cbd0' : '#424e57'
  const metal = light ? '#929fa8' : '#35404c'
  const deck = texture(1536,1024,c => {
    c.fillStyle = concrete
    c.fillRect(0,0,1536,1024)
    for(let i=0;i<85000;i++) {
      c.fillStyle = i%2 ? '#ffffff10' : '#00000016'
      c.fillRect(Math.random()*1536,Math.random()*1024,2,2)
    }
    c.strokeStyle = '#151f2940'
    for(let i=0;i<1536;i+=128) {
      c.strokeRect(i,0,128,1024)
      c.strokeRect(0,i,1536,128)
    }
    c.strokeStyle = '#e5e2cfaa'
    c.lineWidth = 3
    for (const [x,y] of [[-5.91,-2.15],[-1.97,-2.15],[1.97,-2.15],[5.91,-2.15],[-4.03,2.25],[0,2.25],[4.03,2.25]]) {
      c.strokeRect(768+x*64-122,512+y*64-68,244,136)
    }
    c.fillStyle = '#edb965bc'
    for (const y of [483,542,780]) {
      for(let i=0;i<1536;i+=60) c.fillRect(i,y,34,4)
    }
  })
  const floor = panel(scene,deck,24,16,0,0,0)
  floor.rotation.x = -Math.PI/2
  floor.receiveShadow = true
  const wall = texture(1024,512,c => {
    c.fillStyle = metal
    c.fillRect(0,0,1024,512)
    for(let i=0;i<1024;i+=12) {
      c.fillStyle = '#0002'
      c.fillRect(i,0,5,512)
    }
    for(let i=0;i<1024;i+=64) {
      c.fillStyle = '#151d27'
      c.fillRect(i,150,64,160)
      c.fillStyle = light ? '#edfaff' : '#7899b5'
      for(let row=0;row<3;row++) c.fillRect(i+4,156+row*51,56,46)
    }
    c.fillStyle = '#121b2599'
    c.fillRect(0,390,1024,122)
  })
  panel(scene,wall,24,8,0,4,-6.2)
  for(let i=-4;i<=4;i++) {
    box(scene,metal,.22,8,.25,i*2.8,4,-6)
    box(scene,'#e2f2ff',1.78,.08,.13,i*2.8,3,-5.82)
  }
  for(const side of [-1,1]) {
    box(scene,metal,.36,.3,13,side*8.56,4.88,0)
    for(const z of [-5,5]) {
      box(scene,metal,.4,5,.4,side*8.56,2.5,z)
      box(scene,'#ce9248',.49,.85,.49,side*8.56,.43,z)
    }
  }
  scene.add(new T.HemisphereLight(0xe4f1ff,0xb7bac7,light ? 2.15 : 1.65))
  const sun = new T.DirectionalLight(0xfff8ef,2.22)
  sun.position.set(-4,10,5)
  sun.castShadow = true
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:10,bottom:-10,near:.1,far:35})
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias = .018
  sun.shadow.radius = 2.2
  scene.add(sun)
  const rim = new T.DirectionalLight(0xc1def1,1.65)
  rim.position.set(1,5,-6)
  scene.add(rim)
  return sun
}
