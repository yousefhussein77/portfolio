import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { portfolioData } from '../data/portfolioData.js'

const PortfolioContext = createContext(null)

function readLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'en' || q === 'ar') return q
    const v = localStorage.getItem('lang')
    return v === 'en' || v === 'ar' ? v : 'en'
  } catch {
    return 'en'
  }
}

export function PortfolioProvider({ children }) {
  const [lang, setLang] = useState(readLang)

  // Keep <html> lang/dir in sync — flips LTR ↔ RTL instantly.
  useEffect(() => {
    const root = document.documentElement
    const { lang: l, dir } = portfolioData[lang].meta
    root.lang = l
    root.dir = dir
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  const toggleLang = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), [])

  const value = useMemo(
    () => ({ lang, t: portfolioData[lang], isRTL: lang === 'ar', toggleLang }),
    [lang, toggleLang],
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider')
  return ctx
}
