import { useEffect, useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { navIds } from '../data/portfolioData.js'
import { CloseIcon, GlobeIcon, MenuIcon, MonogramLogo } from './Icons.jsx'

function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!('IntersectionObserver' in window) || els.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => observer.observe(el))

    const onScroll = () => {
      if (window.scrollY < 120) setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])

  return active
}

export default function Navbar() {
  const { t, lang, toggleLang } = usePortfolio()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(navIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const navLinks = navIds.filter((id) => id !== 'contact')
  const onDarkBar = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        onDarkBar
          ? 'border-b border-line bg-bg/95 py-2.5 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-transparent py-3 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#home"
          onClick={close}
          aria-label={t.nav.brandAria}
          dir="ltr"
          className="flex items-center transition-transform hover:scale-105"
        >
          <MonogramLogo className="h-8 w-auto sm:h-10" />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav aria-label={t.nav.mainNavAria} className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-6">
              {navLinks.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className={`text-sm font-bold tracking-wide transition-colors hover:text-accent ${
                      active === id ? 'text-accent' : 'text-heading'
                    }`}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-heading px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-bg transition-all hover:bg-accent hover:text-accent-contrast"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </nav>

          {/* Language Switch (Dark Theme Only — no theme toggle) */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.meta.switchAria}
            lang={lang === 'en' ? 'ar' : 'en'}
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-line bg-surface/90 px-3 text-[11px] font-bold text-heading transition-colors hover:border-accent hover:text-accent sm:h-9 sm:px-3.5 sm:text-xs"
          >
            <GlobeIcon className="h-3.5 w-3.5 text-accent" />
            <span>{t.meta.switchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface/90 text-heading transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9 lg:hidden"
          >
            {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown (matches Figma node 6:32) */}
      <nav
        id="mobile-menu"
        aria-label={t.nav.mainNavAria}
        hidden={!open}
        className="mt-2.5 border-t border-line bg-bg/98 backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 py-4 text-center">
          {navLinks.map((id) => (
            <li key={id} className="w-full">
              <a
                href={`#${id}`}
                onClick={close}
                className={`block py-2.5 text-sm font-bold transition-colors hover:text-accent ${
                  active === id ? 'text-accent' : 'text-heading'
                }`}
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href="#contact"
              onClick={close}
              className="inline-flex items-center justify-center rounded-full bg-heading px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-bg transition hover:bg-accent hover:text-accent-contrast"
            >
              {t.nav.contact}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
