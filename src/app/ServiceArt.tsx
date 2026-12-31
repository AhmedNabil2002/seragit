import { useEffect, useRef } from 'react'

type Paint = CanvasRenderingContext2D
const { PI, sin, cos } = Math
const tau = PI * 2
const teal = '#3fffe1'
const coral = '#ff654b'
const clamp = (p:number) => Math.min(1, Math.max(0, p))

// Coordinates follow the roads, buildings and water in the 1536 × 1024 artwork.
const bridge = 'M380 856 C416 770 626 704 850 592 S1245 467 1430 388'
const serviceRoad = 'M762 407 Q824 467 689 461 C588 454 535 428 469 415 Q400 382 354 374'
const bypass = 'M1210 422 Q1120 399 1056 385 C906 350 864 340 964 307 L1084 268'
const facade = new Path2D('M1136 546 L1330 590 L1493 562 V670 L1329 704 L1136 657Z')

function road(d:string) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', d)
  const length = path.getTotalLength()
  const points = Array.from({length:401}, (_, i) => path.getPointAtLength(i * length / 400))
  return { shape:new Path2D(d), length, at:(p:number) => points[Math.round(clamp(p) * 400)] }
}

function glow(c:Paint, x:number, y:number, r:number, colour:string) {
  const g = c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,colour)
  g.addColorStop(1,colour + '00')
  c.fillStyle=g
  c.fillRect(x-r,y-r,r*2,r*2)
}

function ellipse(c:Paint, x:number, y:number, r:number, colour:string, width:number, ratio=1) {
  c.beginPath()
  c.ellipse(x,y,r,r*ratio,0,0,tau)
  c.lineWidth=width
  c.strokeStyle=colour
  c.stroke()
}

const crossing = road(bridge)
const dispatch = road(serviceRoad)
const north = road(bypass)

const districts = [[245,390],[296,694],[764,292],[1268,236],[1300,604]]
const connections = districts.map(([x,y],start) => districts.flatMap(([u,v],end) =>
  start===end ? [] : [road(`M${x} ${y} Q${(x+u)/2} ${Math.min(y,v)-175} ${u} ${v}`)]))

function connect(c:Paint,active:number,time:number) {
  // Send a staggered pulse from the selected landmark to the other four.
  c.save()
  c.lineCap='round'
  connections[active].forEach((route,i)=>{
    const phase=clamp((time-i*185)/1100)
    if(!phase) return
    c.globalAlpha=clamp((2600-time)/950)
    c.strokeStyle='#c7fafaaa'
    c.lineWidth=2
    c.setLineDash([phase*route.length,route.length+1])
    c.stroke(route.shape)
    c.strokeStyle=teal
    c.lineWidth=5
    c.setLineDash([0,Math.max(0,phase*route.length-105),105,route.length+1])
    c.stroke(route.shape)
    const {x,y}=route.at(phase)
    glow(c,x,y,32,teal)
    ellipse(c,x,y,5,'#fff',5)
  })
  c.restore()
}

function night(c:Paint, t:number) {
  c.save()
  c.globalCompositeOperation='lighter'
  // Traffic follows the bends of the bridge, in opposite lanes.
  for (const lane of [crossing,north]) {
    const n = lane===crossing ? 9 : 3
    for (let i=0;i<n;i++) {
      const reverse = i%2
      const phase=(i*.378 + (65+i*3)*t/lane.length)%1
      const {x,y}=lane.at(reverse ? 1-phase : phase)
      const offset=(reverse ? 1 : -1)*(lane===crossing ? 9 : 3)
      c.globalAlpha=Math.min(1,phase*14,(1-phase)*14)
      glow(c,x,y+offset,12,reverse ? '#ff5526':'#ffe7ad')
      c.fillStyle=reverse ? '#ff8a55':'#fff9cc'
      c.fillRect(x-3,y+offset-1,6,3)
    }
  }
  // The reflected light breaks up into thin ripples below each bridge lamp.
  for (const [x,y,depth] of [[631,774,78],[752,718,123],[873,654,220],[994,600,136],[112,511,56],[242,537,45]]) {
    for (let i=0;i<10;i++) {
      c.globalAlpha=.28+.25*sin(i*4+t*1.9)
      c.fillStyle=i%3===0 ? '#ffc451':'#48faff'
      c.fillRect(x+12*sin(t+i*5),y+depth*i/10+2*sin(2*t+i),9+8*cos(t*1.5+i),2)
    }
  }
  c.globalAlpha=.52+.42*cos(t*2.4)
  glow(c,818,16,18,'#ffa650')
  for (let i=0;i<8;i++) {
    c.globalAlpha=.23+.22*cos(t*3-i*.75)
    c.fillStyle='#6cffff'
    c.fillRect(1220+i*6,227+i*15,38,4)
  }
  c.restore()
}

