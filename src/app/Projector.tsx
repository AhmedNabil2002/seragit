import { useEffect, useRef } from 'react'
import { useLocale } from './locale'

type Point = [number, number]
const { cos, sin, hypot, PI } = Math

// Single outline of public/mark.svg, with the overlapping seams removed.
const outline: Point[] = [
  [0,62],[62,0],[120,0],[60,62],[89,91],[182,0],[238,0],
  [300,62],[238,124],[180,124],[240,62],[211,33],[118,124],[62,124],
]
const next = (index: number) => (index + 1) % outline.length
const normals = outline.map(([x,y], i) => {
  const [x1,y1] = outline[next(i)]
  const length = hypot(x1-x, y1-y)
  return [(y-y1)/length, (x1-x)/length]
})

// Offset both edges at each vertex by the same distance for a uniform bevel.
const miters = normals.map(([x,y], i) => {
  const [a,b] = normals[(i+normals.length-1)%normals.length]
  const weight = 1/(1 + a*x + b*y)
  return [(a+x)*weight, (b+y)*weight]
})

function drawMark(ctx:CanvasRenderingContext2D, time:number, mouseX:number, mouseY:number, focus:number, reveal:number) {
  const yaw = -.32 + .14 * sin(time*.76) + .43 * mouseX
  const pitch = .24 + .09 * cos(time*.85) - .36 * mouseY
  const roll = -.115 + .036*sin(time) + mouseX*.065
  const scale = 1.78 + focus*.1
  const cy = cos(yaw), sy = sin(yaw), cx = cos(pitch), sx = sin(pitch)
  const cr = cos(roll), sr = sin(roll)

  function project(x:number, y:number, z:number):Point {
    const u = x*cy + z*sy
    const depth = z*cy - x*sy
    const v = y*cx - depth*sx
    const k = scale*850/(850 - (depth*cx + y*sx))
    return [(u*cr - v*sr)*k, (u*sr + v*cr)*k]
  }
  const ring = (depth:number, inset:number) => outline.map(([x,y],i) =>
    project(x-150 + miters[i][0]*inset, y-62 + miters[i][1]*inset, depth))
  const path = (points:Point[]) => {
    ctx.beginPath()
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y))
    ctx.closePath()
  }
  const paint = (a:Point, b:Point, colors:string[]) => {
    const gradient = ctx.createLinearGradient(...a,...b)
    colors.forEach((color,i) => gradient.addColorStop(i/(colors.length-1),color))
    return gradient
  }
  const back = ring(-25,2), base = ring(19,0), bevel = ring(24,2.8), face = ring(25,4)
  const wall = (near:Point[],far:Point[],rim:boolean) => {
    for(let i=0;i<near.length;i++){
      const j=next(i)
      const [x,y] = near[i], [u,v] = near[j]
      const facing = (u-x)*(far[i][1]-y)-(v-y)*(far[i][0]-x)
      if (facing>=0) continue
      const bright = normals[i][1]>.3 || normals[i][0]>.6
      const colors = rim
        ? bright ? ['#30abc1','#e0ffff','#1dfbf2','#bbfff9'] : ['#064660','#21c9c1','#fbffff','#2bd1d1']
        : bright ? ['#009590','#09688b','#022638','#0cbfca','#b1fffc'] : ['#00334a','#058291','#002b50','#001e32','#02adad']
      path([near[i],near[j],far[j],far[i]])
      ctx.fillStyle = paint(near[i],near[j], colors)
      ctx.fill()
      ctx.strokeStyle=rim?'#94ffefaa':'#6cefff88'
      ctx.lineWidth=rim?1.45:1
      ctx.stroke()
    }
  }
  ctx.save()
  ctx.translate(501+mouseX*23, 298 + 10*sin(time*1.4) + mouseY*14 - focus*12)
  // Light travels up the same projected geometry, from wireframe to glass.
  const scan = 230 - 460 * reveal
  if (reveal < 1) {
    path(back)
    ctx.strokeStyle='#66fbff99'
    ctx.lineWidth=2
    ctx.stroke()
    ctx.beginPath()
    face.forEach(([x,y],i) => {
      ctx.moveTo(x,y)
      ctx.lineTo(...back[i])
    })
    ctx.stroke()
    path(face)
    ctx.fillStyle='#08eceb33'
    ctx.fill()
    ctx.strokeStyle='#b7fffd'
    ctx.lineWidth=3
    ctx.stroke()
    ctx.save()
    ctx.clip()
    ctx.fillStyle=paint([0,scan-74],[0,scan],['#1fffea00','#32ffef88','#edffff'])
    ctx.fillRect(-400,scan-74,800,74)
    ctx.restore()
    ctx.save()
    ctx.beginPath()
    ctx.rect(-400,scan,800,500)
    ctx.clip()
  }
  path(back)
  ctx.fillStyle='#063c50'
  ctx.fill()
  wall(base,back,false)
  wall(bevel,base,true)
  wall(face,bevel,true)
  path(face)
  ctx.fillStyle = paint([-105,-140],[15,135],['#a7fff9','#24ffdc','#00d2ca','#0086bf','#0edadd','#b4fff8'])
  ctx.fill()
  ctx.save()
  ctx.clip()
  // Internal reflections and moving softbox highlights, clipped to the front plane.
  ctx.globalCompositeOperation='screen'
  path(ring(-16,4))
  ctx.fillStyle='#0a87b65c'
  ctx.fill()
  ctx.strokeStyle='#a1ffff77'
  ctx.lineWidth=2
  ctx.stroke()
  const shift = 340*sin(time*.65) + mouseX*250
  ctx.fillStyle = paint([shift-180,-30],[shift+120,120],['#fff0','#d4fffe08','#cefff8ac','#6ff5ff0f','#fff0'])
  ctx.fillRect(-400,-300,800,600)
  ctx.lineWidth=.85
  ctx.strokeStyle='#efffff80'
  path(ring(25,6.5))
  ctx.stroke()
  ctx.restore()
  path(face)
  ctx.strokeStyle=paint([-200,-75],[235,80],['#ccffff','#21ffdf','#ffffff','#92ffff','#08edd7'])
  ctx.lineWidth=2.25
  ctx.stroke()
  if (reveal < 1) {
    ctx.restore()
    ctx.globalAlpha=sin(PI*reveal)
    ctx.fillStyle=paint([-355,scan],[355,scan],['#24edff00','#18faff','#edffff','#18faff','#24edff00'])
    ctx.fillRect(-355,scan-1.5,710,3)
  }
  ctx.restore()
}

