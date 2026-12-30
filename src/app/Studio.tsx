import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play, RotateCcw, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Person } from './Characters'
import { Label, ProjectWebsite } from './Shared'
import { useLocale } from './locale'
import { projects } from './projects'
import '../styles/studio.css'

const chapters = [
  {
    name: { en: 'Hello, World!', ar: 'أول سطر' },
    code: 'node hello.js',
    en: 'Young Atef runs his first program and sees two words appear on the screen.',
    ar: 'يكتب عاطف أول سطر برمجي، ويشاهد كلمتين تظهران على الشاشة.',
  },
  {
    name: projects[0].name,
    code: 'loadContainer()',
    en: 'Years later, Atef and the team bring a shipping container’s journey to life for ON Jet Express.',
    ar: 'يكبر عاطف، ويروي مع فريقه رحلة حاوية شحن على موقع أون جيت إكسبريس.',
  },
  {
    name: projects[1].name,
    code: 'findJourney()',
    en: 'With Doroub Travel, the team helps pilgrims choose a Hajj or Umrah package.',
    ar: 'ومع دروب للسياحة، يساعد الفريق ضيوف الرحمن في اختيار برنامج الحج أو العمرة المناسب.',
  },
] as const

function FirstProgram() {
  return <div className="hello-editor" lang="en" dir="ltr">
    <div className="editor-tab"><i/><i/><i/><span>hello.js</span></div>
    <div className="editor-line">
      <span>1</span>
      <code>console.<b>log</b>(<em>"Hello, World!"</em>);</code>
    </div>
    <div className="editor-console"><Terminal size={17} /> Terminal</div>
    <strong>Hello, World!</strong>
  </div>
}

export function Studio() {
  const { lang, t } = useLocale()
  const [step, setStep] = useState(0)
  const [replay, setReplay] = useState(0)
  const [paused, setPaused] = useState(false)
  const [skipEntrance, setSkipEntrance] = useState(false)
  const [ended, setEnded] = useState(false)
  const [inView, setInView] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const stage = useRef<HTMLDivElement>(null)
  const current = chapters[step]
  const isKid = step === 0
  const siteProject = isKid ? null : projects[step-1]
  const moving = inView && !paused && !ended && !reduced

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    function refresh() {
      setInView(visible && !document.hidden)
      setReduced(motion.matches)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25
      refresh()
    }, { threshold: .25 })
    observer.observe(stage.current!)
    document.addEventListener('visibilitychange', refresh)
    motion.addEventListener('change', refresh)
    return () => {
      document.removeEventListener('visibilitychange', refresh)
      motion.removeEventListener('change', refresh)
      observer.disconnect()
    }
  }, [])

  function choose(next: number, hold = false) {
    setStep(next)
    setPaused(hold)
    setSkipEntrance(hold)
    setEnded(false)
    setReplay(n => n + 1)
  }

  function advance() {
    if (step === chapters.length - 1) setEnded(true)
    else choose(step + 1)
  }

  const action = ended ? t('Replay story', 'إعادة القصة') :
    paused ? t('Resume story', 'متابعة القصة') : t('Pause story', 'إيقاف مؤقت')
  return <section className="studio block wrap" id="story" aria-labelledby="studio-title">
    <div className="section-top" data-reveal>
      <div>
        <Label>{t('Atef’s story', 'حكاية عاطف')}</Label>
        <h2 id="studio-title">{t('One line of code', 'بدأت بسطر كود')}<em>.</em></h2>
      </div>
      {!reduced && <div className="studio-toolbar">
        <button className="pill" aria-label={action} onClick={() => {
          if (ended) choose(0)
          else {
            setPaused(p => !p)
          }
        }}>
          {ended ? <RotateCcw /> : paused ? <Play /> : <Pause />}
          <span>{action}</span>
        </button>
        {!ended && <button className="round" aria-label={t('Restart story', 'إعادة القصة من البداية')} onClick={() => choose(0)}>
          <RotateCcw />
        </button>}
      </div>}
    </div>

    <div className="studio-grid" data-chapter={step} data-frozen={!moving} data-instant={skipEntrance || reduced}>
      <div ref={stage} className="studio-stage" dir="ltr">
        <div className="studio-floor" aria-hidden="true" />
        <div className="studio-orbit" aria-hidden="true" />
        <div className="studio-shot" key={replay}>
          <div className="studio-beam" aria-hidden="true" />
          <div className="studio-coder">
            {step === 1 && <Person id="atef" pose="coding" mood="happy" kid className="studio-before" />}
            <Person id="atef" pose="coding" mood="focused" kid={isKid} className="studio-now" />
          </div>
          <div className="studio-code" aria-hidden="true">
            <span className="studio-dot" /><code>{current.code}</code>
          </div>
          <div className="studio-portal">
            {siteProject ? (
              <Link to={'/projects/' + siteProject.id} className="studio-site-pop">
                <img src={'/work/' + siteProject.id + '.webp'} alt={siteProject.alt[lang][0]} />
                <span className="studio-badge" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                  {t('View project', 'تفاصيل المشروع')} <ArrowUpRight size={17} />
                </span>
              </Link>
            ) : (
              <FirstProgram />
            )}
          </div>
        </div>
      </div>
      <div className="studio-caption" onFocus={() => setPaused(true)}>
        <strong>{current.name[lang]}</strong>
        <p>{current[lang]}</p>
        {siteProject && <ProjectWebsite project={siteProject} />}
      </div>
      <div className="studio-timeline" role="group" aria-label={t('Story chapters', 'فصول القصة')}>
        {chapters.map((item, i) => <button className="studio-step" key={item.name.en} aria-current={i === step ? 'step' : undefined}
          onClick={() => choose(i, paused || ended)}>
          <span className="mono" dir="ltr">0{i + 1}</span>
          {item.name[lang]}
          {i === step && <i key={replay} className={ended ? 'studio-complete' : ''} onAnimationEnd={advance} />}
        </button>)}
      </div>
    </div>
  </section>
}
