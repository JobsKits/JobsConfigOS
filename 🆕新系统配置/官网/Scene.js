import * as THREE from 'three'
import { RoundedBoxGeometry } from './Vendor/RoundedBoxGeometry.js'

// The screen is a live read-only plan. Keep the rest of the site independent of WebGL.
function workstation(canvas, context) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 60)
  camera.position.set(0, 0, 15)

  const desk = new THREE.Group()
  scene.add(desk)
  const paint = new Map()
  function mesh(geometry, color, x, y, z, parent = desk) {
    if (!paint.has(color)) paint.set(color, color.isMaterial ? color : new THREE.MeshStandardMaterial({ color }))
    const object = new THREE.Mesh(geometry, paint.get(color))
    object.position.set(x, y, z)
    parent.add(object)
    return object
  }
  function box(x, y, z, w, h, d, color, r = 0.03, parent) {
    return mesh(new RoundedBoxGeometry(w, h, d, 2, r), color, x, y, z, parent)
  }
  function wire(points, r, color) {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)))
    mesh(new THREE.TubeGeometry(path, 60, r, 8, false), color, 0, 0, 0)
  }
  const shell = 0xfff5d9, key = 0xfff8e2, warm = 0xb5a78e, ink = 0x283743
  const orange = 0xff6623, mint = 0x27c4ab, light = 0xffc44c

  // Steel case, inset CRT and vents.
  box(0, -.89, -.55, 3.95, .36, 3, warm, .14)
  box(0, -1.07, -.55, 3.66, .12, 2.84, ink)
  box(0, 1.06, -.73, 4.13, 3.73, 3.15, 0xe4d8b9, .29)
  box(0, 1.06, .38, 4.16, 3.78, .82, warm, .22)
  box(0, 1.06, .66, 4.18, 3.80, .69, shell, .21)
  box(0, 1.47, 1, 3.73, 2.51, .17, warm, .16)
  box(0, 1.47, 1.068, 3.59, 2.39, .14, ink, .14)
  for (let i=0; i<14; i++) {
    for (const sign of [-1, 1]) box(sign * 2.06, 2.24, -1.83 + i*.127, .025, .59, .053, 0x776d5f)
    box(-.803 + i*.070, -.30, 1.015, .036, .33, .022, 0x998c73)
  }
  box(1.06, -.24, 1.01, 1.32, .13, .042, ink)
  box(1.53, -.5, 1.05, .3, .15, .12, orange)
  box(.51, -.5, 1.012, .12, .061, .04, mint)
  box(-1.48, -.29, 1.02, .51, .44, .055, warm, .06)
  for (const [i, color] of [orange, light, mint].entries()) box(-1.48, -.191 - i*.107, 1.055, .35, .098, .023, color)
  for (let i=0; i<15; i++) box(-1.12 + i*.16, 2.925, -1.56, .073, .024, .78, 0x857e6e)

  // Keycaps and a separate wired mouse.
  const keyboard = new THREE.Group()
  keyboard.position.set(-.4, -.94, 2.22)
  keyboard.rotation.x = .115
  desk.add(keyboard)
  box(0, 0, 0, 4.28, .265, 1.50, shell, .09, keyboard)
  box(0, .14, 0, 4, .057, 1.21, ink, .04, keyboard)
  for (let row=0; row<4; row++) {
    for (let col=0; col<13; col++) {
      let color = col===0 || col===12 || row===3 ? warm : key
      let w = .276, x = (col-6)*.30
      if (row===3 && col>=3 && col<=9) {
        if (col!==6) continue
        w += 1.8
        color = key
      }
      if (row===0 && !col || row===2 && col===12) color = orange
      if (row===3 && (col===11 || col===12)) color = mint
      box(x, .226, (row-1.5)*.295, w, .142, .266, color, .032, keyboard)
    }
  }
  wire([[2,-.92,-.65],[2.7,-1,-.77],[3.39,-1,.02],[3.25,-1,.68],[2.52,-1,.95],[2.4,-1,1.81]], .035, 0xa89a7b)
  wire([[-1.82,-.99,.1],[-2.62,-1,.24],[-2.81,-1,1.3],[-2,-1,1.93]], .045, warm)
  box(2.4, -.97, 2.21, .78, .28, 1.16, shell, .14)
  for (const sign of [-1,1]) box(2.4+sign*.182,-.83,1.96,.34,.12,.45, sign>0 ? warm : orange, .07)

  const surface = document.createElement('canvas')
  surface.width=1024
  surface.height=660
  const ctx=surface.getContext('2d')
  const screen = new THREE.CanvasTexture(surface)
  screen.colorSpace=THREE.SRGBColorSpace
  mesh(new THREE.PlaneGeometry(3.37, 2.16),new THREE.MeshBasicMaterial({map:screen}),0,1.47,1.14)
  function display({os, shell, manager, list}) {
    const gradient = ctx.createRadialGradient(470,300,50,470,300,600)
    gradient.addColorStop(0, '#154e50')
    gradient.addColorStop(1, '#081f27')
    ctx.fillStyle = gradient
    ctx.fillRect(0,0,1024,660)
    ctx.fillStyle = '#6aead3'
    ctx.font = '600 49px monospace'
    ctx.fillText('>_ '+shell,60,95)
    ctx.fillStyle = '#fbcc65'
    ctx.fillText(manager,965-ctx.measureText(manager).width,95)
    ctx.fillRect(60,140,904,4)
    ctx.font = 'bold '+ Math.min(169,Math.floor(1470/os.length)) +'px monospace'
    ctx.fillStyle = '#ccffda'
    ctx.shadowColor = '#34ffb5'
    ctx.shadowBlur = 12
    ctx.fillText(os,60,345)
    ctx.shadowBlur = 0
    ctx.font = 'bold 50px monospace'
    list.forEach((name, i)=>{
      ctx.fillStyle = '#ffcc68'
      const x = 60 + (i%2)*490, y = 460 + Math.floor(i/2)*83
      ctx.fillText('+', x, y)
      ctx.fillStyle = '#c6fdf4'
      ctx.fillText(name,x+56,y)
    })
    ctx.fillStyle='#ffffff13'
    for(let y=0;y<660;y+=6) ctx.fillRect(0,y,1024,2)
    screen.needsUpdate=true
  }

  scene.add(new THREE.HemisphereLight(0xfffdeb, 0xb1c6db, 1.75))
  function lightAt(x,y,z,color,power){
    const light = new THREE.DirectionalLight(color,power)
    light.position.set(x,y,z)
    scene.add(light)
  }
  lightAt(-4,7,4,0xfff4db,2.25)
  lightAt(1,4,-6,0x7efae3,2.8)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const angle = -.46
  let turn=angle, tilt=.275, bump=0, visible=false, frame, pointer
  function draw() {
    frame=0
    if (!visible || document.hidden || context.isContextLost()) return
    desk.rotation.set(tilt,turn + bump,0)
    desk.position.set(-.15,-.63,0)
    renderer.render(scene,camera)
    if (Math.abs(bump)>.002) {
      bump *= .8
      request()
    }
  }
  function request() {
    if (!frame) frame=requestAnimationFrame(draw)
  }
  function resize() {
    const width=canvas.clientWidth, height=canvas.clientHeight
    if (!width || !height) return
    const aspect=width/height
    const h=Math.max(3.18, 4.13/aspect)
    camera.left=-h*aspect
    camera.right=h*aspect
    camera.top=h
    camera.bottom=-h
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
    renderer.setSize(width,height,false)
    request()
  }
  function update(data) {
    display(data)
    bump=reduced.matches ? 0 : .095
    request()
  }
  canvas.addEventListener('pointerdown', event=>{
    if (!event.isPrimary || event.button!==0) return
    canvas.setPointerCapture(event.pointerId)
    pointer={x:event.clientX, y:event.clientY, tilt, turn}
  })
  canvas.addEventListener('pointermove',event=>{
    if (!pointer || !canvas.hasPointerCapture(event.pointerId)) return
    turn=THREE.MathUtils.clamp(pointer.turn+(event.clientX-pointer.x)*.009,-1.05,1.05)
    tilt=THREE.MathUtils.clamp(pointer.tilt+(event.clientY-pointer.y)*.005,.08,.49)
    request()
  })
  canvas.addEventListener('lostpointercapture',()=>{pointer=null})
  canvas.addEventListener('keydown',event=>{
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      turn=THREE.MathUtils.clamp(turn+(event.key==='ArrowLeft' ? -.15 : .15),-1.05,1.05)
    } else if(event.key==='Home') {
      turn=angle
      tilt=.275
    } else return
    event.preventDefault()
    request()
  })
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting; request()}).observe(canvas)
  document.addEventListener('visibilitychange',request)
  document.addEventListener('setup-plan',event=>update(event.detail))
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    canvas.hidden=true
  })
  canvas.addEventListener('webglcontextrestored',()=>{
    canvas.hidden=false
    resize()
  })
  display(window.setupPlan)
  canvas.hidden=false
  resize()
}

try {
  const canvas=document.getElementById('machine')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if (context) workstation(canvas,context)
} catch(error) {
  document.getElementById('machine').hidden=true
  console.warn('3D preview unavailable',error)
}