function drawLight(ctx:CanvasRenderingContext2D, t:number, mirror:boolean, x:number, y:number, active:number) {
  const source = mirror ? 450 : 550
  const center = 501 + x*23
  const beam = ctx.createLinearGradient(0,350,0,730)
  beam.addColorStop(0,'#15d7df00')
  beam.addColorStop(.75,'#0cfbfc21')
  beam.addColorStop(1,'#98fffabe')
  ctx.save()
  ctx.globalCompositeOperation='lighter'
  ctx.fillStyle=beam
  ctx.beginPath()
  ctx.moveTo(source-8,724)
  ctx.lineTo(center-198,338)
  ctx.lineTo(center+198,338)
  ctx.lineTo(source+8,724)
  ctx.fill()
  for(let i=0;i<3;i++){
    const h = 72+i*24+sin(t+i)*8
    ctx.beginPath()
    ctx.ellipse(source+(center-source)*h/420,724-h, h*.46+active*20,h*.092,-.065,0,2*PI)
    ctx.strokeStyle='rgba(44,253,247,'+ (.28+.18*sin(t*2+i)) +')'
    ctx.lineWidth=1.1
    ctx.stroke()
  }
  for(let i=0;i<116;i++){
    const age = (i*.61803 + t*(.12+.016*(i%10)))%1
    const angle = i*2.391 + t*.22
    const offset = (.26+(i%12)/16) * (182+active*75)
    const radius = 8+offset*age
    const px=source+(center-source)*age+cos(angle)*radius
    const py=724-age*(385-y*14)+sin(angle)*radius*.25
    ctx.globalAlpha=sin(PI*age)*(.22+(i%5)*.17)
    ctx.fillStyle=i%2?'#99fff4':'#0bbed9'
    ctx.fillRect(px,py,i%3+1,i%6===0?9:2)
  }
  ctx.globalAlpha=1
  const glow = (px:number,py:number,r:number,opacity:number) => {
    const g=ctx.createRadialGradient(px,py,0,px,py,r)
    g.addColorStop(0,'rgba(58,252,225,'+opacity+')')
    g.addColorStop(1,'rgba(10,208,230,0)')
    ctx.fillStyle=g
    ctx.fillRect(px-r,py-r,r*2,r*2)
  }
  glow(source,724,80+sin(t*3)*18+active*34,.5)
  glow(center,310,267+active*70,.23)
  ctx.restore()
}

export function Projector({ paused }: { paused:boolean }) {
  const {lang} = useLocale()
  const canvas = useRef<HTMLCanvasElement>(null)
  const started = useRef<number | null>(null)
  useEffect(() => {
    if (paused) return
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0, visible=false, dx=0, dy=0, x=0, y=0, focus=0, goal=0
    const draw = (now:number) => {
      started.current ??= now
      const t = motion.matches ? 0 : now/1000
      const reveal = motion.matches ? 1 : Math.max(0,Math.min(1,(now-started.current-140)/1020))
      x+=(dx-x)*.085
      y+=(dy-y)*.085
      focus+=(goal-focus)*.08
      ctx.clearRect(0,0,1000,1000)
      drawLight(ctx,t,lang==='ar',x,y,focus)
      drawMark(ctx,t,x,y,focus,reveal)
      if(!motion.matches) frame=requestAnimationFrame(draw)
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      if(!visible || document.hidden) return
      const size = Math.max(1,Math.min(1600,Math.round(el.clientWidth*devicePixelRatio)))
      if (el.width !== size) el.width=el.height=size
      ctx.setTransform(size/1000,0,0,size/1000,0,0)
      if(motion.matches) x=dx=y=dy=focus=goal=0
      draw(performance.now())
    }
    const move = (event:PointerEvent) => {
      if(motion.matches) return
      const r=el.getBoundingClientRect()
      const px=(event.clientX-r.left)/r.width, py=(event.clientY-r.top)/r.height
      dx=Math.tanh((px-.5)*3.5)
      dy=Math.tanh((py-.31)*3.5)
      goal=px>0 && px<1 && py>0 && py<1 ? 1 : 0
    }
    const reset = () => { dx=dy=goal=0 }
    const surface=el.closest('section')!
    const watch = new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;refresh()})
    watch.observe(el)
    const resize=new ResizeObserver(refresh)
    resize.observe(el)
    surface.addEventListener('pointermove',move)
    surface.addEventListener('pointerleave',reset)
    document.addEventListener('visibilitychange',refresh)
    motion.addEventListener('change',refresh)
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
      resize.disconnect()
      surface.removeEventListener('pointermove',move)
      surface.removeEventListener('pointerleave',reset)
      document.removeEventListener('visibilitychange',refresh)
      motion.removeEventListener('change',refresh)
    }
  },[lang,paused])
  return <span className="projector" aria-hidden="true">
    <img src="/projector.webp" alt="" width="1254" height="1254" fetchPriority="high"/>
    <canvas ref={canvas} width={1000} height={1000} />
  </span>
}
