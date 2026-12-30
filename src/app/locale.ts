import { createContext, useContext } from 'react'

export type Language = 'en' | 'ar'
export const LanguageContext = createContext<Language>('en')

export function useLocale() {
  const lang = useContext(LanguageContext)
  const t = (en: string, ar: string) => lang === 'en' ? en : ar
  return { lang, t }
}

export const nav = [
  { path: '/', en: 'Home', ar: 'الرئيسية' },
  { path: '/projects', en: 'Projects', ar: 'مشاريعنا' },
  { path: '/services', en: 'Services', ar: 'خدماتنا' },
  { path: '/solutions', en: 'Solutions', ar: 'الحلول' },
  { path: '/process', en: 'Process', ar: 'منهجيتنا' },
  { path: '/team', en: 'Team', ar: 'الفريق' },
  { path: '/about', en: 'About', ar: 'عن الشركة' },
  { path: '/news', en: 'News', ar: 'الأخبار' },
]
