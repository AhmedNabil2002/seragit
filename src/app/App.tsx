import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, Link, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowUpRight, Globe2, Menu, X } from 'lucide-react'
import { LanguageContext, type Language, nav, useLocale } from './locale'
import { projects } from './projects'
import { Logo } from './Shared'
import { Hero } from './Hero'
import { Studio } from './Studio'
import { Services } from './Services'
import { Team } from './Team'
import { CompanyStory, Expertise, FAQ, Partners, Stats } from './Company'
import { ProcessPage, SolutionsPage } from './CreativePages'
import { NavbarSwing, ProjectsErrorIntro } from './PageCrew'
import { Footer } from './Footer'
import { Work, CaseStudy, About, News, NotFound } from './Sections'

function Header({ toggle }: { toggle: () => void }) {
  const { lang, t } = useLocale()
  const { pathname, hash, key } = useLocation()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [cracked, setCracked] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const onCrack = useCallback((state: boolean) => setCracked(state), [])

  useEffect(() => {
    const handleScroll = () => setSolid(window.scrollY > 30)
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) { setOpen(false); menu.current?.focus() }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', escape)
    }
  }, [open])
  useEffect(() => { setOpen(false) }, [key])

  return <>
    <header className={(solid ? 'solid ' : '') + (open ? 'menu-open ' : '') + (cracked ? 'header-cracked' : '')}>
      <div className="wrap header-content">
        <Logo />
        <nav id="navigation" aria-label={t('Main navigation', 'التنقل الرئيسي')}>
          {nav.map(item => {
            const active = pathname === '/' && hash === '#team' ? item.path === '/team' :
              item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
            return <Link key={item.path} aria-current={active ? 'page' : undefined} to={item.path}>{item[lang]}</Link>
          })}
        </nav>
        <div className="utilities">
          <button onClick={toggle} className="language" lang={lang === 'en' ? 'ar' : 'en'}><Globe2 />{t('عربي', 'EN')}</button>
          <Link className="pill talk" to={pathname + '#contact'}>{t('Let’s talk', 'تواصل معنا')} <ArrowUpRight /></Link>
          <button ref={menu} className="menu-button" aria-controls="navigation" aria-expanded={open}
            aria-label={t('Toggle navigation', 'قائمة التنقل')} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <button className="menu-backdrop" aria-label={t('Close menu', 'أغلق القائمة')} onClick={() => setOpen(false)} />}
    </header>
    {cracked && (
      <svg className="header-crack-mark" viewBox="0 0 60 80" aria-hidden="true">
        <path d="M32 0 L24 22 L38 35 L20 56 L31 80" fill="none" stroke="#ff5e6c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 0 L24 22 L38 35 L20 56 L31 80" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
      </svg>
    )}
    <NavbarSwing pathname={pathname} onCrack={onCrack} />
  </>
}

function ProjectsRoute() {
  const [ready, setReady] = useState(() => !!location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [replayKey, setReplayKey] = useState(0)
  const onDone = useCallback(() => setReady(true), [])

  function replay() {
    setReady(false)
    setReplayKey(k => k + 1)
  }

  if (!ready) return <ProjectsErrorIntro onDone={onDone} replayKey={replayKey} />
  return <Work full onReplayIntro={replay} />
}

function Content() {
  const { lang, t } = useLocale()
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const previous = useRef('')

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    const title = projects.find(p => pathname === '/projects/' + p.id)?.name[lang] ??
      nav.find(link => link.path === pathname)?.[lang] ?? '404'
    document.title = pathname === '/' ? t('Seragit — Software Engineering & Product Design', 'سيراجيت — هندسة البرمجيات وتصميم المنتجات') : title + ' — Seragit'
  }, [lang, pathname, t])

  useLayoutEffect(() => {
    const section = hash && document.getElementById(hash.slice(1))
    if (section) {
      const smooth = previous.current === pathname && !matchMedia('(prefers-reduced-motion: reduce)').matches
      section.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
    } else if (type !== 'POP' || !previous.current) window.scrollTo(0, 0)
    previous.current = pathname
  }, [pathname, hash, key, type])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px 45px' })
    const observeAll = () => {
      document.querySelectorAll('[data-reveal]:not(.visible)').forEach(el => observer.observe(el))
    }
    observeAll()
    const mutations = new MutationObserver(observeAll)
    mutations.observe(document.body, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [pathname])

  return <>
    <main id="main" key={pathname}>
      <Routes>
        <Route path="/" element={<><Hero /><Partners /><Services /><Stats /><Studio /><Work /><Team /><News /></>} />
        <Route path="/projects" element={<ProjectsRoute />} />
        <Route path="/projects/:id" element={<CaseStudy />} />
        <Route path="/services" element={<><Services full /><Expertise /><FAQ /></>} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/team" element={<Team full />} />
        <Route path="/about" element={<><About /><CompanyStory /><Team /></>} />
        <Route path="/news" element={<News full />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try { return localStorage.getItem('seragit-language') === 'ar' ? 'ar' : 'en' }
    catch { return 'en' }
  })
  function toggle() {
    const next = lang === 'ar' ? 'en' : 'ar'
    setLang(next)
    try { localStorage.setItem('seragit-language', next) } catch { /* Storage may be disabled. */ }
  }
  return <LanguageContext.Provider value={lang}>
    <Header toggle={toggle} />
    <Content />
  </LanguageContext.Provider>
}