function trace(c:Paint, route:ReturnType<typeof road>, progress:number, colour:string) {
  c.save()
  c.lineCap='round'
  c.setLineDash([progress*route.length,route.length+1])
  c.strokeStyle='#001922bc'
  c.lineWidth=21
  c.stroke(route.shape)
  c.lineWidth=10
  c.strokeStyle=colour
  c.stroke(route.shape)
  c.restore()
  const head=route.at(progress)
  glow(c,head.x,head.y,48,colour)
  ellipse(c,head.x,head.y,12,'white',6)
  return head
}

function pumps(c:Paint,t:number,p:number) {
  if (p>0) trace(c,dispatch,clamp(p*2.1),teal)
  for (const [x,y,r] of [[354,374,77],[231,412,85]]) {
    const fixed=p>.47
    const colour=fixed ? teal : '#ff825d'
    ellipse(c,x,y,r,colour,5,.26)
    glow(c,x,y,27+6*sin(t*4),colour)
    if (!fixed) continue
    c.save()
    c.translate(x,y)
    c.scale(1,.26)
    c.rotate(2*t)
    for(let i=0;i<4;i++) {
      c.rotate(PI/2)
      c.fillStyle='#94fffd'
      c.fillRect(2,-5,r*.75,10)
    }
    c.restore()
    const ring=(t*.85)%1
    c.globalAlpha=1-ring
    ellipse(c,x,y,r+95*ring,teal,6,.29)
    c.globalAlpha=1
  }
}

function freight(c:Paint,p:number) {
  const phase=clamp(p*1.12)
  const pos=trace(c,crossing,phase,teal)
  const before=crossing.at(phase-.012), after=crossing.at(phase+.012)
  c.save()
  c.translate(pos.x,pos.y-12)
  c.rotate(Math.atan2(after.y-before.y,after.x-before.x))
  c.fillStyle='#092635'
  c.fillRect(-43,-30,77,33)
  c.fillStyle='#f7943b'
  c.fillRect(-39,-27,49,24)
  c.fillStyle='#ffd08b'
  for(let i=0;i<6;i++) c.fillRect(-36+i*8,-26,3,21)
  c.fillStyle='white'
  c.fillRect(14,-22,17,20)
  c.fillStyle='#14546a'
  c.fillRect(21,-20,10,9)
  for(const x of [-31,-16,21]) {
    ellipse(c,x,3,6,'#031322',7)
    ellipse(c,x,3,2,'#fff',3)
  }
  c.restore()
}

function traffic(c:Paint,t:number,p:number) {
  c.save()
  c.translate(763,305)
  c.scale(1,.68)
  const radius=480*clamp(4*p)
  const angle=p*1.55*tau
  if(p<.92) {
    for(let i=0;i<3;i++) ellipse(c,0,0,radius*(i+1)/3,'#8ffffca6',3)
    const fan=c.createConicGradient(angle,0,0)
    fan.addColorStop(0,'#40ffe100')
    fan.addColorStop(.76,'#40ffe100')
    fan.addColorStop(1,'#40ffe1b3')
    c.fillStyle=fan
    c.beginPath()
    c.arc(0,0,radius,0,tau)
    c.fill()
  }
  c.restore()
  if(p<.62) return
  const x=880, y=576
  glow(c,x,y,76,coral)
  ellipse(c,x,y,54+7*sin(t*3),coral,7)
  c.fillStyle='#280e09'
  c.beginPath()
  c.arc(x,y,40,0,tau)
  c.fill()
  c.fillStyle='#ffbd72'
  c.fillRect(x-6,y-25,12,30)
  c.fillRect(x-6,y+12,12,11)
}

