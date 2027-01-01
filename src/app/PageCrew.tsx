import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Lightbulb, RotateCcw } from 'lucide-react'
import { Person, type EngineerId } from './Characters'
import { useLocale } from './locale'
import '../styles/crew.css'

export function NavbarSwing({
  pathname,
  onCrack,
}: {
  pathname: string
  onCrack: (cracked: boolean) => void
}) {
  const { t } = useLocale()
  const [fallen, setFallen] = useState(false)
  const [runId, setRunId] = useState(0)

  const isServices = pathname === '/services'
  const isSolutions = pathname === '/solutions'
  const isAbout = pathname === '/about'
  const isTeam = pathname === '/team'
  const isProcess = pathname === '/process'

  useEffect(() => {
    setFallen(false)
    onCrack(false)
    if (!isSolutions || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => {
      setFallen(true)
      onCrack(true)
    }, 3000)
    return () => {
      window.clearTimeout(timer)
      onCrack(false)
    }
  }, [isSolutions, onCrack, pathname, runId])

  if (isSolutions) {
    return (
      <div key={runId} className={'nav-hang nav-hang-duo' + (fallen ? ' fallen' : '')}>
        <div className="swing-ropes">
          <i className="rope left" />
          <i className="rope right" />
        </div>
        <div className="swing-rig" aria-hidden="true">
          <div className="swing-riders">
            <div className="rider amr-rider">
              {fallen && <span className="comic-scream">{t('WHOA!!', 'الحقوونا!!')}</span>}
              <Person id="amr" pose={fallen ? 'falling' : 'swing'} mood={fallen ? 'shocked' : 'focused'} />
            </div>
            <div className="rider fares-rider">
              {fallen && <span className="comic-scream">{t('AAAAH!!', 'يا لهوووي!!')}</span>}
              <Person id="fares" pose={fallen ? 'falling' : 'swing'} mood={fallen ? 'shocked' : 'happy'} />
            </div>
          </div>
          <div className="swing-plank duo-plank" />
        </div>
        {fallen && (
          <button
            type="button"
            className="crew-replay"
            onClick={() => setRunId(n => n + 1)}
            title={t('Replay swing', 'إعادة المرجيحة')}
          >
            <RotateCcw size={13} />
          </button>
        )}
      </div>
    )
  }

  if (isServices) {
    return (
      <div className="nav-hang nav-hang-server" aria-hidden="true">
        <div className="swing-ropes single">
          <i className="rope left" />
          <i className="rope right" />
        </div>
        <div className="server-rig">
          <div className="server-unit">
            <div className="server-rack">
              <div className="rack-row"><i className="led ok" /><i className="led ok" /><span /></div>
              <div className="rack-row"><i className="led fix" /><i className="led ok" /><span /></div>
              <div className="rack-row"><i className="led ok" /><i className="led pulse" /><span /></div>
            </div>
            <Person id="seif" pose="server" mood="focused" />
          </div>
          <div className="swing-plank server-plank" />
        </div>
      </div>
    )
  }

  if (!isAbout && !isProcess && !isTeam) return null
  const riders: EngineerId[] = isProcess ? ['mosalam', 'nabil'] : [isAbout ? 'ibrahim' : 'basmala']
  const label = isProcess ? t('Mosalam and Nabil working together', 'مسلم ونبيل يعملان معًا')
    : isAbout ? t('Ibrahim coding', 'إبراهيم يبرمج') : t('Basmala coding', 'بسملة تبرمج')

  return (
    <div key={pathname} className={isProcess ? 'nav-hang nav-hang-duo process-pair' : 'nav-hang nav-hang-solo'} role="img" aria-label={label}>
      <div className="swing-ropes">
        <i className="rope left" />
        <i className="rope right" />
      </div>
      <div className="swing-rig">
        <div className="swing-riders">
          {riders.map(id => <div className="rider" key={id}>
            <Person id={id} pose="swing" mood="focused" />
          </div>)}
        </div>
        <div className="swing-plank" />
      </div>
    </div>
  )
}

type ErrorPhase = 'stomp' | 'idea' | 'coding' | 'falling' | 'done'

export function ProjectsErrorIntro({
  onDone,
  replayKey,
}: {
  onDone: () => void
  replayKey: number
}) {
  const { t } = useLocale()
  const [phase, setPhase] = useState<ErrorPhase>('stomp')
  const panel = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = panel.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  useEffect(() => {
    setPhase('stomp')
    const t1 = window.setTimeout(() => setPhase('idea'), 2200)
    const t2 = window.setTimeout(() => setPhase('coding'), 3800)
    const t3 = window.setTimeout(() => setPhase('falling'), 5600)
    const t4 = window.setTimeout(() => {
      setPhase('done')
      onDone()
    }, 7000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
  }, [onDone, replayKey])

  if (phase === 'done') return null

  return (
    <dialog ref={panel} className={'error-stage phase-' + phase} onCancel={onDone} aria-label={t('Atef fixes a bug · Projects intro', 'عاطف يصلح الخطأ · مقدمة المشاريع')}>
      <div className="error-browser-bar" dir="ltr">
        <div className="browser-dots"><i /><i /><i /></div>
        <span>seragit / projects</span>
        <button type="button" className="error-skip" onClick={() => { setPhase('done'); onDone() }}>
          {t('Skip', 'تخطي')}
        </button>
      </div>

      <div className="error-overlay-wrap">
        <div className={'error-actor phase-' + phase} aria-hidden="true">
          {phase === 'falling' && <span className="comic-scream atef-scream">{t('AAAAAHH!!', 'يا لهووووي!!')}</span>}
          {phase === 'idea' && <><Lightbulb className="char-bulb" fill="#ffeb72" /><span className="comic-thought">{t('Aha!', 'لقيتها!')}</span></>}
          {phase === 'coding' && <code className="comic-code-burst">{'fixImport("Projects");'}</code>}
          <Person
            id="atef"
            pose={phase === 'stomp' ? 'stomp' : phase === 'idea' ? 'idea' : phase === 'coding' ? 'coding' : 'falling'}
            mood={phase === 'falling' ? 'shocked' : phase === 'idea' ? 'idea' : 'focused'}
          />
        </div>

        <div className={'vite-card phase-' + phase} dir="ltr">
          <div className="vite-red-bar" />
          <div className="vite-body">
            <p className="vite-msg">
              [plugin:vite:import-analysis] Failed to resolve import "components/Projects/Projects" from "src/App.tsx". Does the file exist?
            </p>
            <p className="vite-file">/Users/seragit/workspace/src/App.tsx:17:22</p>
            <pre className="vite-code">{`15 | window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
16 | }
17 | import Projects from "components/Projects/Projects";
   |                      ^
18 | import "./App.css";
19 | const App = () => {`}</pre>
            <p className="vite-trace">
              at formatError (file:///node_modules/vite/dist/node/chunks/dep.js:50863:46)<br />
              at TransformContext.error (file:///node_modules/vite/dist/node/chunks/dep.js:50857:19)<br />
              at normalizeUrl (file:///node_modules/vite/dist/node/chunks/dep.js:66185:26)
            </p>
            <p className="vite-hint">
              {t('Atef is on it. Press Esc to skip the intro.', 'عاطف بيصلحها. اضغط Esc لتخطّي المقدّمة.')}
            </p>
            <div className="vite-progress"><i /></div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
