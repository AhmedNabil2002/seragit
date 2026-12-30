import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { useLocale } from './locale'

export function Logo() {
  return <Link className="logo" to="/" aria-label="Seragit" dir="ltr"><img src="/mark.svg" width="55" height="24" alt="" />SERAGIT</Link>
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="label"><i aria-hidden="true" />{children}</div>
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
