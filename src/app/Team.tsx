import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, Camera, PenTool } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Person, type EngineerId } from './Characters'
import { useLocale } from './locale'
import { engineers, type Engineer } from './engineers'
import { Dialog, Label } from './Shared'
import '../styles/team.css'

// Assemble the head, jaw and shoulders individually before the scan reveals each portrait.
const plates = [
  '0 0, 50% 0, 50% 21%, 0 32%',
  '50% 0, 100% 0, 100% 32%, 50% 21%',
  '0 32%, 50% 21%, 50% 39%, 0 47%',
  '50% 21%, 100% 32%, 100% 47%, 50% 39%',
  '0 47%, 50% 39%, 100% 47%, 100% 59%, 50% 54%, 0 59%',
  '0 59%, 50% 54%, 50% 77%, 0 93%',
  '50% 54%, 100% 59%, 100% 93%, 50% 77%',
  '0 93%, 50% 77%, 100% 93%, 100% 100%, 0 100%',
]

function scan(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', (e.clientX - box.left) + 'px')
  e.currentTarget.style.setProperty('--y', (e.clientY - box.top) + 'px')
}

function Portrait({ person }: { person: Engineer }) {
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function reveal(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch' && e.type === 'pointermove') return
    scan(e)
    const layer = e.currentTarget
    layer.classList.add('scanning')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => layer.classList.remove('scanning'), 1550)
  }
  return <div className="portrait" aria-hidden="true" onPointerMove={reveal} onPointerDown={reveal}
    onPointerLeave={e => e.currentTarget.classList.remove('scanning')}>
    <div className="robot">
      {plates.map((plate, i) => <i key={i} style={{
        clipPath: 'polygon(' + plate + ')',
        '--slide': (i % 2 ? 1 : -1) * (40 + (i * 17) % 38) + '%',
        '--rise': (i - 3) * 21 + '%',
        '--twist': (i % 2 ? -1 : 1) * (27 + i * 5) + 'deg',
        '--stagger': ((i * 5) % 8) * 66 + 'ms',
      } as CSSProperties} />)}
    </div>
    <img src={'/crew/' + person.id + '.webp'} alt="" width="1024" height="1536" loading="lazy" />
    <b className="scan" />
    <div className="xray"><i /><b /></div>
  </div>
}

const scenes: Record<EngineerId, string> = {
  atef: '/projects', amr: '/solutions', fares: '/solutions', seif: '/services',
  nabil: '/process', mosalam: '/process', basmala: '/team', ibrahim: '/about', manager: '/news',
}

const position = (n: number) => String(n).padStart(2, '0')

function SwitchStyle({illustrated, toggle}: {illustrated:boolean; toggle:()=>void}) {
  const {t} = useLocale()
  const Icon = illustrated ? Camera : PenTool
  return <button type="button" className="pill cast-switch" onClick={toggle}>
    <Icon/>{illustrated ? t('View portraits','شوف الصور') : t('Cartoon mode','شوفنا كرتون')}
  </button>
}

function Profile({ start, close, cartoon }: { start: number; close: () => void; cartoon: boolean }) {
  const { t, lang } = useLocale()
  const [drawn, setDrawn] = useState(cartoon)
  const [index, setIndex] = useState(start)
  const member = engineers[index]
  const step = useCallback((by: number) => setIndex(i => (i + by + engineers.length) % engineers.length), [])
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => { scroller.current?.scrollTo(0, 0) }, [index])
  useEffect(() => {
    function move(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', move)
    return () => window.removeEventListener('keydown', move)
  }, [step])

  return <Dialog label={member.name[lang]} onClose={close} className="profile">
    <div className="profile-grid" ref={scroller}>
      <div className="profile-image" key={member.id}>
        {drawn ? <div className="illustration"><Person id={member.id} pose={member.id === 'atef' ? 'idea' : 'stand'}/></div> :
          <Portrait person={member} />}
        <SwitchStyle illustrated={drawn} toggle={() => setDrawn(!drawn)}/>
      </div>
      <div className="profile-info" aria-live="polite" key={member.name.en}>
        <Label>{member.role[lang]}</Label>
        <h2>{member.name[lang]}</h2>
        <ul className="tags">{member.focus[lang].map(item => <li key={item}>{item}</li>)}</ul>
        {member.bio[lang].map(p => <p key={p}>{p}</p>)}
        <Link to={scenes[member.id]} onClick={close} className="text-action">{t('Watch the animation','شاهد المشهد الكرتوني')} <ArrowUpRight size={17}/></Link>
      </div>
    </div>
    <div className="profile-nav" dir="ltr">
      <button type="button" onClick={() => step(-1)}><ArrowLeft />{t('Previous', 'السابق')}</button>
      <span className="mono" aria-live="polite">{position(index + 1)} / {position(engineers.length)}</span>
      <button type="button" onClick={() => step(1)}>{t('Next', 'التالي')}<ArrowRight /></button>
    </div>
  </Dialog>
}

export function Team({full = false}: {full?:boolean}) {
  const { t, lang } = useLocale()
  const [animation, setAnimation] = useState(0)
  const [active, setActive] = useState<number | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [drawn,setDrawn] = useState(full)
  const Heading = full ? 'h1' : 'h2'

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setAnimation(1)
      observer.disconnect()
    }, { threshold: 0.06 })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])

  return <section className={'team block wrap' + (full ? ' page ensemble' : '') + (drawn ? ' ink-mode' : '')} id="team">
    <svg aria-hidden="true" width="0" height="0" style={{position:'absolute'}}>
      <filter id="electric-edge" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <div className="section-top">
      <div>
        <Label>{t('Behind the scenes', 'خلف الكواليس')}</Label>
        <Heading>{t('Meet the ', 'تعرّف على ')}<span className="gradient">{t('team','فريقنا')}</span><em>.</em></Heading>
      </div>
      {full && <p className="cast-copy">{t('Choose a teammate to explore their work and watch their cartoon scene.', 'اختار أي شخصية عشان تعرف دورها في الفريق وتشوف مشهدها الكرتوني.')}</p>}
      <div className="cast-controls">
        <SwitchStyle illustrated={drawn} toggle={()=>setDrawn(!drawn)} />
        {!drawn && <button className="text-action replay" onClick={() => setAnimation(i => i + 1)}>
          <RotateCcw size={17} />{t('Replay assembly', 'إعادة التجميع')}
        </button>}
      </div>
    </div>
    {/* Keep the same group photo and left/right navigation in either language. */}
    <div className={'lineup' + (animation ? ' assembled' : '')} ref={stage} dir="ltr">
      {engineers.map((person, index) => (
        <button key={person.id} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={'engineer ' + person.id} style={{
          '--rank': Math.abs(index - (engineers.length - 1) / 2), '--beat': -(index * .71) + 's',
        } as CSSProperties}
          onClick={() => setActive(index)} aria-haspopup="dialog">
          {drawn ? <div className="illustration"><Person id={person.id} pose={person.id === 'atef' ? 'idea' : 'stand'} /></div>
            : <Portrait key={animation} person={person} />}
          <span className="engineer-caption">
            <strong>{person.name[lang]}</strong>
            <small>{person.role[lang]}</small>
          </span>
          <ArrowUpRight className="engineer-open" aria-hidden="true" />
        </button>
      ))}
    </div>
    {active !== null && <Profile start={active} cartoon={drawn} close={() => setActive(null)} />}
  </section>
}