function shield(c:Paint,p:number) {
  c.save()
  c.translate(1260,290)
  const k=clamp(4*p)
  c.scale(k,k)
  const barrier=new Path2D('M0 -103 Q52 -70 96 -69 C93 15 86 77 0 114 C-86 77 -93 15 -96 -69 Q-52 -70 0 -103Z')
  c.fillStyle='#011f30d1'
  c.strokeStyle=teal
  c.lineWidth=9
  c.fill(barrier)
  c.stroke(barrier)
  c.lineCap='round'
  if(p<.83){
    for(let i=0;i<3;i++){
      const q=clamp((p-.12*i-.18)*2.3)
      if(q<=0||q>=1) continue
      const x=(i===1?1:-1)*(95+400*Math.abs(q-.65))
      const y=i*50-58
      glow(c,x,y,36,coral)
      ellipse(c,x,y,12,'#ff856c',5)
    }
  }else{
    c.beginPath()
    c.moveTo(-40,0)
    c.lineTo(-9,31)
    c.lineTo(46,-28)
    c.stroke()
  }
  c.restore()
}

function studio(c:Paint,p:number) {
  c.save()
  c.clip(facade)
  c.beginPath()
  c.rect(1100,490,410*clamp(p*1.15),250)
  c.clip()
  c.transform(1,.22,0,1,1134,544)
  c.fillStyle='#06283d'
  c.fillRect(0,0,200,118)
  c.fillStyle=teal
  c.fillRect(15,15,38,10)
  c.fillStyle='#efefef'
  c.fillRect(15,46,144,8)
  c.fillRect(15,63,107,6)
  c.fillStyle='#ea8861'
  c.fillRect(15,87,73,17)
  c.transform(1,-.4,0,1,200,44)
  c.fillStyle='#155769'
  c.fillRect(0,0,180,130)
  c.scale(.4,.4)
  c.translate(51,83)
  c.fillStyle=teal
  c.fill(new Path2D('M0 62 62 0H120L60 62 89 91 182 0H238L300 62 238 124H180L240 62 211 33 118 124H62Z'))
  c.restore()
  if(p<.88){
    c.fillStyle='#fff'
    c.fillRect(1100+410*p*1.15,530,5,190)
  }
}

interface SceneProps {
  active:number
  run:number
  onComplete:(finished:boolean)=>void
}

export function ServiceArt({active,run,onComplete}:SceneProps) {
  const canvas=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const el=canvas.current!
    const ctx=el.getContext('2d')
    if(!ctx) {
      if(run) onComplete(true)
      return
    }
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let visible=false, last=0, elapsed=0, frame=0, complete=false
    function animate(now:number) {
      if (!ctx) return
      const still=reduced.matches
      if(last) elapsed+=Math.min(80,now-last)
      last=now
      const t=still ? 0 : now/1000
      const p=run ? (still || complete) ? 1 : clamp(elapsed/3200) : 0
      ctx.clearRect(0,0,1536,1024)
      night(ctx,t)
      if (!run && !still && elapsed<2600) connect(ctx,active,elapsed)
      if (active===0) pumps(ctx,t,p)
      if (run) {
        if(active===1) freight(ctx,p)
        if(active===2) traffic(ctx,t,p)
        if(active===3) shield(ctx,p)
        if(active===4) studio(ctx,p)
        if(p===1 && !complete) {
          complete=true
          onComplete(true)
        }
      }
      if (!still) frame=requestAnimationFrame(animate)
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last=0
      if(!ctx || !visible || document.hidden) return
      const w=Math.max(1, Math.min(1536,Math.ceil(el.clientWidth*devicePixelRatio)))
      if(el.width!==w) {
        el.width=w
        el.height=Math.round(w*2/3)
      }
      ctx.setTransform(el.width/1536,0,0,el.height/1024,0,0)
      animate(performance.now())
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible=entry.intersectionRatio>=.2
      refresh()
    },{threshold:.2})
    const resize = new ResizeObserver(refresh)
    observer.observe(el)
    resize.observe(el)
    document.addEventListener('visibilitychange',refresh)
    reduced.addEventListener('change',refresh)
    return () => {
      observer.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange',refresh)
      reduced.removeEventListener('change',refresh)
      cancelAnimationFrame(frame)
    }
  },[active,run,onComplete])
  return <canvas ref={canvas} width={1536} height={1024} aria-hidden="true" />
}
