import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Layers, Pause, Play, RotateCcw, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useLocale } from './locale'
import { projects } from './projects'
import { Dialog, Label } from './Shared'
import '../styles/hero.css'

function Atmosphere() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: -999, y: -999, active: false })

  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')

    const nodes = Array.from({ length: 78 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      size: 0.9 + (i % 4) * 0.55,
      phase: Math.random() * Math.PI * 2,
    }))

    let frame = 0
    let visible = false

    const draw = (time: number) => {
      const { width, height } = el
      const t = time * 0.001
      ctx.clearRect(0, 0, width, height)

      const px = pointer.current.x
      const py = pointer.current.y
      const hasMouse = pointer.current.active

      const pts = nodes.map(n => {
        n.x = (n.x + n.vx + 1) % 1
        n.y = (n.y + n.vy + 1) % 1
        let sx = n.x * width
        let sy = n.y * height
        if (hasMouse) {
          const dx = sx - px
          const dy = sy - py
          const d = Math.hypot(dx, dy)
          if (d < 190 && d > 1) {
            const pull = (1 - d / 190) * 16
            sx += (dx / d) * pull
            sy += (dy / d) * pull
          }
        }
        return { x: sx, y: sy, size: n.size, pulse: 0.35 + 0.35 * Math.sin(t * 1.6 + n.phase) }
      })

      // Connect nearby nodes into a live neural engineering mesh
      ctx.lineWidth = 1
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.16
            ctx.strokeStyle = `rgba(49, 234, 210, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        if (hasMouse) {
          const md = Math.hypot(a.x - px, a.y - py)
          if (md < 185) {
            ctx.strokeStyle = `rgba(122, 255, 239, ${(1 - md / 185) * 0.42})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(px, py)
            ctx.stroke()
          }
        }
      }

      for (const p of pts) {
        ctx.fillStyle = `rgba(188, 255, 250, ${p.pulse})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    const refresh = () => {
      cancelAnimationFrame(frame)
      el.width = el.clientWidth
      el.height = el.clientHeight
      if (visible && !reduce.matches && !document.hidden) frame = requestAnimationFrame(draw)
    }

    const onMove = (e: globalThis.PointerEvent) => {
      const rect = el.getBoundingClientRect()
      pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
    }
    const onLeave = () => { pointer.current.active = false }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh() })
    observer.observe(el)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    reduce.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('resize', refresh)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      reduce.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('resize', refresh)
    }
  }, [])

  return <canvas className="sparks" ref={canvas} aria-hidden="true" />
}

const worlds = [
  {
    id: 'industrial',
    icon: Activity,
    tab: { en: 'Industrial Core', ar: 'الأنظمة الصناعية' },
    short: { en: 'Industry', ar: 'الصناعة' },
    tag: 'SCADA // CMMS // EAM',
    headline: { en: 'Maintenance across 20+ facilities', ar: 'إدارة الصيانة في أكثر من ٢٠ منشأة' },
    cmd: 'seragit.sync("MED", assets)',
    statA: { val: '500+', lbl: { en: 'Assets tracked', ar: 'معدّة مُدارة' } },
    statB: { val: '99.9%', lbl: { en: 'System uptime', ar: 'توافر النظام' } },
    route: '/projects/med',
    cta: { en: 'Explore MED', ar: 'استكشف نظام MED' },
    bars: [68, 84, 58, 92, 76, 96, 82, 90],
  },
  {
    id: 'ai',
    icon: Cpu,
    tab: { en: 'AI Lab', ar: 'مختبر الذكاء' },
    short: { en: 'AI Lab', ar: 'الذكاء' },
    tag: 'ML // PREDICTIVE // OCR',
    headline: { en: 'Pump monitoring simulation', ar: 'محاكاة مراقبة مضخّة مياه' },
    cmd: 'ai.forecast("pump-04", sensors)',
    statA: { val: '62 °C', lbl: { en: 'Temperature', ar: 'درجة الحرارة' } },
    statB: { val: '1.4 mm/s', lbl: { en: 'Vibration', ar: 'الاهتزاز' } },
    route: '/solutions',
    cta: { en: 'Open AI Lab', ar: 'جرّب مختبر الحلول' },
    bars: [44, 72, 95, 63, 88, 98, 79, 94],
  },
  {
    id: 'platforms',
    icon: ShieldCheck,
    tab: { en: 'Digital Products', ar: 'المنصات الرقمية' },
    short: { en: 'Products', ar: 'المنصات' },
    tag: 'REACT // NODE // RTL',
    headline: { en: 'Platforms for freight and travel', ar: 'منصات لوجستية وسياحية' },
    cmd: 'ship(["ON Jet", "Doroub"])',
    statA: { val: '200+', lbl: { en: 'Projects delivered', ar: 'مشروع منجز' } },
    statB: { val: '10+', lbl: { en: 'Years in business', ar: 'سنوات خبرة' } },
    route: '/process',
    cta: { en: 'Our process', ar: 'منهجية العمل' },
    bars: [76, 62, 85, 91, 84, 74, 95, 99],
  },
] as const

function EngineeringPrism() {
  const { lang, t } = useLocale()
  const [worldIdx, setWorldIdx] = useState(0)
  const [exploded, setExploded] = useState(false)

  const world = worlds[worldIdx]

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || exploded || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.setProperty('--rx', -ny * 14 + 'deg')
    e.currentTarget.style.setProperty('--ry', nx * 16 + 'deg')
  }

  return (
    <div
      className={'hero-prism-wrap' + (exploded ? ' exploded' : '')}
      onPointerMove={handleMove}
      onPointerLeave={e => {
        e.currentTarget.style.removeProperty('--rx')
        e.currentTarget.style.removeProperty('--ry')
      }}
    >
      <div className="prism-toolbar">
        <div className="prism-tabs" role="group" aria-label={t('Engineering examples', 'نماذج هندسية')}>
          {worlds.map((w, i) => {
            const Icon = w.icon
            return (
              <button
                key={w.id}
                type="button"
                aria-label={w.tab[lang]}
                aria-pressed={worldIdx === i}
                onClick={() => setWorldIdx(i)}
              >
                <Icon size={14} />
                <span>{w.tab[lang]}</span><span className="prism-short">{w.short[lang]}</span>
              </button>
            )
          })}
        </div>
        <button
          type="button"
          className={'prism-explode' + (exploded ? ' active' : '')}
          aria-pressed={exploded}
          aria-label={t('Toggle 3D layer view', 'تبديل طريقة عرض الطبقات')}
          onClick={() => setExploded(e => !e)}
          title={t('Toggle 3D layer view', 'تفكيك الطبقات ثلاثي الأبعاد')}
        >
          <Layers size={14} />
          <span>{exploded ? t('Stack', 'تجميع') : t('3D Layers', 'طبقات 3D')}</span>
        </button>
      </div>

      <div className="prism-scene">
        {/* Orbital ring glow behind the 3D stack */}
        <div className="prism-orbit" aria-hidden="true">
          <i /><i />
        </div>

        {/* Layer 1: Security & Cloud Foundation */}
        <div className="prism-layer layer-base" dir="ltr">
          <div className="layer-head">
            <span><ShieldCheck size={14} /> CLOUD &amp; SECURITY CORE</span>
            <b>ZERO-TRUST</b>
          </div>
          <div className="layer-nodes">
            <span>Azure Cloud</span>
            <span>PostgreSQL</span>
            <span>Sophos WAF</span>
            <span>Docker</span>
          </div>
        </div>

        {/* Illustrative code and readings, separate from the project figures. */}
        <div className="prism-layer layer-mid" key={world.id}>
          <div className="layer-head" dir="ltr">
            <span><Terminal size={14} /> {world.tag}</span>
            <span className="live-pill"><i /> DEMO</span>
          </div>
          <strong>{world.headline[lang]}</strong>
          <code dir="ltr">{world.cmd}</code>
          <div className="wave-bars" aria-hidden="true" dir="ltr">
            {world.bars.map((h, i) => (
              <i key={i} style={{ '--h': `${h}%`, '--d': `${i * 90}ms` } as CSSProperties} />
            ))}
          </div>
        </div>

        {/* Layer 3: Floating Holographic Metrics & CTA */}
        <div className="prism-layer layer-top">
          <div className="top-stats">
            <div>
              <b className="gradient" dir="ltr">{world.statA.val}</b>
              <span>{world.statA.lbl[lang]}</span>
            </div>
            <div>
              <b className="gradient" dir="ltr">{world.statB.val}</b>
              <span>{world.statB.lbl[lang]}</span>
            </div>
          </div>
          <Link className="prism-go" to={world.route}>
            <span>{world.cta[lang]}</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const { lang, t } = useLocale()
  const [slide, setSlide] = useState(0)
  const [playing, setPlaying] = useState(false)
  const { key, hash } = useLocation()
  useEffect(() => { if (!hash) setSlide(0) }, [key, hash])
  const project = projects[slide - 1]
  const swipe = useRef([0, 0])
  const change = (offset: number) => {
    setSlide(i => (i + offset + 3) % 3)
    // Compact layouts place the controls below the preview, out of sight of the title.
    if (window.scrollY > 80) window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return <section className="hero" aria-label={t('Highlights', 'أبرز الأعمال')}
    onTouchStart={e => { swipe.current = [e.touches[0].clientX, e.touches[0].clientY] }}
    onTouchEnd={e => {
      if (playing || e.touches.length) return
      const delta = e.changedTouches[0].clientX - swipe.current[0]
      if (Math.abs(delta) > 65 && Math.abs(e.changedTouches[0].clientY - swipe.current[1]) < 40) change(delta < 0 ? 1 : -1)
    }}>
    <div className={'scene' + (project ? ' scene-muted' : '')} aria-hidden="true">
      <picture>
        <source media="(max-width: 760px), (max-aspect-ratio: 1/1)" srcSet="/seragit-glass.webp" />
        <img src={lang === 'ar' ? '/seragit-glass.webp' : '/seragit-landscape.webp'} alt="" />
      </picture>
      <div className="glint" />
      <Atmosphere />
    </div>
    <div className="hero-frame wrap">
      <div className="hero-stage" aria-live="polite" key={slide}>
        <div className="hero-copy">
          <Label>{project ? project.category[lang] : t('Since 2012 · Software & AI Engineering', 'منذ ٢٠١٢ · هندسة البرمجيات والذكاء الاصطناعي')}</Label>
          <h1>
            <span>{project ? project.name[lang].split(' ').slice(0, -1).join(' ') : t('We engineer', 'نصنع برمجيات')}</span>
            <span className="gradient">{project ? project.name[lang].split(' ').at(-1) : t('living systems.', 'تُغيّر الواقع.')}</span>
          </h1>
          <p>{project ? project.intro[lang] : t('Your digital backbone for industrial transformation — combining custom enterprise software, predictive AI, cybersecurity, and high-craft web platforms.', 'أساسك الرقمي للتحول الصناعي — ندمج البرمجيات المؤسسية والذكاء الاصطناعي والأمن السيبراني والمنصات الرقمية في تجربة واحدة.')}</p>
          <div className="hero-actions">
            <Link className="pill primary" to={project ? '/projects/' + project.id : '/services'}>
              <Sparkles size={17} />
              {project ? t('View project', 'تفاصيل المشروع') : t('Explore services', 'استكشف خدماتنا')}
              <ArrowUpRight />
            </Link>
            <button className="play" onClick={() => setPlaying(true)} aria-haspopup="dialog">
              <span className="round"><Play fill="currentColor" strokeWidth={1.4} /></span>
              {t('Play showreel', 'شاهد العرض')}
            </button>
          </div>
          {!project && (
            <div className="hero-badges">
              <span><strong dir="ltr">200+</strong> {t('Projects', 'مشروع')}</span>
              <span><strong dir="ltr">150+</strong> {t('Clients', 'عميل')}</span>
              <span><strong dir="ltr">10+</strong> {t('Years', 'سنوات خبرة')}</span>
            </div>
          )}
        </div>
        {project ? (
          <Link className="hero-browser" to={'/projects/' + project.id}>
            <img src={'/work/' + project.id + '.webp'} width={2160} height={1500} alt={project.alt[lang][0]} />
          </Link>
        ) : (
          <EngineeringPrism />
        )}
      </div>
      <div className="hero-controls">
        <Link to="/#partners" className="scroll-link"><span><ArrowDown size={18} /></span>{t('Scroll to explore', 'مرّر للاستكشاف')}</Link>
        <div className="switcher" dir="ltr">
          <div className="counter">0{slide + 1}<div><i style={{ transform: 'translateX(' + slide * 100 + '%)' }} /></div><span>03</span></div>
          <button className="round" onClick={() => change(-1)} aria-label={t('Previous slide', 'الشريحة السابقة')}><ArrowLeft /></button>
          <button className="round" onClick={() => change(1)} aria-label={t('Next slide', 'الشريحة التالية')}><ArrowRight /></button>
        </div>
      </div>
    </div>
    {playing && <Reel close={() => setPlaying(false)} />}
  </section>
}

function Reel({ close }: { close: () => void }) {
  const { lang, t } = useLocale()
  const [elapsed, seek] = useState(0)
  const [paused, pause] = useState(false)
  const duration = 20
  const ended = elapsed >= duration
  const index = Math.min(4, Math.floor(elapsed / 4))
  const project = projects[index - 1]
  useEffect(() => {
    if (paused || ended) return
    let last = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      const delta = Math.min(.15, (now - last) / 1000)
      if (!document.hidden) seek(time => Math.min(duration, time + delta))
      last = now
    }, 40)
    return () => clearInterval(timer)
  }, [paused, ended])
  const toggle = () => {
    if (ended) seek(0)
    pause(!ended && !paused)
  }
  const Icon = ended ? RotateCcw : paused ? Play : Pause
  return <Dialog label={t('Seragit showreel', 'عرض سيراجيت')} className="reel" onClose={close}>
    <div className="reel-stage" key={index} style={{ '--time': (elapsed - index * 4) / 4 } as CSSProperties}>
      {project ? <>
        <div className="reel-frames">
          <img src={'/work/' + project.id + '.webp'} alt={project.alt[lang][0]} />
          <img src={'/work/' + project.id + '-detail.webp'} alt={project.alt[lang][1]} />
        </div>
        <div className="reel-title"><Label>{project.category[lang]}</Label><strong>{project.name[lang]}</strong></div>
      </> : <div className="reel-brand">
        <img src="/mark.svg" alt="" /><strong>SERAGIT</strong>
        <span>{index === 0 ? t('Design. Code. Motion.', 'تصميم. برمجة. حركة.') : 'info@seragit.com'}</span>
      </div>}
    </div>
    <div className="reel-controls" dir="ltr">
      <button aria-label={ended ? t('Replay', 'إعادة') : paused ? t('Play', 'تشغيل') : t('Pause', 'إيقاف مؤقت')} onClick={toggle}><Icon /></button>
      <input aria-label={t('Showreel position', 'موضع العرض')} type="range" min="0" max={duration} value={elapsed} step=".1" onChange={e => seek(+e.target.value)} />
      <span>0:{Math.floor(elapsed).toString().padStart(2, '0')} / 0:20</span>
    </div>
  </Dialog>
}
