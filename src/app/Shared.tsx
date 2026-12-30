import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, X } from 'lucide-react'
import { useLocale } from './locale'
import type { Project } from './projects'

export function Logo() {
  return <Link className="logo" to="/" aria-label="Seragit" dir="ltr"><img src="/mark.svg" width="55" height="24" alt="" />SERAGIT</Link>
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="label"><i aria-hidden="true" />{children}</div>
}

export function ProjectWebsite({ project }: { project: Project }) {
  const { lang, t } = useLocale()
  const title = project.id === 'med' ? t('Visit platform', 'زيارة المنصة') : t('Visit website', 'زيارة الموقع')
  return <a className="text-action project-website" href={project.website} target="_blank" rel="noopener noreferrer"
    aria-label={title + ' · ' + project.name[lang] + t(' (opens in a new tab)', ' (يفتح في تبويب جديد)')}>
    {title} <ExternalLink size={17} aria-hidden="true" />
  </a>
}

export function Dialog({ label, onClose, children, className = '' }: {
  label: string; onClose: () => void; children: ReactNode; className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useLocale()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={className} aria-label={label} onCancel={onClose}
    onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="dialog-content">
      <button className="round dialog-close" onClick={onClose} aria-label={t('Close', 'إغلاق')}><X /></button>
      {children}
    </div>
  </dialog>
}
