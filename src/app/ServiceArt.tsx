import { useEffect, useRef } from 'react'

const TAU = 2 * Math.PI
const count = 5400
const { cos, sin } = Math

// Keep the same number of points on each surface so a dot can travel
// continuously from one sculpture to the next, even during rapid switches.
function surface(index: number, i: number) {
  const row = Math.floor(i / 30)
  const col = i % 30
  const u = (row / 180) * TAU
  const v = (col / 30) * TAU

  switch (index) {
    case 0: {
      // Project a grid on each face onto a cube with rounded edges.
      const a = (col - 14.5) / 15
      const b = ((row % 30) - 14.5) / 15
      const side = row % 60 < 30 ? -1 : 1
      const face = row < 60 ? [a, b, side] : row < 120 ? [side, a, b] : [b, side, a]
      const core = face.map(x => Math.max(-0.7, Math.min(0.7, x)))
      const edge = face.map((x, j) => x - core[j])
      const scale = 0.3 / Math.hypot(...edge)
      return core.map((x, j) => 0.77 * (x + scale * edge[j]))
    }
    case 1: {
      // A circular tube in the normal plane of a trefoil knot.
      const x = 0.32 * (sin(u) + 2 * sin(2 * u))
      const y = 0.32 * (cos(u) - 2 * cos(2 * u))
      const z = -0.36 * sin(3 * u)
      const dx = 0.32 * (cos(u) + 4 * cos(2 * u))
      const dy = 0.32 * (4 * sin(2 * u) - sin(u))
      const dz = -1.08 * cos(3 * u)
      const length = Math.hypot(dx, dy, dz)
      const flat = Math.hypot(dx, dy)
      const a = 0.19 * cos(v) / flat
      const b = 0.19 * sin(v) / length
      return [x - a * dy - b * dx * dz / flat, y + a * dx - b * dy * dz / flat, z + b * flat]
    }
    case 2: {
      // Equal-area latitude bands on a rippled sphere.
      const y = (Math.floor(i / 90) - 29.5) / 30
      const t = (i % 90) * TAU / 90 + y * 0.8
      const ring = Math.sqrt(1 - y * y)
      const r = 0.96 + 0.13 * ring * sin(5 * t + 8 * y) * cos(8 * y)
      return [r * ring * cos(t), r * y, r * ring * sin(t)]
    }
    case 3: {
      // Three gently undulating layers.
      const x = (i % 45 - 22) / 26
      const z = (Math.floor(i / 45) % 40 - 19.5) / 24
      const level = Math.floor(i / 1800) - 1
      return [x, level * 0.53 + 0.06 * sin(4 * x + level) * cos(3 * z), z]
    }
    default: {
      // A folded, fluted ribbon.
      const twist = 3 * u
      const width = (col / 29 - 0.5) * 0.95
      const r = 0.68 + width * cos(twist)
      return [r * cos(u), r * sin(u), width * sin(twist)]
    }
  }
}

// Bake the light falloff once instead of blurring thousands of dots per frame.
function makeLights() {
  return Array.from({ length: 24 }, (_, i) => {
    const depth = i / 23
    const dot = document.createElement('canvas')
    dot.width = dot.height = 32
    const ctx = dot.getContext('2d')!
    const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    const color = `hsl(${196 - 24 * depth} 100% ${34 + 55 * depth ** 3}%`
    const alpha = 0.15 + 0.85 * depth ** 1.5
    glow.addColorStop(0, `${color} / ${alpha})`)
    glow.addColorStop(0.24, `${color} / ${alpha * 0.88})`)
    glow.addColorStop(0.35, `${color} / ${alpha * 0.13})`)
    glow.addColorStop(1, `${color} / 0)`)
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, 32, 32)
    return dot
  })
}

export function ServiceArt({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const clock = useRef(0)
  const positions = useRef<number[][] | null>(null)

  useEffect(() => {
    const element = canvas.current!
    const ctx = element.getContext('2d')
    if (!ctx) return

    const target = Array.from({ length: count }, (_, i) => surface(index, i))
    const from = positions.current ?? target
    const points = positions.current = from.map(p => p.slice())
    const lights = makeLights()
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let elapsed = from === target ? 1 : 0
    let inView = false
    let frame = 0
    let previous = 0

    function draw(now: number) {
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0
      previous = now
      elapsed = motion.matches ? 1 : Math.min(1, elapsed + dt / 0.95)
      const mix = elapsed * elapsed * (3 - 2 * elapsed)
      const t = clock.current += dt
      const yaw = 0.58 + 0.48 * sin(t * 0.45)
      const pitch = 0.48 + 0.16 * sin(t * 0.52)
      const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch)
      const { width, height } = element
      ctx!.clearRect(0, 0, width, height)
      ctx!.globalCompositeOperation = 'lighter'
      for (let i = 0; i < count; i++) {
        const p = points[i]
        for (let j = 0; j < 3; j++) {
          p[j] = from[i][j] + (target[i][j] - from[i][j]) * mix
        }
        const x = p[0] * cy + p[2] * sy
        const back = p[2] * cy - p[0] * sy
        const y = p[1] * cp - back * sp
        const z = p[1] * sp + back * cp
        const scale = height * 0.37 / (1 - z * 0.15)
        const light = lights[Math.max(0, Math.min(23, Math.round(12 + 10 * z)))]
        const size = scale * (0.069 + 0.015 * z)
        ctx!.drawImage(light, width / 2 + x * scale - size / 2, height / 2 + y * scale - size / 2, size, size)
      }
      if (!motion.matches) frame = requestAnimationFrame(draw)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      previous = 0
      if (!inView || document.hidden) return
      const width = Math.round(element.clientWidth * Math.min(2, window.devicePixelRatio))
      if (!width) return
      if (element.width !== width) {
        element.width = width
        element.height = Math.round(width * 5 / 8)
      }
      frame = requestAnimationFrame(draw)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      refresh()
    })
    const resize = new ResizeObserver(refresh)
    visibility.observe(element)
    resize.observe(element)
    motion.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      resize.disconnect()
      motion.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [index])

  return <canvas ref={canvas} aria-hidden="true" width="800" height="500" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '8 / 5' }} />
}
